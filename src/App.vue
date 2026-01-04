<template>
  <div id="app">
    <!-- 页面内容 -->
    <component :is="currentPage" />

    <!-- 底部导航栏 -->
    <div class="tabbar">
      <div 
        class="tabbar-item" 
        :class="{ active: activePage === 'dashboard' }"
        @click="activePage = 'dashboard'"
      >
        <svg class="tabbar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
        <div>首页</div>
      </div>
      <div 
        class="tabbar-item" 
        :class="{ active: activePage === 'input' }"
        @click="activePage = 'input'"
      >
        <svg class="tabbar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
        <div>输入</div>
      </div>
      <div 
        class="tabbar-item" 
        :class="{ active: activePage === 'data' }"
        @click="activePage = 'data'"
      >
        <svg class="tabbar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"/>
        </svg>
        <div>数据</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import DashboardPage from './components/DashboardPage.vue'
import InputPage from './components/InputPage.vue'
import DataPage from './components/DataPage.vue'

const activePage = ref('dashboard')

const currentPage = computed(() => {
  const pages = {
    dashboard: DashboardPage,
    input: InputPage,
    data: DataPage
  }
  return pages[activePage.value]
})
</script>

<style>
/* 全局样式已在 style.css 中定义 */
</style>
