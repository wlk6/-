<template>
  <div class="radar-chart-container" @mouseleave="hideTooltip">
    <svg :width="size" :height="size" :viewBox="`0 0 ${viewBoxSize} ${viewBoxSize}`">
      <defs>
        <filter id="radar-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="rgba(0, 0, 0, 0.08)" flood-opacity="0.15" />
        </filter>
      </defs>

      <!-- Polygon Grid (Background) -->
      <polygon
        v-for="level in [0.25, 0.5, 0.75, 1]"
        :key="'grid-poly-' + level"
        :points="gridPolygonPoints(level)"
        class="radar-grid-polygon"
      />

      <!-- Grid lines (spokes) -->
      <line
        v-for="(point, index) in gridPoints"
        :key="'grid-line-' + index"
        :x1="center.x"
        :y1="center.y"
        :x2="point.x"
        :y2="point.y"
        class="radar-grid-line"
      />

      <!-- Data polygon -->
      <polygon :points="nonZeroPoints.map(p => `${p.point.x},${p.point.y}`).join(' ')" class="radar-data-polygon" />

      <!-- Data points (with tooltip) -->
      <circle
        v-for="item in nonZeroPoints"
        :key="'data-point-' + item.idx"
        :cx="item.point.x"
        :cy="item.point.y"
        :r="3"
        class="radar-data-point"
        @mouseenter="showTooltip(item.idx, item.point.x, item.point.y)"
        @mouseleave="hideTooltip"
      />

      <!-- Labels -->
      <text
        v-for="(label, idx) in labels"
        :key="'label-' + idx"
        :x="label.x"
        :y="label.y"
        class="radar-label"
        text-anchor="middle"
        alignment-baseline="middle"
      >
        {{ label.text }}
      </text>

      <!-- Tooltip -->
      <g v-if="tooltip.show">
        <rect
          :x="tooltip.x - tooltip.width / 2"
          :y="tooltip.y - 48"
          :width="tooltip.width"
          height="40"
          rx="8"
          fill="#FFFFFF"
          stroke="#EBEBEB"
          stroke-width="1"
          filter="url(#radar-shadow)"
        />
        <text
          :x="tooltip.x"
          :y="tooltip.y - 28"
          text-anchor="middle"
          alignment-baseline="middle"
          font-size="16"
          fill="#2C3E50"
          font-weight="bold"
          style="font-family: 'Segoe UI', sans-serif;"
        >
          {{ tooltip.text }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script>
import { computed, ref } from 'vue';

export default {
  props: {
    radarData: {
      type: Object,
      default: () => ({}),
      required: false,
    },
    size: {
      type: Number,
      default: 280, // Render size in pixels
    },
    maxScore: {
      type: Number,
      default: 10, // Max score for each ability
    },
  },
  setup(props) {
    const viewBoxSize = 200; // Internal SVG viewBox size
    const center = { x: viewBoxSize / 2, y: viewBoxSize / 2 };
    const radius = 60; // Max radius for the radar chart within the viewBox
    const minR = 12; // Minimum radius for 0 score points

    const abilities = computed(() => {
      return Object.entries(props.radarData || {}).map(([key, score]) => {
        const name = key.split(' ')[0]; // Extract Chinese part
        return { name, score: score || 0 }; // Ensure score is a number
      });
    });

    const numAxes = computed(() => abilities.value.length);

    const getPoint = (value, index, totalAxes) => {
      const angle = (Math.PI * 2 * index) / totalAxes - Math.PI / 2;
      const r = value === 0 ? minR : (value / props.maxScore) * (radius - minR) + minR;
      return {
        x: center.x + r * Math.cos(angle),
        y: center.y + r * Math.sin(angle),
      };
    };

    const gridPoints = computed(() => {
      return abilities.value.map((_, index) => getPoint(props.maxScore, index, numAxes.value));
    });

    const labels = computed(() => {
      return abilities.value.map((ability, index) => {
        const angle = (Math.PI * 2 * index) / numAxes.value - Math.PI / 2;
        const labelRadius = radius + 25; // Offset for labels outside the chart
        return {
          x: center.x + labelRadius * Math.cos(angle),
          y: center.y + labelRadius * Math.sin(angle),
          text: ability.name,
        };
      });
    });

    const gridPolygonPoints = (level) => {
      return abilities.value.map((_, index) => {
        const angle = (Math.PI * 2 * index) / numAxes.value - Math.PI / 2;
        const r = radius * level;
        const x = center.x + r * Math.cos(angle);
        const y = center.y + r * Math.sin(angle);
        return `${x},${y}`;
      }).join(' ');
    };

    // Tooltip related
    const tooltip = ref({ show: false, text: '', x: 0, y: 0, width: 140 });
    let canvasContext = null; // To store canvas context for getTextWidth

    const getTextWidth = (text, font = 'bold 16px "Segoe UI", sans-serif') => {
      if (typeof document === 'undefined') return 0; // For SSR safety
      if (!canvasContext) {
        const canvas = document.createElement('canvas');
        canvasContext = canvas.getContext('2d');
      }
      if (canvasContext) {
        canvasContext.font = font;
        return canvasContext.measureText(text).width;
      }
      return 0;
    };

    const showTooltip = (index, x, y) => {
      const ability = abilities.value[index];
      const text = `${ability.name}：${ability.score}/${props.maxScore}`;
      const width = Math.max(100, getTextWidth(text) + 32); // 32px padding
      tooltip.value = {
        show: true,
        text,
        x,
        y,
        width,
      };
    };

    const hideTooltip = () => {
      tooltip.value.show = false;
    };

    const nonZeroPoints = computed(() => {
      return abilities.value
        .map((ability, idx) => {
          if (ability.score > 0) {
            const angle = (Math.PI * 2 * idx) / numAxes.value - Math.PI / 2;
            const r = (ability.score / props.maxScore) * (radius - minR) + minR;
            return {
              point: {
                x: center.x + r * Math.cos(angle),
                y: center.y + r * Math.sin(angle),
              },
              idx,
              ability,
            };
          } else {
            return null;
          }
        })
        .filter(item => item);
    });

    return {
      viewBoxSize,
      center,
      abilities,
      gridPoints,
      labels,
      gridPolygonPoints,
      tooltip,
      showTooltip,
      hideTooltip,
      nonZeroPoints,
    };
  },
};
</script>

<style scoped>
.radar-chart-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  min-height: 250px;
}

.radar-grid-polygon {
  fill: none;
  stroke: #EBEBEB; /* Light grey for grid */
  stroke-width: 1px;
}

.radar-grid-line {
  stroke: #EBEBEB; /* Light grey for grid lines */
  stroke-width: 1px;
}

.radar-data-polygon {
  fill: rgba(52, 152, 219, 0.15); /* Light blue with opacity */
  stroke: #3498DB; /* Bright Blue for data line */
  stroke-width: 2px;
  transition: all 0.3s ease-out;
}

.radar-data-point {
  fill: #3498DB; /* Bright Blue for data points */
  stroke: #FFFFFF;
  stroke-width: 2px;
  cursor: pointer;
  transition: r 0.2s ease-in-out, fill 0.2s ease-in-out;
}

.radar-data-point:hover {
  fill: #2ECC71; /* Emerald Green on hover */
  r: 4px; /* Slightly larger radius on hover */
}

.radar-label {
  font-size: 11px;
  fill: #666666; /* Medium grey for labels */
  font-weight: 600;
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
}
</style>
