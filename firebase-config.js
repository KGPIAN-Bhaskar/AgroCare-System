// Firebase Web SDK Initialization via Dynamic Environment Config

const env = (typeof window !== "undefined" && window.AGROCARE_ENV) ? window.AGROCARE_ENV : {};

const firebaseConfig = {
  apiKey: "AIzaSyD0kRkTjbJ3p7bKKt_o0jFbBhx6x7G7hHk",
  authDomain: "agrocare-7a62d.firebaseapp.com",
  projectId: "agrocare-7a62d",
  storageBucket: "agrocare-7a62d.firebasestorage.app",
  messagingSenderId: "845700293852",
  appId: "1:845700293852:web:b4b57d74e1871298f78019"
};

// Initialize Firebase
if (typeof firebase !== "undefined" && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth() : null;
const db = (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore() : null;

// Optional settings for Firestore
if (db && db.settings) {
  db.settings({ ignoreUndefinedProperties: true });
}
