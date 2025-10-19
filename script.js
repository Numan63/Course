// Wait for the login form to be submitted
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
      event.preventDefault(); // Stop the form from submitting normally
      
      // --- ADMIN AREA: Manually add your users here ---
      const validUsers = {
        "student01": "pass123",
        "john-doe": "secret-course-word"
        // Add more users as they purchase
      };
      // ------------------------------------------------
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const errorMessage = document.getElementById('errorMessage');
      
      // Check if the entered username exists and if the password matches
      if (validUsers[username] && validUsers[username] === password) {
        // If login is successful, redirect to the dashboard
        window.location.href = 'lms-dashboard.html';
      } else {
        // If login fails, show an error message
        errorMessage.textContent = 'Invalid username or password.';
      }
    });
  }
});