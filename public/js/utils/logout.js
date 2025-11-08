export function addLogoutListeners() {
  document.addEventListener('DOMContentLoaded', function() {
    const $logoutBig = document.querySelector('.btn--logout-big');
    const $logoutSmall = document.querySelector('.btn--logout-small');
    
    [$logoutBig, $logoutSmall].forEach(button => {
      if (button) {
        button.addEventListener('click', async function() {
          try {
            const response = await fetch('/logout', {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                'Content-Type': 'application/json'
              },
              redirect: 'follow'
            });
  
            if (response.ok) {
              window.location.href = '/login'; // nodig omdat het een 1 page is met replace state denk ik
            } else {
              console.error('Logout failed');
            }
          } catch (error) {
            console.error('Error during logout:', error);
          }
        });
      }
    });
  });

}


