import React from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Calculator } from 'lucide-react';

export const Home: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Hola! 👋</h2>
                <p className="text-gray-600">Aprende sobre múltiplos, divisores y las reglas mágicas de divisibilidad.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                <h3 className="font-semibold text-gray-700 ml-1">Lecciones</h3>

                <Link to="/lesson/multiples" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:bg-indigo-50 transition-colors">
                    <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
                        <Book size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">Múltiplos</h4>
                        <p className="text-sm text-gray-500">¿Qué son y cómo encontrarlos?</p>
                    </div>
                </Link>

                <Link to="/lesson/divisors" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:bg-pink-50 transition-colors">
                    <div className="bg-pink-100 p-3 rounded-lg text-pink-600">
                        <Calculator size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">Divisores</h4>
                        <p className="text-sm text-gray-500">Encuentra los divisores exactos.</p>
                    </div>
                </Link>

                <Link to="/lesson/criteria" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:bg-violet-50 transition-colors">
                    <div className="bg-violet-100 p-3 rounded-lg text-violet-600">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">Criterios (2, 3, 5)</h4>
                        <p className="text-sm text-gray-500">Trucos para dividir rápido.</p>
                    </div>
                </Link>
            </div>

            <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-2xl text-white shadow-lg mt-6">
                <h3 className="text-xl font-bold mb-2">¿Listo para un reto?</h3>
                <p className="mb-4 opacity-90">Pon a prueba lo que aprendiste con una evaluación rápida.</p>
                <Link to="/evaluation" className="inline-block bg-white text-primary font-bold py-2 px-6 rounded-full shadow-md hover:bg-gray-100 transition-colors">
                    Empezar Evaluación
                </Link>
            </div>
        </div>
    );
};
