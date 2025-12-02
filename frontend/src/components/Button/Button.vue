<template>
  <button 
    class="ui-button" 
    :class="[
      `ui-button--${type}`,
      { 'ui-button--disabled': disabled },
      { 'ui-button--block': block }
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: 'Button',
  props: {
    // 按钮类型: primary(主要按钮) | secondary(次要按钮)
    type: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary'].includes(value)
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 是否为块级按钮（占满宽度）
    block: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleClick(event) {
      if (!this.disabled) {
        this.$emit('click', event);
      }
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  user-select: none;
  outline: none;
  
  // 主要按钮样式
  &--primary {
    @include btn-primary;
  }
  
  // 次要按钮样式
  &--secondary {
    @include btn-secondary;
  }
  
  // 禁用状态
  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    
    &:active {
      transform: none;
    }
  }
  
  // 块级按钮
  &--block {
    width: 100%;
    display: flex;
  }
}
</style>
