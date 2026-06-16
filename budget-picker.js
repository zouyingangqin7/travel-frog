import json
import re
import time
import html
import sqlite3
import threading
import os
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
import requests

SEARCH_TIMEOUT = 10
TOTAL_SEARCH_TIMEOUT = 15
RATE_LIMIT_MAX = 10
RATE_LIMIT_WINDOW = 60
CACHE_EXPIRE_DAYS = 7
CACHE_DB_PATH = "/tmp/travel_cache.db"

_rate_limit_store = defaultdict(list)
_rate_limit_lock = threading.Lock()

def check_rate_limit(client_ip):
    now = time.time()
    with _rate_limit_lock:
        _rate_limit_store[client_ip] = [t for t in _rate_limit_store[client_ip] if now - t < RATE_LIMIT_WINDOW]
        if len(_rate_limit_store[client_ip]) >= RATE_LIMIT_MAX:
            return False
        _rate_limit_store[client_ip].append(now)
        return True

def sanitize_input(text):
    if not text: return ""
    return html.escape(str(text).strip())

def get_cache_db():
    conn = sqlite3.connect(CACHE_DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_cache_db():
    conn = get_cache_db()
    try:
        conn.execute('''CREATE TABLE IF NOT EXISTS search_cache (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            destination TEXT NOT NULL, query_type TEXT NOT NULL,
            results TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
        conn.execute('CREATE INDEX IF NOT EXISTS idx_cache_dest_type ON search_cache(destination, query_type)')
        conn.commit()
    finally:
        conn.close()

def get_cached_results(destination, query_type):
    conn = get_cache_db()
    try:
        cursor = conn.execute(
            'SELECT results FROM search_cache WHERE destination=? AND query_type=? AND created_at > datetime("now", ?) ORDER BY created_at DESC LIMIT 1',
            (destination, query_type, f'-{CACHE_EXPIRE_DAYS} days'))
        row = cursor.fetchone()
        return json.loads(row['results']) if row else None
    except Exception:
        return None
    finally:
        conn.close()

def set_cached_results(destination, query_type, results):
    conn = get_cache_db()
    try:
        conn.execute('INSERT INTO search_cache (destination, query_type, results) VALUES (?, ?, ?)',
            (destination, query_type, json.dumps(results, ensure_ascii=False)))
        conn.commit()
    except Exception:
        pass
    finally:
        conn.close()

def search_duckduckgo(query, timeout=SEARCH_TIMEOUT):
    try:
        url = "https://html.duckduckgo.com/html/"
        data = {"q": query, "kl": "zh-cn"}
        headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36", "Content-Type": "application/x-www-form-urlencoded"}
        resp = requests.post(url, data=data, headers=headers, timeout=timeout)
        if resp.status_code != 200:
            return []
        results = []
        snippets = re.findall(r'<a[^>]+class="result__a"[^>]*>(.*?)</a>', resp.text)
        abstracts = re.findall(r'<a[^>]+class="result__snippet"[^>]*>(.*?)</a>', resp.text)
        for title, snippet in zip(snippets[:5], abstracts[:5]):
            results.append({"title": re.sub(r'<[^>]+>', '', title), "snippet": re.sub(r'<[^>]+>', '', snippet)})
        return results
    except Exception as e:
        return [{"title": "搜索提示", "snippet": f"查询出错: {str(e)}"}]

def generate_guide(data):
    dest = data.get('destination', '未知目的地')
    days = data.get('days', 3)
    budget = data.get('budget', '中等')
    season = data.get('season', '春')
    interests = data.get('interests', '')
    queries = [f"{dest} 旅游攻略 {days}天", f"{dest} 必去景点推荐", f"{dest} 美食推荐"]
    search_results = {}
    with ThreadPoolExecutor(max_workers=3) as executor:
        futures = {executor.submit(search_duckduckgo, q): q for q in queries}
        for future in as_completed(futures, timeout=TOTAL_SEARCH_TIMEOUT):
            q = futures[future]
            try:
                search_results[q] = future.result()
            except Exception:
                search_results[q] = []
    html_content = f"""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>{dest}旅游攻略</title><style>:root{{--bg:#f7f8fa;--ink:#1a1a2e;--accent:#1e6f5c;--font:sans-serif}}body{{font-family:var(--font);color:var(--ink);background:var(--bg);line-height:1.7;margin:0;padding:1rem}}.hero{{background:linear-gradient(135deg,#1e6f5c,#2a9d6e);color:#fff;padding:2rem;border-radius:12px;margin-bottom:1.5rem}}.hero h1{{margin:0;font-size:1.8rem}}.section{{background:#fff;padding:1.5rem;border-radius:12px;margin-bottom:1rem;box-shadow:0 2px 8px rgba(0,0,0,0.08)}}.section h2{{color:var(--accent);margin-top:0}}.tag{{display:inline-block;background:rgba(30,111,92,0.1);color:var(--accent);padding:0.3rem 0.8rem;border-radius:20px;font-size:0.85rem;margin:0.2rem}}@media(max-width:600px){{.hero h1{{font-size:1.4rem}}body{{padding:0.5rem}}}}</style></head><body><div class="hero"><h1>{dest} {days}天自由行攻略</h1><p>预算：{budget} | 最佳季节：{season} | 兴趣：{interests or '综合体验'}</p></div><div class="section"><h2>行程概览</h2><p>为您规划的{dest}{days}天行程。</p><div><span class="tag">{days}天</span><span class="tag">{budget}</span><span class="tag">{season}</span></div></div><div class="section"><h2>实时搜索结果</h2>"""
    for q, results in search_results.items():
        html_content += f"<h3>{q}</h3><ul>"
        for r in results[:3]:
            html_content += f"<li><strong>{r.get('title','')}</strong> - {r.get('snippet','')}</li>"
        html_content += "</ul>"
    html_content += "</div><div class="section"><h2>实用提示</h2><ul><li>出行前确认景点开放时间</li><li>建议提前预订住宿</li><li>关注当地天气预报</li></ul></div></body></html>"
    return html_content

def handler(event, context):
    init_cache_db()
    path = event.get('path', '')
    method = event.get('httpMethod', 'GET')
    headers = event.get('headers', {})
    client_ip = headers.get('x-forwarded-for', 'unknown').split(',')[0].strip()
    cors_headers = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Content-Type": "application/json; charset=utf-8"}
    if method == 'OPTIONS':
        return {"statusCode": 200, "headers": cors_headers, "body": ""}
    if path in ['/api/health', '/api/health/']:
        return {"statusCode": 200, "headers": cors_headers, "body": json.dumps({"status":"ok","timestamp":time.strftime("%Y-%m-%d %H:%M:%S")})}
    if path in ['/api/destinations', '/api/destinations/']:
        destinations = [{"name":"桂林","subtitle":"山水甲天下","tag":"山水风光","days":3},{"name":"成都","subtitle":"天府之国","tag":"美食文化","days":4},{"name":"西安","subtitle":"千年古都","tag":"历史文化","days":3},{"name":"厦门","subtitle":"海上花园","tag":"海岛度假","days":3},{"name":"丽江","subtitle":"彩云之南","tag":"古镇风情","days":4},{"name":"哈尔滨","subtitle":"冰雪世界","tag":"冬季赏雪","days":5},{"name":"杭州","subtitle":"人间天堂","tag":"江南水乡","days":3},{"name":"青岛","subtitle":"红瓦绿树","tag":"海滨城市","days":3}]
        return {"statusCode": 200, "headers": cors_headers, "body": json.dumps({"destinations": destinations})}
    if path in ['/api/generate', '/api/generate/']:
        if not check_rate_limit(client_ip):
            return {"statusCode": 429, "headers": cors_headers, "body": json.dumps({"error":"请求过于频繁"})}
        try:
            body = event.get('body', '{}')
            if isinstance(body, str): body = json.loads(body)
            destination = sanitize_input(body.get('destination', ''))
            if not destination:
                return {"statusCode": 400, "headers": cors_headers, "body": json.dumps({"error":"请填写目的地"})}
            html_content = generate_guide(body)
            filename = f"{destination}{body.get('days',3)}天自由行攻略.html"
            return {"statusCode": 200, "headers": cors_headers, "body": json.dumps({"filename": filename, "html": html_content}, ensure_ascii=False)}
        except Exception as e:
            return {"statusCode": 500, "headers": cors_headers, "body": json.dumps({"error": str(e)})}
    return {"statusCode": 404, "headers": cors_headers, "body": json.dumps({"error":"Not Found"})}
