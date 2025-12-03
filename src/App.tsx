import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import Homepage from './pages/Homepage';
import Signup from './pages/Signup';
import Chatbot from './pages/Chatbot';
import About from './pages/About';
import Support from './pages/Support';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/about" element={<About />} />
            <Route path="/support" element={<Support />} />
            <Route path="/symptom-checker" element={<div>Symptom Checker (Coming Soon)</div>} />
            <Route path="*" element={<div>404 - Page Not Found</div>} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
