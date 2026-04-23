const app = getApp()
// pages/errlist/errlist.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    errlist: [],
    isForbid:true,
    isDarkMode: false
  },

  // 主题切换
  toggleTheme() {
    const newDarkMode = !this.data.isDarkMode
    app.globalData.isDarkMode = newDarkMode
    this.setData({
      isDarkMode: newDarkMode
    })
  },

  go() {
    wx.navigateBack({
      delta: 1,
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let errlistpro = wx.getStorageSync('errlist')
    errlistpro.forEach(subject=>{
      subject.options.map(item=> {
        item.right = 0
        if(subject.choose.includes(item.code)) {
          item.right = -1
        }
        if(subject.answer.includes(item.code)) {
          item.right = 1
        }
        return item
      })
    })
    this.setData({
      errlist: errlistpro,
      isDarkMode: app.globalData.isDarkMode
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    // 同步全局主题状态
    if (this.data.isDarkMode !== app.globalData.isDarkMode) {
      this.setData({
        isDarkMode: app.globalData.isDarkMode
      })
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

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
    this.setData({
      errlist: []
    })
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
