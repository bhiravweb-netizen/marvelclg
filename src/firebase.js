import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyA0OTuoNTlAR79q6oqrx-_5bEBynPG5KFI',
  authDomain: 'marvelclg.firebaseapp.com',
  projectId: 'marvelclg',
  storageBucket: 'marvelclg.firebasestorage.app',
  messagingSenderId: '319208376996',
  appId: '1:319208376996:web:087047db0218b3216b3431',
  measurementId: 'G-SHJP72FJWQ',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { app, auth, db, storage, analytics };
