const app = getApp()

Page({
  data: {
    isLogin: false,
    userInfo: {
      avatarUrl: '/static/images/default-avatar.png', // 默认头像
      nickName: '未登录' // 默认昵称
    },
    totalExams: 0,    // 总答题次数
    totalCorrect: 0,  // 总正确题数
    avgAccuracy: 0,   // 平均正确率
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

  onLoad() {
    // 检查是否已登录
    this.checkLoginStatus()
    // 初始化主题状态
    this.setData({
      isDarkMode: app.globalData.isDarkMode
    })
  },

  onShow() {
    // 页面显示时重新加载数据
    if (this.data.isLogin) {
      this.loadUserStats()
    }
    // 同步全局主题状态
    if (this.data.isDarkMode !== app.globalData.isDarkMode) {
      this.setData({
        isDarkMode: app.globalData.isDarkMode
      })
    }
  },

  // 检查登录状态
  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo && userInfo.nickName !== '未登录') {
      this.setData({
        isLogin: true,
        userInfo
      })
      this.loadUserStats()
    }
  },

  // 微信登录获取用户信息 - 使用最新微信授权机制
  loginWithWechat() {
    // 显示加载中
    wx.showLoading({
      title: '登录中...'
    })
    
    // 使用新版登录流程
    wx.login({
      success: (res) => {
        if (res.code) {
          // 获取用户信息，使用新的授权方式
          this.getUserProfile()
        } else {
          wx.showToast({
            title: '登录失败，请重试',
            icon: 'none'
          })
        }
      },
      fail: (err) => {
        console.error('登录失败', err)
        wx.showToast({
          title: '登录失败，请重试',
          icon: 'none'
        })
      },
      complete: () => {
        wx.hideLoading()
      }
    })
  },

  // 获取用户信息
  getUserProfile() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = {
          nickName: res.userInfo.nickName,
          avatarUrl: res.userInfo.avatarUrl,
          gender: res.userInfo.gender,
          country: res.userInfo.country,
          province: res.userInfo.province,
          city: res.userInfo.city,
          language: res.userInfo.language
        }
        
        // 保存用户信息到本地
        wx.setStorageSync('userInfo', userInfo)
        
        // 更新页面数据
        this.setData({
          isLogin: true,
          userInfo: userInfo
        })
        
        // 初始化统计数据
        this.initUserStats()
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      },
      fail: (err) => {
        console.error('获取用户信息失败', err)
        // 如果用户拒绝授权，使用默认信息
        const userInfo = {
          nickName: '微信用户',
          avatarUrl: '/static/images/default-avatar.png'
        }
        
        wx.setStorageSync('userInfo', userInfo)
        this.setData({
          isLogin: true,
          userInfo: userInfo
        })
        this.initUserStats()
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      }
    })
  },

  // 初始化用户统计数据
  initUserStats() {
    const stats = wx.getStorageSync('userStats')
    if (!stats) {
      const newStats = {
        totalExams: 0,
        totalCorrect: 0,
        totalQuestions: 0, // 新增：总答题数量
        avgAccuracy: 0
      }
      wx.setStorageSync('userStats', newStats)
      this.setData(newStats)
    } else {
      this.setData(stats)
    }
  },

  // 加载用户统计数据
  loadUserStats() {
    const stats = wx.getStorageSync('userStats') || {
      totalExams: 0,
      totalCorrect: 0,
      totalQuestions: 0,
      avgAccuracy: 0
    }
    this.setData(stats)
  },

  // 跳转到错题集
  toErrList() {
    wx.navigateTo({
      url: '/pages/errlist/errlist'
    })
  },

  // 跳转到答题记录
  toRecord() {
    if (!this.data.isLogin) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }
    wx.navigateTo({
      url: '/pages/record/record'
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息
          wx.removeStorageSync('userInfo')
          wx.removeStorageSync('userStats')
          
          // 重置页面数据
          this.setData({
            isLogin: false,
            userInfo: {
              avatarUrl: '/static/images/default-avatar.png',
              nickName: '未登录'
            },
            totalExams: 0,
            totalCorrect: 0,
            avgAccuracy: 0
          })
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
        }
      }
    })
  }
})
