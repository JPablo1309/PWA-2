import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

export const Practice: React.FC = () => {
    const [number, setNumber] = useState(12);
    const [feedback, setFeedback] = useState<string | null>(null);

    const checkDivisibility = (divisor: number) => {
        const isDivisible = number % divisor === 0;
        if (isDivisible) {
            setFeedback(`¡Correcto! ${number} es divisible por ${divisor}.`);
            if (window.navigator.vibrate) window.navigator.vibrate(50);
        } else {
            setFeedback(`Incorrecto. ${number} NO es divisible por ${divisor}.`);
            if (window.navigator.vibrate) window.navigator.vibrate([100, 50, 100]);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Práctica Interactiva</h2>
            <p className="text-gray-600">Mueve el deslizador y prueba los criterios.</p>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
                <div className="text-6xl font-bold text-primary mb-8">{number}</div>

                <input
                    type="range"
                    min="1"
                    max="100"
                    value={number}
                    onChange={(e) => {
                        setNumber(parseInt(e.target.value));
                        setFeedback(null);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary mb-8"
                />

                <div className="grid grid-cols-3 gap-4">
                    <button
                        onClick={() => checkDivisibility(2)}
                        className="bg-indigo-100 text-indigo-700 py-3 rounded-xl font-bold hover:bg-indigo-200 transition-colors"
                    >
                        ¿Divisible por 2?
                    </button>
                    <button
                        onClick={() => checkDivisibility(3)}
                        className="bg-pink-100 text-pink-700 py-3 rounded-xl font-bold hover:bg-pink-200 transition-colors"
                    >
                        ¿Divisible por 3?
                    </button>
                    <button
                        onClick={() => checkDivisibility(5)}
                        className="bg-violet-100 text-violet-700 py-3 rounded-xl font-bold hover:bg-violet-200 transition-colors"
                    >
                        ¿Divisible por 5?
                    </button>
                </div>

                {feedback && (
                    <div className={`mt-6 p-4 rounded-lg ${feedback.startsWith('¡Correcto') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} animate-fade-in`}>
                        {feedback}
                    </div>
                )}
            </div>

            <button
                onClick={() => {
                    setNumber(Math.floor(Math.random() * 100) + 1);
                    setFeedback(null);
                }}
                className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-primary py-2"
            >
                <RefreshCw size={18} />
                Número aleatorio
            </button>
        </div>
    );
};
