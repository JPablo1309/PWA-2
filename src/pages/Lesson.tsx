import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const lessons: Record<string, { title: string; content: React.ReactNode }> = {
    multiples: {
        title: 'Múltiplos',
        content: (
            <div className="space-y-4">
                <p>Un <strong>múltiplo</strong> de un número es el resultado de multiplicar ese número por cualquier número entero.</p>
                <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
                    <p className="font-bold">Ejemplo:</p>
                    <p>Múltiplos de 3: 3, 6, 9, 12, 15...</p>
                    <p className="text-sm text-gray-600 mt-2">3 × 1 = 3</p>
                    <p className="text-sm text-gray-600">3 × 2 = 6</p>
                </div>
                <p>¡El 0 es múltiplo de todos los números!</p>
            </div>
        )
    },
    divisors: {
        title: 'Divisores',
        content: (
            <div className="space-y-4">
                <p>Un <strong>divisor</strong> es un número que divide a otro de forma <strong>exacta</strong> (sin dejar residuo).</p>
                <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500">
                    <p className="font-bold">Ejemplo:</p>
                    <p>Divisores de 10: 1, 2, 5, 10.</p>
                    <p className="text-sm text-gray-600 mt-2">10 ÷ 2 = 5 (Exacto)</p>
                    <p className="text-sm text-gray-600">10 ÷ 3 = 3.33 (No es exacto)</p>
                </div>
                <p>El 1 es divisor de todos los números.</p>
            </div>
        )
    },
    criteria: {
        title: 'Criterios de Divisibilidad',
        content: (
            <div className="space-y-6">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-indigo-600 mb-2">Criterio del 2</h3>
                    <p>Un número es divisible por 2 si <strong>termina en 0 o cifra par</strong> (2, 4, 6, 8).</p>
                    <p className="text-sm text-gray-500 mt-1">Ej: 24, 108, 50.</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-pink-600 mb-2">Criterio del 3</h3>
                    <p>Un número es divisible por 3 si <strong>la suma de sus cifras es múltiplo de 3</strong>.</p>
                    <p className="text-sm text-gray-500 mt-1">Ej: 123 (1+2+3 = 6, y 6 es múltiplo de 3).</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-violet-600 mb-2">Criterio del 5</h3>
                    <p>Un número es divisible por 5 si <strong>termina en 0 o en 5</strong>.</p>
                    <p className="text-sm text-gray-500 mt-1">Ej: 10, 25, 105.</p>
                </div>
            </div>
        )
    }
};

export const Lesson: React.FC = () => {
    const { topic } = useParams<{ topic: string }>();
    const lesson = topic ? lessons[topic] : null;

    if (!lesson) return <div>Lección no encontrada</div>;

    return (
        <div>
            <Link to="/" className="flex items-center text-gray-500 mb-4 hover:text-primary">
                <ArrowLeft size={20} className="mr-1" /> Volver
            </Link>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">{lesson.title}</h2>
            <div className="text-gray-700 leading-relaxed">
                {lesson.content}
            </div>
        </div>
    );
};
