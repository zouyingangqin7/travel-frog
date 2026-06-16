// pages/index/index.js
const api = require('../../utils/api');

Page({
  data: {
    searchValue: '',
    destinations: [
      {
        name: '桂林',
        desc: '山水甲天下，漓江竹筏漂流',
        days: 4,
        icon: '🏔️',
        gradientFrom: '#1e6f5c',
        gradientTo: '#2a9d6e'
      },
      {
        name: '成都',
        desc: '天府之国，美食与熊猫的故乡',
        days: 3,
        icon: '🐼',
        gradientFrom: '#e74c3c',
        gradientTo: '#c0392b'
      },
      {
        name: '西安',
        desc: '千年古都，丝绸之路起点',
        days: 4,
        icon: '🏯',
        gradientFrom: '#f39c12',
        gradientTo: '#e67e22'
      },
      {
        name: '三亚',
        desc: '热带天堂，阳光沙滩椰林',
        days: 5,
        icon: '🏖️',
        gradientFrom: '#3498db',
        gradientTo: '#2980b9'
      },
      {
        name: '哈尔滨',
        desc: '冰城雪都，冬日童话世界',
        days: 3,
        icon: '⛄',
        gradientFrom: '#9b59b6',
        gradientTo: '#8e44ad'
      },
      {
        name: '丽江',
        desc: '古城纳西，玉龙雪山脚下',
        days: 4,
        icon: '🏘️',
        gradientFrom: '#1abc9c',
        gradientTo: '#16a085'
      }
    ],
    steps: [
      { num: 1, title: '输入目的地', desc: '告诉我你想去哪里', icon: '📝' },
      { num: 2, title: '选择偏好', desc: '天数、预算、季节', icon: '⚙️' },
      { num: 3, title: '一键生成', desc: '30秒获得专业攻略', icon: '✨' }
    ]
  },

  onLoad() {
    // 尝试从后端获取目的地列表
    this.loadDestinations();
  },

  onShow() {
    // 每次显示时刷新
  },

  onPullDownRefresh() {
    this.loadDestinations().then(() => {
      wx.stopPullDownRefresh();
    }).catch(() => {
      wx.stopPullDownRefresh();
    });
  },

  /**
   * 从后端加载目的地列表
   */
  loadDestinations() {
    return api.getDestinations().then(data => {
      if (data && Array.isArray(data) && data.length > 0) {
        // 如果后端返回了数据，使用后端数据
        const dests = data.map((item, index) => ({
          name: item.name || item.destination || '',
          desc: item.description || item.desc || '',
          days: item.recommended_days || item.days || 3,
          icon: item.icon || ['🏔️', '🐼', '🏯', '🏖️', '⛄', '🏘️'][index % 6],
          gradientFrom: item.gradient_from || ['#1e6f5c', '#e74c3c', '#f39c12', '#3498db', '#9b59b6', '#1abc9c'][index % 6],
          gradientTo: item.gradient_to || ['#2a9d6e', '#c0392b', '#e67e22', '#2980b9', '#8e44ad', '#16a085'][index % 6]
        }));
        this.setData({ destinations: dests });
      }
    }).catch(err => {
      console.log('加载目的地列表失败，使用默认数据:', err);
      // 静默失败，使用默认数据
    });
  },

  /**
   * 搜索框输入
   */
  onSearchInput(e) {
    this.setData({ searchValue: e.detail.value });
  },

  /**
   * 搜索确认
   */
  onSearchConfirm() {
    const value = this.data.searchValue.trim();
    if (!value) {
      wx.showToast({
        title: '请输入目的地',
        icon: 'none'
      });
      return;
    }
    this.navigateToGenerate(value);
  },

  /**
   * 点击搜索框
   */
  onSearchTap() {
    wx.navigateTo({
      url: '/pages/generate/generate'
    });
  },

  /**
   * 点击目的地卡片
   */
  onDestTap(e) {
    const name = e.detail.name;
    this.navigateToGenerate(name);
  },

  /**
   * 点击开始生成按钮
   */
  onStartGenerate() {
    wx.navigateTo({
      url: '/pages/generate/generate'
    });
  },

  /**
   * 跳转到生成页
   */
  navigateToGenerate(destination) {
    wx.navigateTo({
      url: '/pages/generate/generate?destination=' + encodeURIComponent(destination)
    });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: 'AI旅行攻略生成器 - 30秒生成专业攻略',
      path: '/pages/index/index'
    };
  }
});
