import { messaging } from '../firebase';
import { getToken } from 'firebase/messaging';

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications.');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      console.log('Notification permission granted.');
      const m = await messaging();
      if (m) {
        // In a real app, you'd provide a VAPID key from your Firebase Console
        // getToken(m, { vapidKey: '...' })
        try {
          const token = await getToken(m);
          console.log('FCM Token retrieved:', token);
        } catch (tokenError) {
          console.warn('Could not retrieve FCM token (likely missing VAPID key or service worker):', tokenError);
        }
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

export const showNotification = (title: string, options?: NotificationOptions) => {
  if (!('Notification' in window)) return;

  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/favicon.ico',
      ...options
    });
  }
};
