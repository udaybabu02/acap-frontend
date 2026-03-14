<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const studentName = ref('')
const studentId = ref('')
const hasAgreed = ref(false)

onMounted(() => {
  // 1. Pull the data we securely saved during the Login step
  const storedName = localStorage.getItem('studentName')
  const storedId = localStorage.getItem('studentId')

  // 2. Security Check: If they don't have an ID, they didn't log in properly!
  if (!storedId) {
    console.warn("Unauthorized access. Redirecting to login...")
    router.push('/login')
    return
  }

  // 3. Set the variables so the template can display them
  studentName.value = storedName || 'Student'
  studentId.value = storedId
})

const startExam = () => {
  if (hasAgreed.value) {
    console.log(`Starting exam for Student ID: ${studentId.value}`)
    // Redirect the student to the actual exam dashboard or subject selection
    router.push('/dashboard') // CHANGE THIS if your exam route is named differently (e.g., '/exam')
  }
}
</script>

<template>
  <div class="page-layout">
    <div class="instructions-container">
      
      <div class="header">
        <img src="https://amaramam.com/assets/logo-C6rJt8pM.png" alt="ARMS Logo" class="logo">
        <h2>Examination Instructions</h2>
      </div>

      <div class="candidate-info">
        <p><strong>Candidate:</strong> {{ studentName }}</p>
        <p><strong>Unique ID:</strong> <span class="badge">{{ studentId }}</span></p>
      </div>

      <div class="rules-box">
        <h3>Please read the following instructions carefully:</h3>
        <ul>
          <li><strong>Duration:</strong> The examination will strictly last for the allotted time. The timer will start immediately after clicking 'Start Exam'.</li>
          <li><strong>Navigation:</strong> Do not refresh the page or use the browser's back button, or your exam will be automatically submitted.</li>
          <li><strong>Submission:</strong> The exam will auto-submit when the timer reaches zero. You can also manually submit once you finish.</li>
          <li><strong>Monitoring:</strong> Your activity is being logged based on your Unique Candidate ID.</li>
        </ul>
      </div>

      <div class="action-section">
        <label class="agreement-label">
          <input type="checkbox" v-model="hasAgreed" class="checkbox">
          I have read and understood the instructions and agree to comply with the rules.
        </label>
        
        <button 
          @click="startExam" 
          class="btn-start" 
          :disabled="!hasAgreed"
        >
          Start Exam
        </button>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Page Layout */
.page-layout {
  min-height: 100vh;
  background-color: #f1f5f9;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: 'Poppins', sans-serif;
}

/* Main Container */
.instructions-container {
  background: white;
  width: 100%;
  max-width: 800px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  padding: 40px;
}

/* Header */
.header {
  text-align: center;
  margin-bottom: 30px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 20px;
}
.logo {
  max-width: 150px;
  margin-bottom: 15px;
}
.header h2 {
  color: #004A8F;
  margin: 0;
  font-size: 1.8rem;
}

/* Candidate Info */
.candidate-info {
  background: #e0f2fe;
  border-left: 4px solid #0284c7;
  padding: 15px 20px;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  color: #0c4a6e;
}
.candidate-info p {
  margin: 0;
  font-size: 1.1rem;
}
.badge {
  background: #0284c7;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: bold;
  letter-spacing: 1px;
}

/* Rules Box */
.rules-box h3 {
  color: #334155;
  font-size: 1.2rem;
  margin-bottom: 15px;
}
.rules-box ul {
  list-style-type: none;
  padding: 0;
}
.rules-box li {
  background: #f8fafc;
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  color: #475569;
  line-height: 1.6;
}
.rules-box li strong {
  color: #0f172a;
}

/* Action Section */
.action-section {
  margin-top: 30px;
  text-align: center;
  padding-top: 20px;
  border-top: 2px solid #e2e8f0;
}
.agreement-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  color: #334155;
  font-size: 1rem;
  margin-bottom: 20px;
}
.checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

/* Button */
.btn-start {
  background: #004A8F;
  color: white;
  border: none;
  padding: 15px 40px;
  font-size: 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-start:hover:not(:disabled) {
  background: #003366;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 74, 143, 0.3);
}
.btn-start:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}

/* Mobile Responsiveness */
@media (max-width: 600px) {
  .candidate-info {
    flex-direction: column;
    gap: 10px;
  }
  .instructions-container {
    padding: 20px;
  }
}
</style>