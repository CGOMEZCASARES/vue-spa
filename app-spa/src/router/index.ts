import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/modules/landing/views/HomeView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'home', component: HomeView},
    {path: '/pricing', name: 'pricing', component: () => import('@/modules/landing/views/PricingView.vue')  },
    {path: '/features', name: 'features', component: ()=> import('@/modules/landing/views/FeaturesView.vue')    },
    {path: '/contact', name: 'contact', component: ()=> import('@/modules/landing/views/ContactView.vue')     },        
    {path: '/auth', name: 'auth', component: ()=> import('@/modules/auth/views/LoginView.vue')     },
  ],
})

export default router
