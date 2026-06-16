<!--pages/index/index.wxml-->
<view class="page-index">

  <!-- 搜索栏 -->
  <view class="search-bar">
    <view class="search-inner">
      <view class="search-icon">🔍</view>
      <input
        class="search-input"
        placeholder="搜索目的地，如：桂林、成都、三亚..."
        placeholder-class="search-placeholder"
        value="{{searchValue}}"
        bindinput="onSearchInput"
        bindconfirm="onSearchConfirm"
        confirm-type="search"
      />
      <view class="search-btn" bind:tap="onSearchConfirm">搜索</view>
    </view>
  </view>

  <!-- Hero Banner -->
  <view class="hero-banner">
    <view class="hero-bg">
      <view class="hero-decoration hero-deco-1"></view>
      <view class="hero-decoration hero-deco-2"></view>
      <view class="hero-decoration hero-deco-3"></view>
    </view>
    <view class="hero-content">
      <view class="hero-badge">AI 驱动</view>
      <view class="hero-title">AI旅行攻略生成器</view>
      <view class="hero-subtitle">输入目的地，30秒生成专业攻略</view>
      <view class="hero-cta" bind:tap="onStartGenerate">
        <text>开始生成</text>
        <text class="cta-arrow">→</text>
      </view>
    </view>
  </view>

  <!-- 热门目的地 -->
  <view class="section">
    <view class="section-header">
      <view class="section-title">热门目的地</view>
      <view class="section-more">探索更多 →</view>
    </view>
    <view class="dest-grid">
      <view
        wx:for="{{destinations}}"
        wx:key="name"
        class="dest-grid-item"
      >
        <dest-card
          name="{{item.name}}"
          desc="{{item.desc}}"
          days="{{item.days}}"
          icon="{{item.icon}}"
          gradientFrom="{{item.gradientFrom}}"
          gradientTo="{{item.gradientTo}}"
          bind:tap="onDestTap"
        />
      </view>
    </view>
  </view>

  <!-- 使用说明 -->
  <view class="section">
    <view class="section-header">
      <view class="section-title">使用说明</view>
    </view>
    <view class="steps-container">
      <view
        wx:for="{{steps}}"
        wx:key="num"
        class="step-item"
      >
        <view class="step-num-wrap">
          <view class="step-icon">{{item.icon}}</view>
          <view class="step-num">{{item.num}}</view>
        </view>
        <view class="step-info">
          <view class="step-title">{{item.title}}</view>
          <view class="step-desc">{{item.desc}}</view>
        </view>
        <view class="step-arrow" wx:if="{{index < steps.length - 1}}">→</view>
      </view>
    </view>
  </view>

  <!-- 底部留白 -->
  <view class="bottom-space"></view>
</view>
