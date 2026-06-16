// components/dest-card/dest-card.js
Component({
  properties: {
    // 目的地名称
    name: {
      type: String,
      value: ''
    },
    // 一句话简介
    desc: {
      type: String,
      value: ''
    },
    // 推荐天数
    days: {
      type: Number,
      value: 3
    },
    // 渐变色起始
    gradientFrom: {
      type: String,
      value: '#1e6f5c'
    },
    // 渐变色结束
    gradientTo: {
      type: String,
      value: '#2a9d6e'
    },
    // 图标emoji
    icon: {
      type: String,
      value: '📍'
    }
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', {
        name: this.data.name
      });
    }
  }
});
