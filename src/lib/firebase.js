import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, query, where, deleteDoc, doc, updateDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch(() => {});

const starterCourses = [
  { id: 'ITE101', code: 'ITE101', name: 'APL' },
  { id: 'ITE202', code: 'ITE202', name: 'DSA' },
  { id: 'ITE305', code: 'ITE305', name: 'Database' },
  { id: 'ITE401', code: 'ITE401', name: 'Data Comunication' },
  { id: 'ITE102', code: 'ITE102', name: 'WCT' },
  { id: 'ITE201', code: 'ITE201', name: 'English' },
];

export async function getCourses() {
  return starterCourses;
}

export async function ensureStarterCourses() {
  return;
}

export async function getUserProfile(uid) {
  const snapshot = await getDocs(query(collection(db, 'students'), where('id', '==', uid)));
  if (snapshot.empty) return null;
  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
}
export async function saveUserProfile(uid, data) {
  const snapshot = await getDocs(query(collection(db, 'students'), where('id', '==', uid)));
  if (snapshot.empty) {
    await addDoc(collection(db, 'students'), { id: uid, ...data });
    return;
  }

  const docRef = snapshot.docs[0].ref;
  await updateDoc(docRef, data);
}

export async function getUserRegistrations(uid) {
  const snapshot = await getDocs(query(collection(db, 'registrations'), where('student_uid', '==', uid)));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function registerCourse(uid, courseId) {
  const existing = await getDocs(query(collection(db, 'registrations'), where('student_uid', '==', uid), where('course_id', '==', courseId)));
  if (!existing.empty) {
    throw new Error('already_registered');
  }

  await addDoc(collection(db, 'registrations'), {
    student_uid: uid,
    course_id: courseId,
    created_at: new Date().toISOString(),
  });
}

export async function dropCourse(uid, courseId) {
  const snapshot = await getDocs(query(collection(db, 'registrations'), where('student_uid', '==', uid), where('course_id', '==', courseId)));
  if (snapshot.empty) return;

  await Promise.all(snapshot.docs.map((docSnap) => deleteDoc(docSnap.ref)));
}
