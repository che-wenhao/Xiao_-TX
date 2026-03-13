//购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'


export const useCartStore = defineStore('cart', () => {
  //定义state-cartList
  const cartList = ref([])
  //定以action-addCart
  const addCart = (goods) => {
    // cartList.value.push(cart)
    //添加购物车操作
    // 已添加过 - count+1
    // 没添加过直接push
    // 思路：通过匹配传递过来的商品的sluId能不能在cartList种找到
    const item = cartList.value.find((item) => goods.skuId === item.skuId)
    if (item) {
      item.count++
    } else {
      cartList.value.push(goods)
    }
  }
  return {
    cartList,
    addCart
  }
},
  {
    persist: true
  }
)