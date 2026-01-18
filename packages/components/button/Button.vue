<template>
  <button class="ru-button" :class="styleClass" :disabled="disabled">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'RuButton' })

type ButtonProps = {
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  size?: 'large' | 'default' | 'small'
  plain?: boolean
  round?: boolean
  disabled?: boolean
}

// 设置默认值
const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'default',
  size: 'default',
  plain: false,
  round: false,
  disabled: false
})

const styleClass = computed(() => {
  return [
    `ru-button--${props.type}`,
    props.size !== 'default' ? `ru-button--${props.size}` : '',
    {
      'is-plain': props.plain,
      'is-round': props.round,
      'is-disabled': props.disabled
    }
  ]
})
</script>

<style scoped>
.ru-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 32px;
  white-space: nowrap;
  cursor: pointer;
  background: #ffffff;
  border: 1px solid #dcdfe6;
  color: #606266;
  text-align: center;
  box-sizing: border-box;
  outline: none;
  margin: 0;
  transition: 0.1s;
  font-weight: 500;
  user-select: none;
  padding: 8px 15px;
  font-size: 14px;
  border-radius: 4px;
}

/* 悬浮与点击的基本反馈 */
.ru-button:hover,
.ru-button:focus {
  color: #409eff;
  border-color: #c6e2ff;
  background-color: #ecf5ff;
}
.ru-button:active {
  color: #337ecc;
  border-color: #337ecc;
  outline: none;
}

/* --- 尺寸 Styles --- */
.ru-button--large {
  height: 40px;
  padding: 12px 19px;
  font-size: 16px;
  border-radius: 4px;
}
.ru-button--small {
  height: 24px;
  padding: 5px 11px;
  font-size: 12px;
  border-radius: 3px;
}

/* --- 圆角 Style --- */
.ru-button.is-round {
  border-radius: 20px;
}

/* --- 禁用状态 Disabled --- */
.ru-button.is-disabled,
.ru-button.is-disabled:hover,
.ru-button.is-disabled:focus {
  color: #c0c4cc;
  cursor: not-allowed;
  background-image: none;
  background-color: #fff;
  border-color: #ebeef5;
}

/* --- 🔵 Type: Primary (主要) --- */
.ru-button--primary {
  color: #fff;
  background-color: #409eff;
  border-color: #409eff;
}
.ru-button--primary:hover,
.ru-button--primary:focus {
  background: #79bbff;
  border-color: #79bbff;
  color: #fff;
}
.ru-button--primary:active {
  background: #337ecc;
  border-color: #337ecc;
  color: #fff;
}
/* Primary Disabled */
.ru-button--primary.is-disabled,
.ru-button--primary.is-disabled:hover,
.ru-button--primary.is-disabled:focus {
  color: #fff;
  background-color: #a0cfff;
  border-color: #a0cfff;
}

/* --- 🟢 Type: Success (成功) --- */
.ru-button--success {
  color: #fff;
  background-color: #67c23a;
  border-color: #67c23a;
}
.ru-button--success:hover,
.ru-button--success:focus {
  background: #95d475;
  border-color: #95d475;
  color: #fff;
}
.ru-button--success:active {
  background: #529b2e;
  border-color: #529b2e;
  color: #fff;
}
/* Success Disabled */
.ru-button--success.is-disabled,
.ru-button--success.is-disabled:hover,
.ru-button--success.is-disabled:focus {
  color: #fff;
  background-color: #b3e19d;
  border-color: #b3e19d;
}

/* --- 🟠 Type: Warning (警告) --- */
.ru-button--warning {
  color: #fff;
  background-color: #e6a23c;
  border-color: #e6a23c;
}
.ru-button--warning:hover,
.ru-button--warning:focus {
  background: #eebe77;
  border-color: #eebe77;
  color: #fff;
}
.ru-button--warning:active {
  background: #b88230;
  border-color: #b88230;
  color: #fff;
}
/* Warning Disabled */
.ru-button--warning.is-disabled,
.ru-button--warning.is-disabled:hover,
.ru-button--warning.is-disabled:focus {
  color: #fff;
  background-color: #f3d19e;
  border-color: #f3d19e;
}

/* --- 🔴 Type: Danger (危险) --- */
.ru-button--danger {
  color: #fff;
  background-color: #f56c6c;
  border-color: #f56c6c;
}
.ru-button--danger:hover,
.ru-button--danger:focus {
  background: #f89898;
  border-color: #f89898;
  color: #fff;
}
.ru-button--danger:active {
  background: #c45656;
  border-color: #c45656;
  color: #fff;
}
/* Danger Disabled */
.ru-button--danger.is-disabled,
.ru-button--danger.is-disabled:hover,
.ru-button--danger.is-disabled:focus {
  color: #fff;
  background-color: #fab6b6;
  border-color: #fab6b6;
}

/* --- 🔘 Type: Info (信息) --- */
.ru-button--info {
  color: #fff;
  background-color: #909399;
  border-color: #909399;
}
.ru-button--info:hover,
.ru-button--info:focus {
  background: #b1b3b8;
  border-color: #b1b3b8;
  color: #fff;
}
.ru-button--info:active {
  background: #73767a;
  border-color: #73767a;
  color: #fff;
}
/* Info Disabled */
.ru-button--info.is-disabled,
.ru-button--info.is-disabled:hover,
.ru-button--info.is-disabled:focus {
  color: #fff;
  background-color: #c8c9cc;
  border-color: #c8c9cc;
}
</style>
