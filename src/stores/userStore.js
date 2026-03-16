// 管理用户数据相关
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/user'

export const useUserStore = defineStore('user', () => {
  //定义管理用户数据的state
  const useInfo = ref({})
  //定义获取接口数据的action函数
  const getSserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    useInfo.value = res.result
  }
  //退出时清楚用户信息
  const clearUserInfo = () => {
    useInfo.value = {}
  }
  //以对象形式把state和action return
  return {
    useInfo,
    getSserInfo,
    clearUserInfo
  }
},
  {
    persist: true
  }
)