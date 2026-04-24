<template>
  <div id="app" class="app">
    <nav class="navbar">
      <div class="navbar-content">
        <router-link to="/" class="navbar-brand">
          🦸 Superhéroes SPA
        </router-link>
        <ul class="navbar-menu">
          <li>
            <router-link to="/" :class="{ active: $route.path === '/' }">
              Todos
            </router-link>
          </li>
          <li>
            <router-link
              to="/marvel"
              :class="{ active: $route.path === '/marvel' }"
            >
              🔴 Marvel
            </router-link>
          </li>
          <li>
            <router-link to="/dc" :class="{ active: $route.path === '/dc' }">
              🔵 DC
            </router-link>
          </li>
        </ul>
      </div>
    </nav>

    <main class="main-content">
      <router-view @show-toast="showToast" />
    </main>

    <toast
      ref="toast"
      :message="toastMessage"
      :type="toastType"
      :duration="3000"
    />
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import Toast from './components/Toast.vue';

export default defineComponent({
  components: {
    Toast,
  },
  data() {
    return {
      toastMessage: '',
      toastType: 'info',
    };
  },
  methods: {
    showToast(options) {
      this.toastMessage = options.message;
      this.toastType = options.type || 'info';
      this.$refs.toast.show();
    },
  },
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --success: #10b981;
  --error: #ef4444;
  --warning: #f59e0b;
  --dark: #1a1a1a;
  --light: #f9fafb;
  --border: #e5e7eb;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--light);
  color: var(--dark);
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.navbar-brand {
  font-size: 20px;
  font-weight: bold;
  color: var(--dark);
  text-decoration: none;
  transition: color 0.2s;
}

.navbar-brand:hover {
  color: var(--primary);
}

.navbar-menu {
  list-style: none;
  display: flex;
  gap: 32px;
}

.navbar-menu a {
  color: #555;
  text-decoration: none;
  transition: color 0.2s;
  font-weight: 500;
}

.navbar-menu a:hover,
.navbar-menu a.active {
  color: var(--primary);
}

.main-content {
  flex: 1;
  padding: 20px 0;
}

@media (max-width: 768px) {
  .navbar-content {
    flex-direction: column;
    height: auto;
    padding: 12px 20px;
    gap: 12px;
  }

  .navbar-menu {
    gap: 16px;
  }

  .navbar-menu a {
    font-size: 14px;
  }
}
</style>
