
# ACAP Frontend (Vue 3 + Vite + TS)

## Run
```bash
cp .env.example .env
npm install
npm run dev
```

Set `VITE_API_BASE_URL` to your backend URL (default `http://localhost:8080/api`).

## Pages
- Admin Dashboard: upload CSV questions to `/api/questions/bulk`
- Candidate Exam: start exam and submit answers
- Results: list my exam scores

> This is a starter aligned to the BRD. Build out auth, RBAC, and richer UI as you progress.
