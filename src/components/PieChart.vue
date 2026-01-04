<template>
  <div class="pie-chart">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <g :transform="`translate(${size / 2}, ${size / 2})`">
        <path
          v-for="(segment, index) in segments"
          :key="index"
          :d="segment.path"
          :fill="segment.color"
          :stroke="'#fff'"
          :stroke-width="2"
        />
      </g>
    </svg>
    <div class="pie-legend">
      <div 
        v-for="(item, index) in data" 
        :key="index"
        class="legend-item"
      >
        <span class="legend-color" :style="{ backgroundColor: item.color }"></span>
        <span class="legend-text">{{ item.name }}: ¥{{ formatMoney(item.value) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  size: {
    type: Number,
    default: 200
  }
})

const formatMoney = (value) => {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

const segments = computed(() => {
  const total = props.data.reduce((sum, item) => sum + item.value, 0)
  if (total === 0) return []

  // 如果只有一个数据项，绘制完整的圆
  if (props.data.length === 1) {
    const radius = props.size / 2 - 10
    return [{
      path: `M 0 -${radius} A ${radius} ${radius} 0 1 1 0 ${radius} A ${radius} ${radius} 0 1 1 0 -${radius}`,
      color: props.data[0].color
    }]
  }

  let currentAngle = -Math.PI / 2 // 从顶部开始
  const radius = props.size / 2 - 10

  return props.data.map(item => {
    const angle = (item.value / total) * 2 * Math.PI
    const startAngle = currentAngle
    const endAngle = currentAngle + angle

    const x1 = radius * Math.cos(startAngle)
    const y1 = radius * Math.sin(startAngle)
    const x2 = radius * Math.cos(endAngle)
    const y2 = radius * Math.sin(endAngle)

    const largeArcFlag = angle > Math.PI ? 1 : 0

    const path = [
      `M 0 0`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `Z`
    ].join(' ')

    currentAngle = endAngle

    return {
      path,
      color: item.color
    }
  })
})
</script>

<style scoped>
.pie-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
}

.pie-legend {
  margin-top: 20px;
  width: 100%;
}

.legend-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
  font-size: 14px;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 2px;
  margin-right: 8px;
  flex-shrink: 0;
}

.legend-text {
  color: var(--text-primary);
}
</style>
