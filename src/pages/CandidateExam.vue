<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../lib/api' // Make sure this path matches your project!

const router = useRouter()

// 1. Get the student's details and chosen subject from localStorage
const studentId = localStorage.getItem('studentId')
const subject = ref(localStorage.getItem('examSubject') || 'Java')

// 2. Reactive State for the Exam
const questions = ref<any[]>([])
const answers = ref<Record<number, string>>({}) // Stores { questionId: "A", questionId: "C" }
const isSubmitting = ref(false)

// 3. The 1-Hour Timer Logic (3600 seconds)
const timeLeft = ref(3600) 
let timerInterval: any = null

const formattedTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60).toString().padStart(2, '0')
  const seconds = (timeLeft.value % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
})

const startTimer = () => {
  timerInterval = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      // AUTO-SUBMIT TRIGGERED WHEN TIME HITS 0!
      clearInterval(timerInterval)
      alert("Time is up! Your exam is being automatically submitted.")
      submitExam()
    }
  }, 1000)
}

// 4. Fetch the questions from Java
const fetchQuestions = async () => {
  try {
    console.log(`Fetching ${subject.value} questions from backend...`)
    
    // NOTE: We will build this exact Java endpoint in Step 4!
    const response: any = await api(`/exam/start?subject=${subject.value}`, { method: 'GET' })
    
    // Assuming your Java backend returns a list inside "questions" or directly as an array
    questions.value = response.questions || response || []
    
  } catch (error) {
    console.error("Failed to fetch questions:", error)
    // TEMPORARY FALLBACK so you can see the UI even if Java isn't ready yet!
    questions.value = [
      { id: 1, questionText: "What is the size of an int variable in Java?", optionA: "8 bit", optionB: "16 bit", optionC: "32 bit", optionD: "64 bit" },
      { id: 2, questionText: "Which component is used to compile, debug and execute the java programs?", optionA: "JRE", optionB: "JIT", optionC: "JDK", optionD: "JVM" }
    ]
  }
}

// 5. Submit the exam back to Java for grading
const submitExam = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  clearInterval(timerInterval) // Stop the timer

  try {
    const payload = {
      uniqueId: studentId,
      subject: subject.value,
      answers: answers.value
    }
    console.log("Submitting to Java for grading:", payload)

    // NOTE: We will build this grading endpoint in Step 4!
    // const result = await api('/exam/submit', { method: 'POST', body: JSON.stringify(payload) })

    // Redirect to the Results page
    router.push('/results')

  } catch (error) {
    alert("There was an error submitting your exam. Please contact the administrator.")
    isSubmitting.value = false
  }
}

// 6. Security & Initialization
onMounted(() => {
  if (!studentId) {
    // Kicks them out to the login page if they try to cheat and bypass login!
    router.push('/login')
    return
  }
  fetchQuestions()
  startTimer()
})

onUnmounted(() => {
  clearInterval(timerInterval) // Clean up the timer if they leave the page
})
</script>

<template>
  <div class="page-card exam-container">
    
    <div class="exam-header">
      <div>
        <h1 class="page-title">{{ subject }} Certification Exam</h1>
        <p class="student-id">Candidate ID: <strong>{{ studentId }}</strong></p>
      </div>
      <div class="timer-box" :class="{ 'timer-warning': timeLeft <= 300 }">
        <span class="timer-label">Time Remaining</span>
        <span class="timer-value">{{ formattedTime }}</span>
      </div>
    </div>

    <div class="questions-wrapper">
      <div v-if="questions.length === 0" class="loading-state">
        Loading exam questions...
      </div>

      <div v-for="(q, index) in questions" :key="q.id" class="question-card">
        <h3 class="question-text">
          <span class="q-number">{{ index + 1 }}.</span> {{ q.questionText }}
        </h3>
        
        <div class="options-group">
          <label class="radio-container">
            <input type="radio" :name="'question-' + q.id" value="A" v-model="answers[q.id]">
            <span class="radio-custom"></span>
            {{ q.optionA }}
          </label>
          <label class="radio-container">
            <input type="radio" :name="'question-' + q.id" value="B" v-model="answers[q.id]">
            <span class="radio-custom"></span>
            {{ q.optionB }}
          </label>
          <label class="radio-container">
            <input type="radio" :name="'question-' + q.id" value="C" v-model="answers[q.id]">
            <span class="radio-custom"></span>
            {{ q.optionC }}
          </label>
          <label class="radio-container">
            <input type="radio" :name="'question-' + q.id" value="D" v-model="answers[q.id]">
            <span class="radio-custom"></span>
            {{ q.optionD }}
          </label>
        </div>
      </div>
    </div>

    <div class="submit-wrapper">
      <button class="btn-submit-exam" @click="submitExam" :disabled="isSubmitting">
        {{ isSubmitting ? 'Submitting...' : 'Finish & Submit Exam' }}
      </button>
    </div>

  </div>
</template>

<style scoped>
.exam-container {
  padding: 0; /* Remove default padding so the header can span full width */
  overflow: hidden;
}

.exam-header {
  background: #f8fafc;
  padding: 30px 40px;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0; /* Makes the timer follow the student as they scroll! */
  z-index: 100;
}
.page-title {
  margin-bottom: 5px;
}
.student-id {
  color: #64748b;
  font-size: 0.95rem;
}

.timer-box {
  background: #004A8F;
  color: white;
  padding: 15px 25px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 74, 143, 0.2);
  min-width: 160px;
}
.timer-box.timer-warning {
  background: #ef4444; /* Turns red when 5 minutes are left! */
  animation: pulse 2s infinite;
}
.timer-label {
  display: block;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.9;
}
.timer-value {
  display: block;
  font-size: 1.8rem;
  font-weight: 700;
  font-family: monospace;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
}

.questions-wrapper {
  padding: 40px;
  background: white;
}
.loading-state {
  text-align: center;
  padding: 50px;
  color: #64748b;
  font-size: 1.2rem;
}

.question-card {
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px dashed #cbd5e1;
}
.question-card:last-child {
  border-bottom: none;
}
.question-text {
  color: #1e293b;
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 20px;
}
.q-number {
  color: #004A8F;
  margin-right: 10px;
}

.options-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-left: 20px;
}
.radio-container {
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;
  font-size: 1.05rem;
  color: #334155;
  padding: 12px 20px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  transition: all 0.2s;
}
.radio-container:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
}
.radio-container input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #004A8F; /* Changes the radio button color to Navy */
}

/* Highlights the whole box when selected */
.radio-container:has(input:checked) {
  border-color: #004A8F;
  background-color: rgba(0, 74, 143, 0.05);
  font-weight: 600;
  color: #004A8F;
}

.submit-wrapper {
  padding: 0 40px 40px;
  text-align: right;
}
.btn-submit-exam {
  background: #58d68d; /* Using the Logo Mint Green for the submit button! */
  color: #004A8F; /* Navy text */
  border: none;
  padding: 15px 40px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: 0.3s;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 4px 15px rgba(88, 214, 141, 0.3);
}
.btn-submit-exam:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(88, 214, 141, 0.4);
}
.btn-submit-exam:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>