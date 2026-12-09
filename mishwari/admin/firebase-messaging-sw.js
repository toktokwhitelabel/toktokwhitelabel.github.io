// Service worker لإشعارات الويب (Firebase Cloud Messaging).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyA_iwY1UU2Or960M4zf4aiKyMp5AGGbj6w',
  authDomain: 'tuk-tuk-baladna.firebaseapp.com',
  projectId: 'tuk-tuk-baladna',
  storageBucket: 'tuk-tuk-baladna.firebasestorage.app',
  messagingSenderId: '483308730319',
  appId: '1:483308730319:web:20760a479fe37db5b484ba',
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(function (payload) {
  const n = payload.notification || {};
  const d = payload.data || {};
  self.registration.showNotification(n.title || d.title || 'مشواري', {
    body: n.body || d.body || '',
    icon: '/icons/Icon-192.png',
    badge: '/icons/Icon-192.png',
    dir: 'rtl',
    lang: 'ar',
  });
});
