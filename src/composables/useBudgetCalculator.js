import { ref, computed } from 'vue'

/**
 * 家庭财务计算器核心逻辑
 * 
 * 核心计算公式：
 * 1. 年固定支出 = ∑(月付型 × 12) + ∑(年付型)
 * 2. 剩余月份 = 12 - 当前月份 + 1
 * 3. 今年剩余可支配金额 = (月收入 × 剩余月份 + 额外收入) - (年固定支出 - 已发生月份固定支出) - ∑一次性支出
 * 4. 下个月可支配金额 = 今年剩余可支配金额 / 剩余月份
 */

const STORAGE_KEY = 'family_budget_data'

// 默认数据结构
const getDefaultData = () => ({
  // 当前月份 (1-12)
  currentMonth: new Date().getMonth() + 1,
  // 月收入
  monthlyIncome: 0,
  // 当月额外一次性收入
  extraIncome: 0,
  // 年固定支出 - 月付型
  monthlyExpenses: [
    // { name: '房贷', amount: 0 }
  ],
  // 年固定支出 - 年付型
  yearlyExpenses: [
    // { name: '物业费', amount: 0 }
  ],
  // 一次性支出
  oneTimeExpenses: [
    // { name: '旅游', amount: 0, month: 1 }
  ]
})

export function useBudgetCalculator() {
  // 数据状态
  const budgetData = ref(getDefaultData())

  // 加载本地数据
  const loadData = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        budgetData.value = JSON.parse(stored)
      }
    } catch (error) {
      console.error('加载数据失败:', error)
    }
  }

  // 保存数据
  const saveData = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(budgetData.value))
    } catch (error) {
      console.error('保存数据失败:', error)
    }
  }

  // 导出数据
  const exportData = () => {
    return JSON.stringify(budgetData.value, null, 2)
  }

  // 导入数据
  const importData = (jsonString) => {
    try {
      const data = JSON.parse(jsonString)
      budgetData.value = { ...getDefaultData(), ...data }
      saveData()
      return true
    } catch (error) {
      console.error('导入数据失败:', error)
      return false
    }
  }

  // 重置数据
  const resetData = () => {
    budgetData.value = getDefaultData()
    saveData()
  }

  // ============ 核心计算逻辑 ============

  // 年固定支出总额
  const totalYearlyFixedExpenses = computed(() => {
    const monthlyTotal = budgetData.value.monthlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0) * 12,
      0
    )
    const yearlyTotal = budgetData.value.yearlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    )
    return monthlyTotal + yearlyTotal
  })

  // 剩余月份
  const remainingMonths = computed(() => {
    return 12 - budgetData.value.currentMonth + 1
  })

  // 已发生月份（已经过去的月份）
  const pastMonths = computed(() => {
    return budgetData.value.currentMonth - 1
  })

  // 今年总收入（包含剩余月份的月收入和额外收入）
  const totalYearIncome = computed(() => {
    return budgetData.value.monthlyIncome * remainingMonths.value + 
           budgetData.value.extraIncome
  })

  // 已发生的固定支出（过去月份的月付型支出）
  const pastFixedExpenses = computed(() => {
    const monthlyTotal = budgetData.value.monthlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    )
    return monthlyTotal * pastMonths.value
  })

  // 剩余需要支付的年固定支出
  const remainingYearlyFixedExpenses = computed(() => {
    const monthlyTotal = budgetData.value.monthlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0) * remainingMonths.value,
      0
    )
    const yearlyTotal = budgetData.value.yearlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    )
    return monthlyTotal + yearlyTotal
  })

  // 未来将发生的一次性支出（包含当前月及之后）
  const futureOneTimeExpenses = computed(() => {
    return budgetData.value.oneTimeExpenses
      .filter(item => item.month >= budgetData.value.currentMonth)
      .reduce((sum, item) => sum + (item.amount || 0), 0)
  })

  // 今年剩余可支配金额
  const remainingDisposableAmount = computed(() => {
    return totalYearIncome.value - 
           remainingYearlyFixedExpenses.value - 
           futureOneTimeExpenses.value
  })

  // 下个月可支配金额（核心指标）
  const nextMonthDisposable = computed(() => {
    if (remainingMonths.value === 0) return 0
    return remainingDisposableAmount.value / remainingMonths.value
  })

  // 年度支出结构（用于可视化）
  const expenseStructure = computed(() => {
    const monthlyTotal = budgetData.value.monthlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0) * 12,
      0
    )
    const yearlyTotal = budgetData.value.yearlyExpenses.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    )
    const oneTimeTotal = budgetData.value.oneTimeExpenses.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    )
    
    return [
      { name: '月付型支出', value: monthlyTotal, color: '#FF6B6B' },
      { name: '年付型支出', value: yearlyTotal, color: '#4ECDC4' },
      { name: '一次性支出', value: oneTimeTotal, color: '#FFE66D' }
    ].filter(item => item.value > 0)
  })

  // 支出占比
  const expenseRatio = computed(() => {
    const yearlyIncome = budgetData.value.monthlyIncome * 12 + budgetData.value.extraIncome
    if (yearlyIncome === 0) return 0
    return ((totalYearlyFixedExpenses.value / yearlyIncome) * 100).toFixed(1)
  })

  // 初始化时加载数据
  loadData()

  return {
    // 数据
    budgetData,
    
    // 数据操作
    saveData,
    exportData,
    importData,
    resetData,
    
    // 计算结果
    totalYearlyFixedExpenses,
    remainingMonths,
    remainingDisposableAmount,
    nextMonthDisposable,
    expenseStructure,
    expenseRatio
  }
}
