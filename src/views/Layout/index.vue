<template>
  <div>
    <!-- 二级路由出口 -->
    <LayoutFixed />
    <LayoutNav />
    <LayoutHeader />
    <!-- 二级路由出口添加key属性，避免重复渲染 -->
     <RouterView />
    <!-- <RouterView :key="$route.fullPath" /> -->
    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

//触发获取导航列表的action
import { useCateGoryStore } from '@/stores/categoryStore'
import { onMounted } from 'vue'
const categoryStore = useCateGoryStore()
onMounted(() => categoryStore.getCategory())
</script>
<style scoped>
</style>