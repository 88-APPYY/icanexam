const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    index: 0,
    list:[],
    isDarkMode: false
  },

  toggleTheme() {
    const newDarkMode = !this.data.isDarkMode
    app.globalData.isDarkMode = newDarkMode
    this.setData({
      isDarkMode: newDarkMode
    })
    this.updatePageTheme(newDarkMode)
  },

  updatePageTheme(isDark) {
    const pages = getCurrentPages()
    pages.forEach(page => {
      if (page.setData) {
        page.setData({
          isDarkMode: isDark
        })
      }
    })
  },

  go() {
    wx.navigateTo({
      url: '/pages/exam/exam?index='+this.data.index,
    })
  },
  
  bindPickerChange (e) {
    this.setData({
      index: e.detail.value
    })
  },
  toErrList() {
    wx.navigateTo({
      url: '/pages/errlist/errlist'
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      list: app.globalData.list.map(item => {return item.bank}),
      isDarkMode: app.globalData.isDarkMode
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {
    
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
    
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
    
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    
  }
})