//通过插件的方式把组件注册到全局
import ImgView from './ImgView/index.vue'
import XtxSku from './XtxSku/index.vue'
//注册组件
export const componentPlugin = {
  install(app) {
    app.component('XtxImgView', ImgView)
    app.component('XtxSku', XtxSku)
  }
}