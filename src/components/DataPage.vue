<template>
  <div class="page">
    <div class="page-header">
      <h1 class="page-title">数据管理</h1>
    </div>

    <!-- 导出数据 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">导出数据</div>
      <div class="weui-panel__bd">
        <p class="text-secondary" style="font-size: 14px; margin-bottom: 12px;">
          将所有数据导出为 JSON 格式，可用于备份或迁移
        </p>
        <button @click="handleExport" class="weui-btn">
          导出 JSON
        </button>
      </div>
    </div>

    <!-- 导入数据 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">导入数据</div>
      <div class="weui-panel__bd">
        <p class="text-secondary" style="font-size: 14px; margin-bottom: 12px;">
          从 JSON 文件或文本导入数据，将覆盖当前数据
        </p>
        <textarea 
          v-model="importText"
          placeholder="粘贴 JSON 数据..."
          class="import-textarea"
        ></textarea>
        <button @click="handleImport" class="weui-btn mt-12">
          导入数据
        </button>
        <div v-if="importMessage" class="import-message" :class="importSuccess ? 'success' : 'error'">
          {{ importMessage }}
        </div>
      </div>
    </div>

    <!-- 数据预览 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">当前数据预览</div>
      <div class="weui-panel__bd">
        <pre class="data-preview">{{ formattedData }}</pre>
      </div>
    </div>

    <!-- 重置数据 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">重置数据</div>
      <div class="weui-panel__bd">
        <p class="text-secondary" style="font-size: 14px; margin-bottom: 12px;">
          清空所有数据，恢复到初始状态（此操作不可撤销）
        </p>
        <button @click="handleReset" class="weui-btn weui-btn_danger">
          重置所有数据
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBudgetCalculator } from '../composables/useBudgetCalculator'

const { budgetData, exportData, importData, resetData } = useBudgetCalculator()

const importText = ref('')
const importMessage = ref('')
const importSuccess = ref(false)

const formattedData = computed(() => {
  return JSON.stringify(budgetData.value, null, 2)
})

const handleExport = () => {
  const data = exportData()
  
  // 创建下载链接
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `家庭财务数据_${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)

  // 同时复制到剪贴板
  if (navigator.clipboard) {
    navigator.clipboard.writeText(data).then(() => {
      alert('数据已导出并复制到剪贴板')
    }).catch(() => {
      alert('数据已导出')
    })
  } else {
    alert('数据已导出')
  }
}

const handleImport = () => {
  if (!importText.value.trim()) {
    importMessage.value = '请粘贴 JSON 数据'
    importSuccess.value = false
    return
  }

  const success = importData(importText.value)
  
  if (success) {
    importMessage.value = '导入成功！'
    importSuccess.value = true
    importText.value = ''
    setTimeout(() => {
      importMessage.value = ''
    }, 3000)
  } else {
    importMessage.value = '导入失败，请检查 JSON 格式是否正确'
    importSuccess.value = false
  }
}

const handleReset = () => {
  if (confirm('确定要重置所有数据吗？此操作不可撤销！')) {
    resetData()
    alert('数据已重置')
  }
}
</script>

<style scoped>
.import-textarea {
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 14px;
  font-family: monospace;
  resize: vertical;
  outline: none;
}

.import-textarea:focus {
  border-color: var(--primary-color);
}

.import-message {
  margin-top: 12px;
  padding: 12px;
  border-radius: 4px;
  font-size: 14px;
}

.import-message.success {
  background-color: #e8f5e9;
  color: #2e7d32;
}

.import-message.error {
  background-color: #ffebee;
  color: #c62828;
}

.data-preview {
  font-size: 12px;
  font-family: monospace;
  background-color: #f5f5f5;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
  max-height: 300px;
  overflow-y: auto;
  line-height: 1.5;
}
</style>
