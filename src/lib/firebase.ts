import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDSa4HDuZn5K21Ty1E-uFBF9IXA_Pg8Sus',
  authDomain: 'treasureshirt-68b83.firebaseapp.com',
  projectId: 'treasureshirt-68b83',
  storageBucket: 'treasureshirt-68b83.firebasestorage.app',
  messagingSenderId: '999550128041',
  appId: '1:999550128041:web:d049592cc294c5a401beb8',
  measurementId: 'G-KNFS2XXS62',
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const db      = getFirestore(app);
export const storage = getStorage(app);
export const auth    = getAuth(app);
