import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Lesson } from './pages/Lesson';
import { Practice } from './pages/Practice';
import { Evaluation } from './pages/Evaluation';
import { History } from './pages/History';
import { InstallPWAButton } from './components/InstallPWAButton';
import { Home as HomeIcon, BookOpen, Brain, History as HistoryIcon } from 'lucide-react';

import { PushNotificationManager } from './components/PushNotificationManager';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 pb-20">
                <header className="bg-primary text-white p-4 shadow-md sticky top-0 z-10">
                    <h1 className="text-xl font-bold text-center">Múltiplos y Divisores</h1>
                </header>

                <main className="p-4 max-w-md mx-auto">
                    <PushNotificationManager />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/lesson/:topic" element={<Lesson />} />
                        <Route path="/practice" element={<Practice />} />
                        <Route path="/evaluation" element={<Evaluation />} />
                        <Route path="/history" element={<History />} />
                    </Routes>
                </main>

                <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-3 z-40 max-w-md mx-auto w-full">
                    <Link to="/" className="flex flex-col items-center text-gray-600 hover:text-primary">
                        <HomeIcon size={24} />
                        <span className="text-xs mt-1">Inicio</span>
                    </Link>
                    <Link to="/practice" className="flex flex-col items-center text-gray-600 hover:text-primary">
                        <Brain size={24} />
                        <span className="text-xs mt-1">Práctica</span>
                    </Link>
                    <Link to="/evaluation" className="flex flex-col items-center text-gray-600 hover:text-primary">
                        <BookOpen size={24} />
                        <span className="text-xs mt-1">Test</span>
                    </Link>
                    <Link to="/history" className="flex flex-col items-center text-gray-600 hover:text-primary">
                        <HistoryIcon size={24} />
                        <span className="text-xs mt-1">Historial</span>
                    </Link>
                </nav>

                <InstallPWAButton />
            </div>
        </Router>
    );
}

export default App;
