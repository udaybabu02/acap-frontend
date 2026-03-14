import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import AdminDashboard from '../pages/AdminDashboard.vue'
import CandidateExam from '../pages/CandidateExam.vue'
import Results from '../pages/Results.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Instructions from '../pages/Instructions.vue' // <-- 1. ADD THIS IMPORT

const routes = [
  { path: '/', component: Home },
  { path: '/admin', component: AdminDashboard },
  { path: '/exam', component: CandidateExam },
  { path: '/results', component: Results },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/instructions', component: Instructions } // <-- 2. ADD THIS ROUTE
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router