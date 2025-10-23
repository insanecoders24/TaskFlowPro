import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as analyticsIsSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyA-YMZE5r0RX0SxFnSolEhWhiq8fIQWpUw',
  authDomain: 'notestaking-56819.firebaseapp.com',
  projectId: 'notestaking-56819',
  storageBucket: 'notestaking-56819.firebasestorage.app',
  messagingSenderId: '795567219583',
  appId: '1:795567219583:web:24131d092e32128e39b04a',
  measurementId: 'G-XPP8MCFH3M',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export let analytics: ReturnType<typeof getAnalytics> | null = null;
(async () => {
  try {
    if (typeof window !== 'undefined' && (await analyticsIsSupported())) {
      analytics = getAnalytics(app);
    }
  } catch {}
})();
