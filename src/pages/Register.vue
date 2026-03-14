<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../lib/api' 

const router = useRouter()
const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const handleRegister = async () => {
  errorMessage.value = ''
  isLoading.value = true
  
  try {
    console.log('Attempting registration for:', email.value)
    
    // UPDATED: Added headers so Java knows this is JSON data!
    const response: any = await api('/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name.value,
        email: email.value.trim(), // Trim to prevent accidental space errors
        phone: phone.value,
        password: password.value
      })
    })

    console.log('Registration successful!', response)
    router.push('/login')

  } catch (error: any) {
    // This will catch backend errors like "Email already exists"
    errorMessage.value = error.message || 'Registration failed. Please check your details.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="split-layout">
    <div class="brand-section">
      <h1>Welcome to ARMS</h1>
      <p>Empowering the future through secure, efficient, and reliable examination solutions.</p>
    </div>
    
    <div class="form-section">
      <div class="form-container">
        <img src="https://amaramam.com/assets/logo-C6rJt8pM.png" alt="Amaramam Logo" class="logo-img">
        <h2 class="auth-title">Create Account</h2>
        <p class="auth-sub">Please enter your details to register</p>

        <div v-if="errorMessage" class="alert-error">
          <span>⚠️ {{ errorMessage }}</span>
        </div>

        <form @submit.prevent="handleRegister">
          <div class="input-group">
            <input type="text" v-model="name" placeholder="Full Name" required>
          </div>
          
          <div class="input-group">
            <input type="email" v-model="email" placeholder="Email Address" required>
          </div>
          
          <div class="input-group">
            <input type="tel" v-model="phone" placeholder="Phone Number" pattern="[0-9]{10}" title="Must be exactly 10 digits" required>
          </div>
          
          <div class="input-group">
            <input type="password" v-model="password" placeholder="Create Password" required>
          </div>
          
          <button type="submit" class="btn-submit" :disabled="isLoading">
            {{ isLoading ? 'Creating Account...' : 'Sign Up' }}
          </button>
        </form>
        
        <p class="auth-footer">Already have an account? <router-link to="/login">Log In</router-link></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.split-layout { display: flex; width: 100%; height: 100%; min-height: 100vh; }
.brand-section { flex: 1; background: linear-gradient(135deg, #002244, #004A8F); display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; padding: 40px; text-align: center; }
.brand-section h1 { font-size: 3rem; font-weight: 700; margin-bottom: 15px; }
.brand-section p { font-size: 1.2rem; opacity: 0.9; max-width: 400px; line-height: 1.6; }

.form-section { flex: 1; display: flex; justify-content: center; align-items: center; background-color: #fff; padding: 40px; }
.form-container { width: 100%; max-width: 380px; text-align: center; }
.logo-img { max-width: 200px; margin-bottom: 20px; }
.auth-title { color: #004A8F; font-size: 2rem; font-weight: 600; margin-bottom: 5px; }
.auth-sub { color: #64748b; margin-bottom: 30px; }

.alert-error { background-color: #fee2e2; border-left: 4px solid #ef4444; color: #b91c1c; padding: 12px; border-radius: 4px; margin-bottom: 20px; font-size: 0.9rem; text-align: left; }

.input-group { margin-bottom: 15px; }
.input-group input { width: 100%; padding: 15px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; font-family: 'Poppins', sans-serif; outline: none; transition: 0.3s; box-sizing: border-box;}
.input-group input:focus { border-color: #58d68d; box-shadow: 0 0 0 3px rgba(88, 214, 141, 0.2); }

.btn-submit { width: 100%; padding: 15px; background: #004A8F; color: white; border: none; border-radius: 8px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: 0.2s; font-family: 'Poppins', sans-serif; margin-top: 10px; }
.btn-submit:hover:not(:disabled) { background: #003366; box-shadow: 0 5px 15px rgba(0, 74, 143, 0.3); }
.btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

.auth-footer { margin-top: 25px; color: #64748b; }
.auth-footer a { color: #004A8F; text-decoration: none; font-weight: 600; }

@media (max-width: 768px) {
  .split-layout { flex-direction: column; }
  .brand-section { padding: 40px 20px; }
}
</style>