<template>
  <div class="app">
    <nav class="nav">
      <div class="nav-container">
        <div class="nav-content">
          <div class="nav-left">
            <div class="logo">
              <h1>Ad Tracker</h1>
            </div>
            <div class="nav-links">
              <router-link
                                to="/app"
                class="nav-link"
                active-class="active"
              >
                                <svg
                                    class="icon"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                    />
                </svg>
                                <span>Dashboard</span>
              </router-link>
              <router-link
                                to="/app/editor"
                class="nav-link"
                active-class="active"
              >
                                <svg
                                    class="icon"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                </svg>
                                <span>Create Ad</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <main class="main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup lang="ts"></script>

<style>
.app {
  min-height: 100vh;
  background-color: #f9fafb;
}

.nav {
  background-color: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid #e5e7eb;
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  height: 4rem;
}

.nav-left {
  display: flex;
  align-items: center;
}

.logo h1 {
  font-size: 1.25rem;
  font-weight: bold;
  background: linear-gradient(to right, #4f46e5, #9333ea);
    background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-links {
    display: flex;
  margin-left: 1.5rem;
    gap: 2rem;
}

.nav-links a span {
    display: none;
}

@media (min-width: 640px) {
    .nav-links a span {
        display: block;
  }
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.25rem;
  border-bottom: 2px solid transparent;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link:hover {
  color: #374151;
  border-color: #d1d5db;
}

.nav-link.active {
  color: #4f46e5;
  border-color: #4f46e5;
}

.icon {
  width: 1.25rem;
  height: 1.25rem;
  margin-right: 0.5rem;
}

.main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

@media (min-width: 640px) {
  .main {
    padding: 1.5rem;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c5c5c5;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
