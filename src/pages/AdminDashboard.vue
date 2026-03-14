<template>
  <div class="page-card">
    <h1 class="page-title">Admin Dashboard</h1>
    <p class="page-subtitle">Upload new questions or view the existing question bank.</p>
    
    <div class="upload-section">
      <h3>Upload Questions (CSV)</h3>
      <div class="file-input-wrapper">
        <input type="file" id="file-upload" class="file-input" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.upload-section { background: #f8fafc; border: 2px dashed #cbd5e1; padding: 40px; border-radius: 8px; text-align: center; margin-top: 20px; }
.upload-section h3 { color: #004A8F; margin-bottom: 20px; font-weight: 600;}
.file-input { font-size: 1rem; padding: 10px; cursor: pointer;}
</style>