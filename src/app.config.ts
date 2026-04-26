export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/guide/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#10b981',
    navigationBarTitleText: '穆洋人校园碳足迹',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#64748b',
    selectedColor: '#10b981',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: './assets/tabbar/home.png',
        selectedIconPath: './assets/tabbar/home-active.png'
      },
      {
        pagePath: 'pages/guide/index',
        text: '使用说明',
        iconPath: './assets/tabbar/help-circle.png',
        selectedIconPath: './assets/tabbar/help-circle-active.png'
      }
    ]
  }
})
