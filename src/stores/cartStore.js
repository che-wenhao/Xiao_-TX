//购物车模块
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'

export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.useInfo.token)
  //定义state-cartList
  const cartList = ref([])
  //获取最新购物车列表
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }
  //定以action-addCart  
  const addCart = async (goods) => {
    if (isLogin.value) {
      await insertCartAPI(goods)
      updateNewList()
    }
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
  //删除购物车
  const delCart = async (skuId) => {
    if (isLogin.value) {
      await delCartAPI([skuId])
      updateNewList()
    } else {
      const idx = cartList.value.findIndex((item) => skuId === item.skuId)
      cartList.value.splice(idx, 1)
    }
    // 思路1，找到要删除项的下标值，然后用-splice
    // 思路2，用数组过滤的方法 - filter

  }
  //清楚购物车
  const clearCart = () => {
    cartList.value = []
  }
  // 计算属性
  // 1 总的数量
  const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
  // 2 总价
  const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.price * c.count, 0))
  //是否全选
  const isAll = computed(() => cartList.value.every((item) => item.selected))

  // 单选功能
  const singleCheck = (skuID, selected) => {
    const item = cartList.value.find((item) => skuID === item.skuId)
    item.selected = selected
  }
  //全选功能
  const allCheck = (selected) => {
    cartList.value.forEach((item) => item.selected = selected)
  }
  //已选择商品数量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
  //已选择商品价钱合计
  const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.price * c.count, 0))
  return {
    cartList,
    addCart,
    delCart,
    allCount,
    allPrice,
    singleCheck,
    isAll,
    allCheck,
    selectedCount,
    selectedPrice,
    clearCart,
    updateNewList
  }
},
  {
    persist: true
  }
)