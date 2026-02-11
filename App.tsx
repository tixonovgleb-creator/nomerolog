
import React, { useState, useEffect } from 'react';
import { Screen, Energies, AnalysisData } from './types';
import { calculateEnergies } from './utils/calculations';
import { generatePersonalityAnalysis } from './services/geminiService';

// Components
import WelcomeScreen from './components/WelcomeScreen';
import AboutScreen from './components/AboutScreen';
import DateInputScreen from './components/DateInputScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import ConsultationScreen from './components/ConsultationScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.WELCOME);
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => setCurrentScreen(Screen.INPUT);
  const handleAbout = () => setCurrentScreen(Screen.ABOUT);
  const handleBackToInput = () => setCurrentScreen(Screen.INPUT);
  const handleBackToWelcome = () => setCurrentScreen(Screen.WELCOME);

  const handleCalculate = async (date: string) => {
    setDateOfBirth(date);
    setCurrentScreen(Screen.LOADING);
    setError(null);

    try {
      const energies = calculateEnergies(date);
      const text = await generatePersonalityAnalysis(energies);
      setAnalysis({ energies, text });
      setCurrentScreen(Screen.RESULT);
    } catch (err) {
      setError('Произошла ошибка при расчете. Пожалуйста, попробуйте позже.');
      setCurrentScreen(Screen.INPUT);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.WELCOME:
        return <WelcomeScreen onStart={handleStart} onAbout={handleAbout} />;
      case Screen.ABOUT:
        return <AboutScreen onNext={handleStart} onBack={handleBackToWelcome} />;
      case Screen.INPUT:
        return <DateInputScreen onCalculate={handleCalculate} error={error} onBack={handleBackToWelcome} />;
      case Screen.LOADING:
        return <LoadingScreen />;
      case Screen.RESULT:
        return analysis ? (
          <ResultScreen 
            analysis={analysis} 
            onNewCalculation={() => setCurrentScreen(Screen.INPUT)} 
            onConsultation={() => setCurrentScreen(Screen.CONSULTATION)}
          />
        ) : null;
      case Screen.CONSULTATION:
        return <ConsultationScreen onBack={() => setCurrentScreen(Screen.RESULT)} />;
      default:
        return <WelcomeScreen onStart={handleStart} onAbout={handleAbout} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto px-6 py-8 flex flex-col justify-between animate-fade-in">
      {renderScreen()}
    </div>
  );
};

export default App;
