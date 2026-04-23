const app = getApp()

Page({

  /**
   * 页面的初始数据
   */
  data: {
    title: '',
    percent: '',
    time: '',
    count: '',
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

  back() {
    wx.navigateTo({
      url: '/pages/index/index',
    })
  },

  go(){
    wx.navigateTo({
      url: '/pages/errlist/errlist',
    })
  },

  getTime(start) {
    let time =  (new Date() - start)/1000
    let minute = (time / 60).toFixed(0)
    let second = (time % 60).toFixed(0)
  
    return  minute.length > 1? minute+":"+second :"0"+minute+":"+second
  },

  onLoad: function (options) {
    let subject = app.globalData.list[options.index]
    let err = wx.getStorageSync('errlist').length
    let total = subject.questions.length
    let correct = total - err  // 正确题数
  
    // 更新用户统计数据（如果已登录）
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      let stats = wx.getStorageSync('userStats') || {
        totalExams: 0,
        totalCorrect: 0,
        avgAccuracy: 0
      }
      stats.totalExams += 1  // 答题次数+1
      stats.totalCorrect += correct  // 累计正确题数
      // 计算平均正确率
      const totalQuestions = stats.totalExams * total  // 总答题数（假设每次答题数量相同）
      stats.avgAccuracy = totalQuestions > 0 
        ? Math.round((stats.totalCorrect / totalQuestions) * 100) 
        : 0
      wx.setStorageSync('userStats', stats)
    }
  
    this.setData({
      count: err,
      percent: ((total - err) / total * 100).toFixed(0),
      title: subject.bank,
      time: this.getTime(app.globalData.start),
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
