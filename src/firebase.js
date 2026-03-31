import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// CRITICAL: Make sure initializeFirestore is inside these curly braces!
import { initializeFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyCHmsJvxWOulM3dmrpEPX8Q5ZRVYCp1c3E",
  authDomain: "my-portfolio-7018f.firebaseapp.com",
  projectId: "my-portfolio-7018f",
  storageBucket: "my-portfolio-7018f.firebasestorage.app",
  messagingSenderId: "504983965583",
  appId: "1:504983965583:web:6460ae84dd4ede1cf485fa",
  measurementId: "G-XHZ3J7XG0R"
};

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false, // Disables streams which often cause the CORS error you see
});

export const auth = getAuth(app);