import React, { useState, useEffect } from 'react';
import { QuestionBank, Randomizer, Question } from '../core/Logic';
import { HistoryManager } from '../core/HistoryManager';
import { useNavigate } from 'react-router-dom';

export const Evaluation: React.FC = () => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<{ questionId: string, correct: boolean }[]>([]);
    const [finished, setFinished] = useState(false);
    const [score, setScore] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            const bank = new QuestionBank();
            const history = new HistoryManager();
            const recent = await history.getRecentAttempts(5);

            // Collect IDs from recent attempts to avoid repetition
            const recentQuestionIds = recent.flatMap(attempt => attempt.details.map(d => d.questionId));
            const uniqueRecentIds = Array.from(new Set(recentQuestionIds));

            const q = Randomizer.getRandomQuestions(bank.getAll(), 5, uniqueRecentIds);
            setQuestions(q);
        };
        load();
    }, []);

    const handleAnswer = (option: string) => {
        const currentQ = questions[currentIndex];
        const isCorrect = currentQ.validate(option);

        if (isCorrect && window.navigator.vibrate) {
            window.navigator.vibrate(50);
        } else if (!isCorrect && window.navigator.vibrate) {
            window.navigator.vibrate([50, 50, 50]);
        }

        const newAnswers = [...answers, { questionId: currentQ.id, correct: isCorrect }];
        setAnswers(newAnswers);

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            finishQuiz(newAnswers);
        }
    };

    const finishQuiz = async (finalAnswers: { questionId: string, correct: boolean }[]) => {
        const correctCount = finalAnswers.filter(a => a.correct).length;
        setScore(correctCount);
        setFinished(true);

        const history = new HistoryManager();
        await history.saveAttempt({
            date: new Date(),
            score: correctCount,
            totalQuestions: questions.length,
            details: finalAnswers
        });
    };

    if (questions.length === 0) return <div className="p-8 text-center">Cargando preguntas...</div>;

    if (finished) {
        return (
            <div className="text-center space-y-6 py-8">
                <h2 className="text-3xl font-bold text-gray-800">¡Terminaste!</h2>
                <div className="text-6xl font-black text-primary">{score} / {questions.length}</div>
                <p className="text-gray-600">
                    {score === questions.length ? '¡Perfecto! 🌟' : score > questions.length / 2 ? '¡Bien hecho! 👍' : 'Sigue practicando 💪'}
                </p>
                <button
                    onClick={() => navigate('/history')}
                    className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-colors w-full"
                >
                    Ver Historial
                </button>
                <button
                    onClick={() => window.location.reload()}
                    className="text-primary font-semibold hover:underline"
                >
                    Intentar de nuevo
                </button>
            </div>
        );
    }

    const currentQ = questions[currentIndex];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Pregunta {currentIndex + 1} de {questions.length}</span>
                <span>Progreso: {Math.round((currentIndex / questions.length) * 100)}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
                ></div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">{currentQ.text}</h3>

                <div className="space-y-3">
                    {currentQ.options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAnswer(opt)}
                            className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-primary hover:bg-indigo-50 transition-all font-medium text-gray-700"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
