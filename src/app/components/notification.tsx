"use client";
import { useEffect } from "react";
import { getFCMToken, onForegroundMessage } from "@/app/utils/fcm";

export default function NotificationSetup() {
  useEffect(() => {
    // ✅ Register Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then(() => console.log("✅ Service Worker Registered"))
        .catch((err) => console.error("❌ SW registration failed:", err));
    }

    // ✅ Ask for notification permission before requesting token
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        getFCMToken();
        onForegroundMessage();
      } else {
        console.warn("🔕 Notifications permission denied");
      }
    });
  }, []);

  return null;
}
