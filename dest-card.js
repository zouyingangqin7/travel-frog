/* components/budget-picker/budget-picker.wxss */

.budget-picker {
  display: flex;
  gap: 16rpx;
}

.budget-item {
  flex: 1;
  background: #ffffff;
  border: 2rpx solid #e5e7eb;
  border-radius: 20rpx;
  padding: 28rpx 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
}

.budget-item.active {
  border-color: #1e6f5c;
  background: rgba(30, 111, 92, 0.05);
  box-shadow: 0 4rpx 20rpx rgba(30, 111, 92, 0.15);
}

.budget-item:active {
  transform: scale(0.97);
}

.budget-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.budget-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.budget-label {
  font-size: 26rpx;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 4rpx;
}

.budget-item.active .budget-label {
  color: #1e6f5c;
}

.budget-desc {
  font-size: 22rpx;
  color: #6b7280;
}

.budget-check {
  position: absolute;
  top: 12rpx;
  right: 16rpx;
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #1e6f5c;
  color: #ffffff;
  font-size: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}
