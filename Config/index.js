import app from "firebase/compat/app";
import "firebase/compat/auth"
import "firebase/compat/database"
// Your web app's Firebase configuration

const API_KEY_FIREBASE=process.env.EXPO_PUBLIC_API_KEY_FIREBASE
const AUTH_DOMAIN=process.env.EXPO_PUBLIC_AUTH_DOMAIN
const DATA_BASE_URL=process.env.EXPO_PUBLIC_DATA_BASE_URL
const PROJECT_ID=process.env.EXPO_PUBLIC_PROJECT_ID
const STORAGE_BUCKET=process.env.EXPO_PUBLIC_STORAGE_BUCKET
const MESSAGING_SENDER_ID=process.env.EXPO_PUBLIC_MESSAGING_SENDER_ID
const APP_ID=process.env.EXPO_PUBLIC_APP_ID

const firebaseConfig = {
  apiKey: API_KEY_FIREBASE,
  authDomain: AUTH_DOMAIN,
  databaseURL: DATA_BASE_URL,
  projectId: PROJECT_ID,
  storageBucket: STORAGE_BUCKET,
  messagingSenderId: MESSAGING_SENDER_ID,
  appId: APP_ID
};

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase ;