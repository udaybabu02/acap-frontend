// Pointing exactly to your Java Spring Boot server
const BASE_URL = 'http://localhost:8090/api';

export const api = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  
  // Ensure we are sending JSON data
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    // If Java sends back a 400 or 401 error, we catch it here
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Network response was not ok');
  }

  return response.json();
};