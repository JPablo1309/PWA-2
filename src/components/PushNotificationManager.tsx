import { useState, useEffect } from 'react';

const PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY;

function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/\-/g, '+')
        .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

export function PushNotificationManager() {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [subscription, setSubscription] = useState<PushSubscription | null>(null);
    const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

    useEffect(() => {
        if ('serviceWorker' in navigator && 'PushManager' in window) {
            navigator.serviceWorker.ready.then(reg => {
                setRegistration(reg);
                reg.pushManager.getSubscription().then(sub => {
                    if (sub) {
                        setIsSubscribed(true);
                        setSubscription(sub);
                    }
                });
            });
        }
    }, []);

    const subscribeUser = async () => {
        if (!registration) return;

        try {
            const sub = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(PUBLIC_KEY)
            });
            setSubscription(sub);
            setIsSubscribed(true);
            console.log('User is subscribed:', JSON.stringify(sub));
            // Here you would typically send the subscription to your server
        } catch (err) {
            console.log('Failed to subscribe the user: ', err);
        }
    };

    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        return null; // Push notifications not supported
    }

    return (
        <div className="p-4 bg-white rounded-lg shadow-md mt-4">
            <h3 className="text-lg font-semibold mb-2">Notificaciones</h3>
            {isSubscribed ? (
                <div>
                    <p className="text-green-600 mb-2">¡Las notificaciones están activadas!</p>
                    <div className="text-xs text-gray-500 break-all bg-gray-100 p-2 rounded">
                        {/* Only for debugging purposes */}
                        DEBUG: {JSON.stringify(subscription).slice(0, 50)}...
                    </div>
                </div>
            ) : (
                <div>
                    <p className="text-gray-600 mb-4">Activa las notificaciones para recibir recordatorios de práctica.</p>
                    <button
                        onClick={subscribeUser}
                        className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors w-full"
                    >
                        Activar Notificaciones
                    </button>
                </div>
            )}
        </div>
    );
}
