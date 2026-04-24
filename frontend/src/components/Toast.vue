<template>
  <div class="toast" :class="[type, { show: isVisible }]">
    <div class="toast-content">
      <span class="toast-icon">
        <span v-if="type === 'success'">✅</span>
        <span v-if="type === 'error'">❌</span>
        <span v-if="type === 'info'">ℹ️</span>
      </span>
      <p class="toast-message">{{ message }}</p>
    </div>
    <button class="toast-close" @click="hide">✕</button>
  </div>
</template>

<script>
export default {
  props: {
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: 'info',
      validator: (value) => ['success', 'error', 'info'].includes(value),
    },
    duration: {
      type: Number,
      default: 3000,
    },
  },
  data() {
    return {
      isVisible: false,
      timeout: null,
    };
  },
  methods: {
    show() {
      this.isVisible = true;
      this.timeout = setTimeout(() => {
        this.hide();
      }, this.duration);
    },
    hide() {
      this.isVisible = false;
      if (this.timeout) clearTimeout(this.timeout);
    },
  },
  beforeUnmount() {
    if (this.timeout) clearTimeout(this.timeout);
  },
};
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 16px 20px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 300px;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  opacity: 0;
  transform: translateY(100px);
  transition: all 0.3s ease-out;
  z-index: 1000;
}

.toast.show {
  opacity: 1;
  transform: translateY(0);
}

.toast.success {
  background-color: #10b981;
  color: white;
}

.toast.error {
  background-color: #ef4444;
  color: white;
}

.toast.info {
  background-color: #3b82f6;
  color: white;
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.toast-icon {
  font-size: 20px;
}

.toast-message {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
}

.toast-close {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 18px;
  padding: 0;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.toast-close:hover {
  opacity: 1;
}

@media (max-width: 480px) {
  .toast {
    min-width: 100%;
    max-width: calc(100% - 20px);
    right: 10px;
    left: 10px;
  }
}
</style>
