
// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

// Get references to the UI elements
const signInButton = document.getElementById('sign-in-button');
const signOutButton = document.getElementById('sign-out-button');
const userInfoDiv = document.getElementById('user-info');
const userNameSpan = document.getElementById('user-name');
const userPhotoImg = document.getElementById('user-photo');

// Sign in with Google
const signInWithGoogle = () => {
  auth.signInWithPopup(provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = result.credential;
      const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      console.log('User signed in:', user);
    })
    .catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.email;
      // The firebase.auth.AuthCredential type that was used.
      const credential = error.credential;
      console.error('Sign-in error:', errorMessage);
    });
};

// Sign out
const signOut = () => {
  auth.signOut().then(() => {
    // Sign-out successful.
    console.log('User signed out.');
  }).catch((error) => {
    // An error happened.
    console.error('Sign-out error:', error);
  });
};

// Listen for auth state changes
auth.onAuthStateChanged(user => {
  if (user) {
    // User is signed in.
    userInfoDiv.style.display = 'block';
    signInButton.style.display = 'none';
    userNameSpan.textContent = user.displayName;
    userPhotoImg.src = user.photoURL;
  } else {
    // User is signed out.
    userInfoDiv.style.display = 'none';
    signInButton.style.display = 'block';
  }
});

// Add event listeners
signInButton.addEventListener('click', signInWithGoogle);
signOutButton.addEventListener('click', signOut);
