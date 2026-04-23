const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 题库序号
    id: 0,
    index: 0,
    list:[],
    subject:{},
    errlist: [],
    checked: false,
    iscommit: false,
    isRight: false,
    mychoose: '',
    rightNum: 0,
    isDarkMode: false,
    progressPercent: 0
  },

  // 主题切换
  toggleTheme() {
    const newDarkMode = !this.data.isDarkMode
    app.globalData.isDarkMode = newDarkMode
    this.setData({
      isDarkMode: newDarkMode
    })
  },

  // 计算进度条百分比
  calculateProgress() {
    const total = this.data.list.length
    const current = this.data.index + 1
    const percent = total > 0 ? (current / total) * 100 : 0
    this.setData({
      progressPercent: percent
    })
  },

  submit(e) {
    let choose = e.detail.value.choose
    let answer = this.data.subject.answer

    if(choose.length === 0) return

    // 单选
    if(answer.length == 1) {
      if(this.judgeRadio(choose, answer)) {
        //正确
        this.setData({
          isRight: true,
          rightNum: this.data.rightNum+1
        })
      }else{
       //错误
        let erritem = this.data.subject
        erritem.choose = choose
        
        this.data.errlist.push(erritem)
        this.setData({ isRight: false })
      }
    }

    // 多选
    if(answer.length > 1) {
      if(this.judgeCheckbox(choose, answer)) {
        //正确
        this.setData({
          isRight: true,
          rightNum: this.data.rightNum +1
        })
      }else{
        //错误
        let erritem = this.data.subject
        erritem.choose = choose

        this.data.errlist.push(erritem)
        this.setData({ isRight: false })
      }
    }

    // 展示解析
    this.setData({
      iscommit: true,
      mychoose: choose,
      checked: false
    })
    

  },

  // 下一题
  next(){
    if(this.data.index +1 > this.data.list.length-1) {
      wx.showToast({
        title: '答完了',
      })
      
      wx.setStorageSync('errlist', this.data.errlist)

      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/result/result?index='+this.data.id,
        })
      }, 1500);

      return
    }

    // 更新题目 回归初态
    const newIndex = this.data.index + 1
    this.setData({
      index: newIndex,
      subject: this.data.list[newIndex],
      iscommit: false,
      mychoose: ''
    })
    
    // 更新进度条
    setTimeout(() => {
      this.calculateProgress()
    }, 50)
  },

  judgeRadio(val,answer) {
    return answer.indexOf(val) > -1
  },
  judgeCheckbox(val, answer) {
    return (val.length === answer.length && Array.from(new Set([...val, ...answer])).length === answer.length)
  },
  
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

    app.globalData.start = new Date()
    wx.setStorageSync('errlist','')

    this.setData({
      id: options.index,
      list: app.globalData.list[options.index].questions,
      subject: app.globalData.list[options.index].questions[this.data.index],
      isDarkMode: app.globalData.isDarkMode
    })
    
    // 初始化进度条
    setTimeout(() => {
      this.calculateProgress()
    }, 50)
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
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {
    this.setData({
      list: [],
      subject: []
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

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
