import { FC, useEffect, useState } from 'react';
import { HistoryManager } from '../core/HistoryManager';

export const History: FC = () => {
    const [attempts, setAttempts] = useState<any[]>([]);

    useEffect(() => {
        const load = async () => {
            const manager = new HistoryManager();
            const data = await manager.getRecentAttempts(20);
            setAttempts(data);
        };
        load();
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Tu Historial</h2>

            {attempts.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                    <p>Aún no has realizado evaluaciones.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {attempts.map((attempt, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                            <div>
                                <p className="font-bold text-gray-800">
                                    {new Date(attempt.date).toLocaleDateString()}
                                    <span className="text-gray-400 font-normal text-sm ml-2">
                                        {new Date(attempt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </p>
                                <p className="text-sm text-gray-500">{attempt.totalQuestions} preguntas</p>
                            </div>
                            <div className={`text-xl font-bold ${attempt.score === attempt.totalQuestions ? 'text-green-600' : 'text-primary'}`}>
                                {attempt.score}/{attempt.totalQuestions}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
