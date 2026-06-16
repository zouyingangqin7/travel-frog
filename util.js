/* pages/index/index.wxss */

.page-index {
  min-height: 100vh;
  background: #f7f8fa;
}

/* ========== 搜索栏 ========== */
.search-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: linear-gradient(135deg, #1e6f5c, #2a9d6e);
  padding: 20rpx 30rpx 30rpx;
}

.search-inner {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50rpx;
  padding: 0 10rpx 0 28rpx;
  height: 80rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.search-icon {
  font-size: 32rpx;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  height: 80rpx;
  font-size: 28rpx;
  color: #1a1a2e;
}

.search-placeholder {
  color: #9ca3af;
  font-size: 26rpx;
}

.search-btn {
  flex-shrink: 0;
  background: linear-gradient(135deg, #1e6f5c, #2a9d6e);
  color: #ffffff;
  font-size: 26rpx;
  font-weight: 600;
  padding: 14rpx 36rpx;
  border-radius: 50rpx;
  margin-left: 10rpx;
}

/* ========== Hero Banner ========== */
.hero-banner {
  position: relative;
  margin: 24rpx 30rpx;
  border-radius: 24rpx;
  overflow: hidden;
  min-height: 360rpx;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #1e6f5c 0%, #2a9d6e 50%, #1e6f5c 100%);
}

.hero-decoration {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
}

.hero-deco-1 {
  width: 300rpx;
  height: 300rpx;
  top: -100rpx;
  right: -80rpx;
}

.hero-deco-2 {
  width: 200rpx;
  height: 200rpx;
  bottom: -60rpx;
  left: -40rpx;
}

.hero-deco-3 {
  width: 120rpx;
  height: 120rpx;
  top: 60rpx;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.05);
}

.hero-content {
  position: relative;
  z-index: 1;
  padding: 48rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 22rpx;
  font-weight: 600;
  padding: 8rpx 24rpx;
  border-radius: 30rpx;
  margin-bottom: 24rpx;
  letter-spacing: 2rpx;
}

.hero-title {
  font-size: 44rpx;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 16rpx;
  letter-spacing: 2rpx;
}

.hero-subtitle {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 40rpx;
}

.hero-cta {
  display: flex;
  align-items: center;
  background: #ffffff;
  color: #1e6f5c;
  font-size: 30rpx;
  font-weight: 700;
  padding: 24rpx 48rpx;
  border-radius: 50rpx;
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.hero-cta:active {
  transform: scale(0.97);
}

.cta-arrow {
  margin-left: 12rpx;
  font-size: 34rpx;
}

/* ========== 通用区块 ========== */
.section {
  padding: 0 30rpx;
  margin-bottom: 40rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: 700;
  color: #1a1a2e;
  padding-left: 16rpx;
  border-left: 6rpx solid #1e6f5c;
}

.section-more {
  font-size: 24rpx;
  color: #6b7280;
}

/* ========== 目的地网格 ========== */
.dest-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.dest-grid-item {
  animation: fadeIn 0.4s ease-out;
}

.dest-grid-item:nth-child(1) { animation-delay: 0s; }
.dest-grid-item:nth-child(2) { animation-delay: 0.05s; }
.dest-grid-item:nth-child(3) { animation-delay: 0.1s; }
.dest-grid-item:nth-child(4) { animation-delay: 0.15s; }
.dest-grid-item:nth-child(5) { animation-delay: 0.2s; }
.dest-grid-item:nth-child(6) { animation-delay: 0.25s; }

/* ========== 使用说明步骤 ========== */
.steps-container {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
}

.step-num-wrap {
  position: relative;
  margin-bottom: 16rpx;
}

.step-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(30, 111, 92, 0.1), rgba(42, 157, 110, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44rpx;
}

.step-num {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #1e6f5c;
  color: #ffffff;
  font-size: 20rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-info {
  text-align: center;
}

.step-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 6rpx;
}

.step-desc {
  font-size: 22rpx;
  color: #6b7280;
}

.step-arrow {
  position: absolute;
  top: 50rpx;
  right: -10rpx;
  font-size: 28rpx;
  color: #2a9d6e;
  transform: translateY(-50%);
}

/* ========== 底部留白 ========== */
.bottom-space {
  height: 40rpx;
}
