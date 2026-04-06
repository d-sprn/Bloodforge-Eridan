// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  serverTimestamp 
} from 'firebase/firestore';

// === ВСТАВЬ СВОЙ КОНФИГ ===
const firebaseConfig = {
  apiKey: "AIzaSyAdvKDjNjaESzYy5gClLimOtXnBsXXbdlA",
  authDomain: "bloodforge-eridan.firebaseapp.com",
  projectId: "bloodforge-eridan",
  storageBucket: "bloodforge-eridan.firebasestorage.app",
  messagingSenderId: "350272114614",
  appId: "1:350272114614:web:4188872edebf23fd5b7b17"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Анонимный вход
export const loginAnonymously = async () => {
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user.uid;
  } catch (err) {
    console.error('Ошибка анонимного входа:', err);
    throw err;
  }
};

// Сохранение данных пользователя
export const saveUserData = async (uid: string, data: any) => {
  try {
    const docRef = doc(db, 'users', uid);

    await setDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
      lastActiveTimestamp: Date.now(),
    }, { merge: true });

    console.log(`✅ Данные пользователя ${uid} сохранены`);
    return true;
  } catch (error) {
    console.error('❌ Ошибка сохранения данных:', error);
    return false;
  }
};

// Загрузка данных пользователя
export const loadUserData = async (uid: string) => {
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      console.log(`✅ Данные пользователя ${uid} загружены`);
      return data;
    } else {
      console.log(`🆕 Пользователь ${uid} не найден — будет создан новый`);
      return null;
    }
  } catch (error) {
    console.error('❌ Ошибка загрузки данных:', error);
    return null;
  }
};