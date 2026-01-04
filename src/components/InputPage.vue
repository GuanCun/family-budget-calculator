<template>
  <div class="page">
    <div class="page-header">
      <h1 class="page-title">数据输入</h1>
    </div>

    <!-- 当前月份 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">当前月份</div>
      <div class="weui-panel__bd" style="padding: 0;">
        <div class="weui-cell">
          <div class="weui-label">当前月份</div>
          <select 
            v-model.number="budgetData.currentMonth" 
            @change="saveData"
            class="weui-select"
          >
            <option v-for="m in 12" :key="m" :value="m">{{ m }} 月</option>
          </select>
        </div>
      </div>
    </div>

    <!-- 收入 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">收入</div>
      <div class="weui-panel__bd" style="padding: 0;">
        <div class="weui-cell">
          <div class="weui-label">月收入</div>
          <input 
            v-model.number="budgetData.monthlyIncome" 
            @blur="saveData"
            type="number"
            placeholder="0"
            class="weui-input"
          />
        </div>
        <div class="weui-cell">
          <div class="weui-label">当月额外收入</div>
          <input 
            v-model.number="budgetData.extraIncome" 
            @blur="saveData"
            type="number"
            placeholder="0"
            class="weui-input"
          />
        </div>
      </div>
    </div>

    <!-- 月付型支出 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">
        月付型支出（每月固定）
      </div>
      <div class="weui-panel__bd">
        <div 
          v-for="(item, index) in budgetData.monthlyExpenses" 
          :key="index"
          class="expense-card"
        >
          <div class="expense-card-content">
            <input 
              v-model="item.name" 
              @blur="saveData"
              type="text"
              placeholder="名称（如房贷）"
              class="expense-name-input"
            />
            <div class="expense-amount-wrapper">
              <span class="currency-symbol">¥</span>
              <input 
                v-model.number="item.amount" 
                @blur="saveData"
                type="number"
                placeholder="0"
                class="expense-amount-input"
                inputmode="decimal"
              />
            </div>
          </div>
          <button 
            @click="removeMonthlyExpense(index)"
            class="expense-delete-btn"
            title="删除"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
        <button @click="addMonthlyExpense" class="weui-btn weui-btn_default mt-12">
          + 添加月付型支出
        </button>
      </div>
    </div>

    <!-- 年付型支出 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">
        年付型支出（每年一次）
      </div>
      <div class="weui-panel__bd">
        <div 
          v-for="(item, index) in budgetData.yearlyExpenses" 
          :key="index"
          class="expense-card"
        >
          <div class="expense-card-content">
            <input 
              v-model="item.name" 
              @blur="saveData"
              type="text"
              placeholder="名称（如物业费）"
              class="expense-name-input"
            />
            <div class="expense-amount-wrapper">
              <span class="currency-symbol">¥</span>
              <input 
                v-model.number="item.amount" 
                @blur="saveData"
                type="number"
                placeholder="0"
                class="expense-amount-input"
                inputmode="decimal"
              />
            </div>
          </div>
          <button 
            @click="removeYearlyExpense(index)"
            class="expense-delete-btn"
            title="删除"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
        <button @click="addYearlyExpense" class="weui-btn weui-btn_default mt-12">
          + 添加年付型支出
        </button>
      </div>
    </div>

    <!-- 一次性支出 -->
    <div class="weui-panel">
      <div class="weui-panel__hd">
        一次性支出
      </div>
      <div class="weui-panel__bd">
        <div 
          v-for="(item, index) in budgetData.oneTimeExpenses" 
          :key="index"
          class="expense-card onetime"
        >
          <div class="expense-card-content">
            <input 
              v-model="item.name" 
              @blur="saveData"
              type="text"
              placeholder="名称（如旅游）"
              class="expense-name-input"
            />
            <div class="expense-amount-wrapper">
              <select 
                v-model.number="item.month" 
                @change="saveData"
                class="expense-month-select"
              >
                <option v-for="m in 12" :key="m" :value="m">{{ m }}月</option>
              </select>
              <span class="currency-symbol">¥</span>
              <input 
                v-model.number="item.amount" 
                @blur="saveData"
                type="number"
                placeholder="0"
                class="expense-amount-input"
                inputmode="decimal"
              />
            </div>
          </div>
          <button 
            @click="removeOneTimeExpense(index)"
            class="expense-delete-btn"
            title="删除"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
        <button @click="addOneTimeExpense" class="weui-btn weui-btn_default mt-12">
          + 添加一次性支出
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBudgetCalculator } from '../composables/useBudgetCalculator'

const { budgetData, saveData } = useBudgetCalculator()

const addMonthlyExpense = () => {
  budgetData.value.monthlyExpenses.push({ name: '', amount: 0 })
  saveData()
}

const removeMonthlyExpense = (index) => {
  budgetData.value.monthlyExpenses.splice(index, 1)
  saveData()
}

const addYearlyExpense = () => {
  budgetData.value.yearlyExpenses.push({ name: '', amount: 0 })
  saveData()
}

const removeYearlyExpense = (index) => {
  budgetData.value.yearlyExpenses.splice(index, 1)
  saveData()
}

const addOneTimeExpense = () => {
  budgetData.value.oneTimeExpenses.push({ 
    name: '', 
    amount: 0, 
    month: budgetData.value.currentMonth 
  })
  saveData()
}

const removeOneTimeExpense = (index) => {
  budgetData.value.oneTimeExpenses.splice(index, 1)
  saveData()
}
</script>

<style scoped>
/* 优雅的卡片式支出项 */
.expense-card {
  position: relative;
  margin-bottom: 12px;
  padding: 16px;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  transition: all 0.2s;
}

.expense-card:hover {
  border-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(26, 173, 25, 0.1);
}

.expense-card-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 名称输入框 */
.expense-name-input {
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-bottom: 2px solid #f0f0f0;
  font-size: 16px;
  font-weight: 500;
  outline: none;
  transition: border-color 0.2s;
  background: transparent;
}

.expense-name-input:focus {
  border-bottom-color: var(--primary-color);
}

.expense-name-input::placeholder {
  color: #c0c0c0;
  font-weight: 400;
}

/* 金额输入区域 */
.expense-amount-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #f8f8f8;
  border-radius: 8px;
}

.currency-symbol {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary-color);
}

.expense-amount-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  outline: none;
  min-width: 60px;
}

.expense-amount-input::placeholder {
  color: #d0d0d0;
}

/* 月份选择器（一次性支出专用） */
.expense-month-select {
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  background: #e8e8e8;
  color: var(--text-primary);
  outline: none;
  cursor: pointer;
  font-weight: 500;
}

/* 删除按钮 - 固定在右上角 */
.expense-delete-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: #bfbfbf;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  padding: 0;
}

.expense-delete-btn svg {
  width: 18px;
  height: 18px;
}

.expense-delete-btn:hover {
  background: #fff1f0;
  color: var(--danger-color);
  transform: scale(1.1);
}

.expense-delete-btn:active {
  transform: scale(0.9);
}
</style>
