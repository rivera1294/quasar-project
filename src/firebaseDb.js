// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyCCV2CKNehrCfcATsNhDY8XjMZWsW9eaIA",
  authDomain: "quasartodolist-921ab.firebaseapp.com",
  projectId: "quasartodolist-921ab",
  storageBucket: "quasartodolist-921ab.firebasestorage.app",
  messagingSenderId: "682668953890",
  appId: "1:682668953890:web:33f5f7c5cf93d34a06d57b"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)


export default db;
