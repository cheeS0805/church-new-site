import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import JoinPage from './pages/JoinPage';
import './styles/main.scss';

function App() {
    return (
        <div className="App">
            <main>
                <Routes>  
                    <Route path="/" element={<HomePage />} /> 
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} /> 

                     <Route path="/join" element={<JoinPage />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;