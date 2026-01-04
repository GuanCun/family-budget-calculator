import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// 注册 PWA Service Worker
import { registerSW } from 'virtual:pwa-register'

const updateSW = registerSW({
  onNeedRefresh() {
    console.log('新版本可用')
  },
  onOfflineReady() {
    console.log('应用已准备好离线使用')
  }
})

createApp(App).mount('#app')
