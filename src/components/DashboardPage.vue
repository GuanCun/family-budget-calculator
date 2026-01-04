<template>
  <div class="page">
    <!-- 核心指标 - 下个月可支配金额 -->
    <div class="hero-card">
      <div class="hero-label">下个月可支配金额</div>
      <div class="hero-amount" :class="{ 'negative': nextMonthDisposable < 0 }">
        ¥{{ formatMoney(nextMonthDisposable) }}
      </div>
      <div class="hero-info">
        剩余 {{ remainingMonths }} 个月 · 今年可支配 ¥{{ formatMoney(remainingDisposableAmount) }}
      </div>
    </div>

    <!-- 年度支出概览 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">年度支出结构</div>
      <div class="weui-panel__bd">
        <div v-if="expenseStructure.length > 0">
          <PieChart :data="expenseStructure" :size="240" />
          <div class="expense-summary">
            <div class="summary-item">
              <span class="summary-label">年固定支出</span>
              <span class="summary-value">¥{{ formatMoney(totalYearlyFixedExpenses) }}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">支出占比</span>
              <span class="summary-value">{{ expenseRatio }}%</span>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <p>暂无支出数据</p>
          <p class="text-secondary" style="font-size: 13px; margin-top: 8px;">
            请前往「输入」页面添加收入和支出
          </p>
        </div>
      </div>
    </div>

    <!-- 快速数据概览 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">数据概览</div>
      <div class="weui-panel__bd" style="padding: 0;">
        <div class="weui-cell">
          <div class="weui-label">当前月份</div>
          <div class="weui-cell__ft">{{ budgetData.currentMonth }} 月</div>
        </div>
        <div class="weui-cell">
          <div class="weui-label">月收入</div>
          <div class="weui-cell__ft">¥{{ formatMoney(budgetData.monthlyIncome) }}</div>
        </div>
        <div class="weui-cell" v-if="budgetData.extraIncome > 0">
          <div class="weui-label">额外收入</div>
          <div class="weui-cell__ft">¥{{ formatMoney(budgetData.extraIncome) }}</div>
        </div>
        <div class="weui-cell">
          <div class="weui-label">月付型支出</div>
          <div class="weui-cell__ft">{{ budgetData.monthlyExpenses.length }} 项</div>
        </div>
        <div class="weui-cell">
          <div class="weui-label">年付型支出</div>
          <div class="weui-cell__ft">{{ budgetData.yearlyExpenses.length }} 项</div>
        </div>
        <div class="weui-cell">
          <div class="weui-label">一次性支出</div>
          <div class="weui-cell__ft">{{ budgetData.oneTimeExpenses.length }} 项</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PieChart from './PieChart.vue'
import { useBudgetCalculator } from '../composables/useBudgetCalculator'

const {
  budgetData,
  totalYearlyFixedExpenses,
  remainingMonths,
  remainingDisposableAmount,
  nextMonthDisposable,
  expenseStructure,
  expenseRatio
} = useBudgetCalculator()

const formatMoney = (value) => {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}
</script>

<style scoped>
.hero-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 24px;
  text-align: center;
  color: white;
  margin: 12px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.hero-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 12px;
}

.hero-amount {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 12px;
}

.hero-amount.negative {
  color: #ffcccc;
}

.hero-info {
  font-size: 13px;
  opacity: 0.8;
}

.weui-cell__ft {
  font-size: 15px;
  color: var(--text-primary);
}

.expense-summary {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 15px;
}

.summary-label {
  color: var(--text-secondary);
}

.summary-value {
  color: var(--text-primary);
  font-weight: 500;
}

.empty-state {
  padding: 40px 20px;
  text-align: center;
  color: var(--text-secondary);
}
</style>
