import { getFirebaseMessaging } from "../lib/firebase";
import { getToken, onMessage } from "firebase/messaging";

export async function getFCMToken() {
  const messaging = getFirebaseMessaging();

  try {
    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    });
    console.log("✅ FCM Token:", token);
    return token;
  } catch (err) {
    console.error("❌ FCM Token Error:", err);
  }
}

// Optional: handle foreground messages
export function onForegroundMessage() {
  const messaging = getFirebaseMessaging();
  onMessage(messaging, (payload) => {
    console.log("📩 Foreground message:", payload);
  });
}
