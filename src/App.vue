<script setup lang="ts">
</script>

<template>
  <header class="corporate-banner">
    <div class="logo-wrapper">
      <img src="https://amaramam.com/assets/logo-C6rJt8pM.png" alt="Amaramam Logo" />
    </div>
    <h1>AMARAMAM SERVICES PRIVATE LIMITED</h1>
  </header>

  <header class="app-header" v-if="$route.path !== '/login' && $route.path !== '/register'">
    <h2>ACAP - Assessment & Certification</h2>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/admin">Admin</router-link>
      <router-link to="/exam">Exam</router-link>
      <router-link to="/results">Results</router-link>
      <router-link to="/login">Login</router-link>
      <router-link to="/register">Register</router-link>
    </nav>
  </header>

  <main class="main-content" :class="{ 'auth-layout': $route.path === '/login' || $route.path === '/register' }">
    <router-view />
  </main>
</template>

<style>
/* GLOBAL STYLES */
* { box-sizing: border-box; margin: 0; padding: 0; }
body, html { 
  font-family: 'Poppins', sans-serif; 
  background-color: #f0f4f8; 
  color: #333; 
  overflow-x: hidden; 
  margin: 0;
  padding: 0;
}
#app {
  margin: 0 !important;
  padding: 0 !important;
  width: 100%;
}

/* Green Header - Matches Logo Green */
.corporate-banner { 
  background-color: #58d68d; 
  padding: 10px 30px; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  gap: 25px; 
  position: sticky; 
  top: 0; 
  z-index: 1000; 
  box-shadow: 0 4px 15px rgba(0,0,0,0.15); 
  height: 100px; /* INCREASED HEIGHT to fit the larger logo */
}

/* HIGHLIGHTED, ENLARGED & TRANSPARENT LOGO */
.logo-wrapper { 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  background-color: transparent; /* Removes the white box */
}
.logo-wrapper img { 
  height: 85px; /* INCREASED LOGO SIZE */
  width: auto; 
  object-fit: contain; 
  filter: drop-shadow(0px 2px 5px rgba(0,0,0,0.2)); /* Adds a subtle shadow to highlight the logo */
}

.corporate-banner h1 { 
  font-size: 2rem; /* Increased text size to match the bigger logo */
  color: white; 
  letter-spacing: 1.5px; 
  margin: 0; 
  font-weight: 700; 
  text-shadow: 1px 1px 3px rgba(0,0,0,0.15); /* Adds a subtle shadow to make the text pop */
}

/* White Navigation Bar */
.app-header { 
  display: flex; justify-content: space-between; align-items: center; 
  background-color: white; padding: 15px 30px; border-radius: 8px; 
  margin: 25px auto; max-width: 1000px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); 
}
.app-header h2 { color: #004A8F; font-size: 1.4rem; font-weight: 600; margin: 0;}
nav { display: flex; gap: 20px; }
nav a { text-decoration: none; color: #64748b; font-weight: 600; font-size: 1.05rem; padding-bottom: 5px; border-bottom: 2px solid transparent; transition: all 0.3s; }
nav a:hover, nav a.router-link-exact-active { color: #004A8F; border-bottom: 2px solid #004A8F; }

/* Main Container Layouts */
.main-content { max-width: 1000px; margin: 0 auto; padding: 0 20px 40px; }
.main-content.auth-layout { 
  max-width: 100%; 
  margin: 0; 
  padding: 0; 
  height: calc(100vh - 100px); /* Adjusts the login page split perfectly under the new 100px header */
  display: flex; 
}

/* Global Card Styling for Dashboard Pages */
.page-card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 5px 20px rgba(0,0,0,0.05); }
.page-title { color: #004A8F; font-size: 1.8rem; font-weight: 600; margin-bottom: 10px; }
.page-subtitle { color: #64748b; font-size: 1rem; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 1px solid #e2e8f0; }

/* Global Tables */
table { width: 100%; border-collapse: collapse; margin-top: 1rem; border-radius: 8px; overflow: hidden; }
th { background-color: #004A8F; color: white; padding: 15px; text-align: left; font-weight: 600; }
td { padding: 15px; border-bottom: 1px solid #e2e8f0; color: #333; }
</style>