import axios from "axios";
import 'element-plus/theme-chalk/el-message.css'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/userStore'

const httpInstance = axios.create({
  baseURL: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 10000
})

//请求拦截器
httpInstance.interceptors.request.use(config => {
  //从pinia种获取token
  // 按照后端要求拼接token
  const userStore = useUserStore()
  const token = userStore.useInfo.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, e => {
  return Promise.reject(e)
})
//响应拦截器
httpInstance.interceptors.response.use(res => { return res.data }, e => {
  const userStore = useUserStore()
  //统一错误提示
  ElMessage({
    type: 'warning',
    message: e.response.data.message
  })
  //401token过期处理
  if (e.response.status === 401) {
    //清楚本地数据
    userStore.clearUserInfo()
    //跳转到登录页
    router.push('/login')
  }
  return Promise.reject(e)
})

export default httpInstance