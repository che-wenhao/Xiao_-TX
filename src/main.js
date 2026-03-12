import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import componentPlugin from '@/components/index.js'



//引入初始化样式文件
import "@/styles/common.scss"
//测试接口函数
import { lazyPlugin } from './directives'

// getCategory().then(res => {
//   console.log(res)
// })
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(lazyPlugin)
app.use(componentPlugin)

app.mount('#app')

//定义全局指令

