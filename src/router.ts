import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import PreviewButton from './pages/PreviewButton.vue'
import FlowState from './pages/FlowState.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/preview/button', component: PreviewButton },
    { path: '/flowstate', component: FlowState },
  ],
})
