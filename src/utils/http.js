import axios from "axios";

const httpInstance = axios.create({
  baseURL: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 10000
})

//请求拦截器
httpInstance.interceptors.request.use(config => {
  return config
}, e => {
  return Promise.reject(e)
})
//响应拦截器
httpInstance.interceptors.response.use(res => {
  return res.data
}, e => {
  return Promise.reject(e)
})

export default httpInstance