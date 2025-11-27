<template>
  <div ref="chartRef" style="width: 100%; height: 400px;"></div>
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
      trigger: 'item',
      formatter: params => {
        // params.value 是一个数组，对应每个维度的分数
        if (Array.isArray(params.value)) {
          return params.value.map((v, i) => `${abilities[i].name}：${v}/${props.maxScore}`).join('<br/>')
        } else {
          // 单个点
          return `${params.name}：${params.value}/${props.maxScore}`
        }
      }
    },
    radar: {
      indicator: abilities.map(a => ({ name: a.name, max: props.maxScore })),
      radius: '70%',
      splitNumber: 5, // 只显示5个格子
      axisName: { color: '#4a5568', fontWeight: 400, fontSize: 12 },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
      splitArea: { areaStyle: { color: ['#fff'] } },
      axisLine: { lineStyle: { color: '#e2e8f0' } }
    },
    series: [{
      name: '能力分布',
      type: 'radar',
      data: [
        {
          value: abilities.map(a => a.value),
          name: '能力分数',
          areaStyle: { color: 'rgba(102,126,234,0.3)' },
          lineStyle: { color: '#667eea' },
          symbol: 'circle',
          itemStyle: { color: '#667eea' }
        }
      ]
    }]
  })
}

onMounted(renderChart)
watch(() => props.radarData, renderChart, { deep: true })
onBeforeUnmount(() => chartInstance && chartInstance.dispose())
</script> 