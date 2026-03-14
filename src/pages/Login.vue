<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../lib/api' // <-- IMPORTED YOUR API FILE HERE!

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true
  
  try {
    console.log('Attempting login for:', email.value)
    
    // 1. Send the email and password to your REAL Java backend!
    const response: any = await api('/users/login', {
      method: 'POST',
      // NEW: Tell Java we are sending JSON data!
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value.trim(), // Trim removes accidental spaces
        password: password.value
      })
    })

    // 2. If Java says "Login successful!", it runs this code:
    console.log('Login successful!', response)
    
    // 3. Save student details from the database so we know who is taking the exam!
    localStorage.setItem('studentId', response.uniqueId)
    localStorage.setItem('studentName', response.email)
    
    // 4. REDIRECT TO INSTRUCTIONS FIRST
    router.push('/instructions')

  } catch (error: any) {
    // If Java rejects the login (wrong password/email), it shows the red alert
    errorMessage.value = error.message || 'Login failed. Please check your credentials.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="split-layout">
    <div class="brand-section">
      <h1>Welcome Back!</h1>
      <p>Ready to test your skills? Log in to access your dashboard and scheduled exams.</p>
    </div>
    
    <div class="form-section">
      <div class="form-container">
        <img src="https://amaramam.com/assets/logo-C6rJt8pM.png" alt="Logo" class="logo-img">
        <h2 class="auth-title">Student Login</h2>
        <p class="auth-sub">Please enter your credentials</p>

        <div v-if="errorMessage" class="alert-error">
          <span>⚠️ {{ errorMessage }}</span>
        </div>

        <form @submit.prevent="handleLogin">
          <div class="input-group">
            <input type="email" v-model="email" placeholder="Email Address" required>
          </div>
          <div class="input-group">
            <input type="password" v-model="password" placeholder="Password" required>
          </div>
          <button type="submit" class="btn-submit" :disabled="isLoading">
            {{ isLoading ? 'Logging in...' : 'Login Securely' }}
          </button>
        </form>
        <p class="auth-footer">Don't have an account? <router-link to="/register">Register Now</router-link></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.split-layout { display: flex; width: 100%; height: 100%; }
.brand-section { flex: 1; background: linear-gradient(135deg, #002244, #004A8F); display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; padding: 40px; text-align: center; }
.brand-section h1 { font-size: 3rem; font-weight: 700; margin-bottom: 15px; }
.brand-section p { font-size: 1.2rem; opacity: 0.9; max-width: 400px; line-height: 1.6; }

.form-section { flex: 1; display: flex; justify-content: center; align-items: center; background-color: #fff; padding: 40px; }
.form-container { width: 100%; max-width: 380px; text-align: center; }
.logo-img { max-width: 200px; margin-bottom: 20px; }
.auth-title { color: #004A8F; font-size: 2rem; font-weight: 600; margin-bottom: 5px; }
.auth-sub { color: #64748b; margin-bottom: 30px; }

.alert-error { background-color: #fee2e2; border-left: 4px solid #ef4444; color: #b91c1c; padding: 12px; border-radius: 4px; margin-bottom: 20px; font-size: 0.9rem; text-align: left; }

.input-group { margin-bottom: 20px; }
.input-group input { width: 100%; padding: 15px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; font-family: 'Poppins', sans-serif; outline: none; transition: 0.3s; box-sizing: border-box; }
.input-group input:focus { border-color: #58d68d; box-shadow: 0 0 0 3px rgba(88, 214, 141, 0.2); }

.btn-submit { width: 100%; padding: 15px; background: #004A8F; color: white; border: none; border-radius: 8px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: 0.2s; font-family: 'Poppins', sans-serif; margin-top: 10px; }
.btn-submit:hover:not(:disabled) { background: #003366; box-shadow: 0 5px 15px rgba(0, 74, 143, 0.3); }
.btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

.auth-footer { margin-top: 25px; color: #64748b; }
.auth-footer a { color: #004A8F; text-decoration: none; font-weight: 600; }
</style>