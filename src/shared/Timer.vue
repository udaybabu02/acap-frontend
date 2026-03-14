
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
const props = defineProps<{ totalSeconds:number }>()
const emit = defineEmits<{ (e:'expire'): void }>()
const left = ref(props.totalSeconds)
let id:number|undefined
onMounted(()=>{
  id = window.setInterval(()=>{
    left.value -= 1
    if(left.value<=0){
      if(id) window.clearInterval(id)
      emit('expire')
    }
  },1000)
})
onUnmounted(()=>{ if(id) window.clearInterval(id)})
</script>
<template>
  <span>{{ Math.floor(left/60).toString().padStart(2,'0') }}:{{ (left%60).toString().padStart(2,'0') }}</span>
</template>
