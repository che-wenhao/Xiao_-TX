import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { getCategory } from '@/apis/testAPI'
import { useIntersectionObserver } from '@vueuse/core'
import App from './App.vue'
import router from './router'
//引入初始化样式文件
import "@/styles/common.scss"
//测试接口函数

// getCategory().then(res => {
//   console.log(res)
// })
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

//定义全局指令
app.directive('img-lazy', {
  mounted(el, binding) {
    // el：指令绑定的元素  img
    // binding.value：指令绑定的值  图片地址
    // el.src = binding.value
    // console.log(el, binding.value);
    useIntersectionObserver(
      el,
      ([{ isIntersecting }]) => {
        // console.log(isIntersecting);
        if (isIntersecting) {
          el.src = binding.value
        }
      },
    )
  }
})
