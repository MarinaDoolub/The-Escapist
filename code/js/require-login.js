// Protect this page by checking the signed-in user's saved account.
const currentUser = sessionStorage.getItem('currentUser');
let authenticated = false;

// Verify that the current user exists in local storage and has a valid username and password.
if (currentUser) {
  try {
    const storedUser = localStorage.getItem(currentUser);
    const user = storedUser ? JSON.parse(storedUser) : null;
    authenticated = user?.username === currentUser && typeof user.password === 'string';
  } catch (error) {
    console.error('Unable to verify the current user session.', error);
  }
}

// Redirect unauthenticated users to login and remember their destination.
if (!authenticated) {
  sessionStorage.removeItem('currentUser');
  sessionStorage.setItem('postLoginRedirect', window.location.pathname.split('/').pop());
  window.location.replace('login.html');
}
