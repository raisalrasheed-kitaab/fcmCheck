importScripts(
  "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js"
);

async function initFirebase() {
  const res = await fetch("/api/firebase-config");
  const config = await res.json();
  firebase.initializeApp(config);

  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const { title, body } = payload.notification || {};
    if (title && body) {
      self.registration.showNotification(title, { body });
    }
  });
}

initFirebase().catch(console.error);
