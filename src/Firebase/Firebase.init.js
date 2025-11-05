// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQ0b-pf16sIvxh_w6NxHIs9D8qSkTKQaw",
  authDomain: "smart-deals-40bfd.firebaseapp.com",
  projectId: "smart-deals-40bfd",
  storageBucket: "smart-deals-40bfd.firebasestorage.app",
  messagingSenderId: "20727503849",
  appId: "1:20727503849:web:fd63a22c1462c9d960c978"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);