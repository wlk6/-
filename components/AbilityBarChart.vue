<template>
  <div ref="chartRef" style="width: 100%; height: 320px;"></div>
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  radarData: { type: Object, required: true },
  maxScore: { type: Number, default: 10 }
})

const chartRef = ref(null)
let chartInstance = null

const renderChart = () => {
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value)
  }
  const abilities = Object.entries(props.radarData).map(([key, score]) => ({
    name: key.split(' ')[0],
    value: score
  }))
  chartInstance.setOption({
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: params => {
        const item = params[0]
        return `${item.name}：${item.value}/${props.maxScore}`
      }
    },
    grid: { left: 80, right: 30, top: 20, bottom: 20 },
    xAxis: {
      type: 'value',
      min: 0,
      max: props.maxScore,
      axisLabel: { formatter: v => `${((v / props.maxScore) * 100).toFixed(0)}%` }
    },
    yAxis: {
      type: 'category',
      data: abilities.map(a => a.name),
      axisTick: { show: false }
    },
    series: [{
      type: 'bar',
      data: abilities.map(a => a.value),
      label: {
        show: true,
        position: 'right',
        formatter: v => `${((v.value / props.maxScore) * 100).toFixed(1)}%`
      },
      itemStyle: {
        color: '#667eea'
      }
    }]
  })
}

onMounted(renderChart)
watch(() => props.radarData, renderChart, { deep: true })
onBeforeUnmount(() => chartInstance && chartInstance.dispose())
</script> 