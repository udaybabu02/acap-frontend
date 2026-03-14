
<script setup lang="ts">
import { ref } from 'vue'
import { BASE_URL } from '../lib/api'
const file = ref<File|null>(null)
const result = ref('')

async function upload(){
  if(!file.value) return
  const form = new FormData()
  form.append('file', file.value)
  const res = await fetch(`${BASE_URL}/questions/bulk`, { method:'POST', body: form })
  result.value = await res.text()
}
</script>

<template>
  <div style="border:1px solid #ddd;padding:1rem;margin:1rem 0;">
    <h3>Upload Questions (CSV)</h3>
    <input type="file" accept=".csv" @change="(e:any)=>file=e.target.files[0]" />
    <button @click="upload">Upload</button>
    <pre>{{ result }}</pre>
  </div>
</template>
