import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
    apiKey: 'AIzaSyDyjl2Pv-KzuIIicFmvikKXe2eUOwQ-v7s',
    authDomain: 'murciagram-cba81.firebaseapp.com',
    projectId: 'murciagram-cba81',
    storageBucket: 'murciagram-cba81.firebasestorage.app',
    messagingSenderId: '911406033736',
    appId: '1:911406033736:web:b5ed2401fa191e0462a17d'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);