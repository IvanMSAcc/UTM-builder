import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Guide from './pages/Guide';
import Generator from './pages/Generator';
import Database from './pages/Database';
import History from './pages/History';
import { UTMEntry, DatabaseConfig, DEFAULT_DB } from './types';

function App() {
  const [history, setHistory] = useState<UTMEntry[]>([]);
  const [database, setDatabase] = useState<DatabaseConfig>(DEFAULT_DB);

  // Load initial state
  useEffect(() => {
    try {
        const savedHistory = localStorage.getItem('utm_history');
        if (savedHistory) setHistory(JSON.parse(savedHistory));
        
        const savedDB = localStorage.getItem('utm_database');
        if (savedDB) setDatabase(JSON.parse(savedDB));
    } catch (error) {
        console.error("Error loading local storage", error);
    }
  }, []);

  // Save changes
  useEffect(() => {
    localStorage.setItem('utm_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('utm_database', JSON.stringify(database));
  }, [database]);

  const addToHistory = (entry: UTMEntry) => {
    // Add to top of list silently (Auto-save)
    setHistory(prev => [entry, ...prev]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-12">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Guide />} />
            <Route path="/generator" element={<Generator db={database} onSave={addToHistory} />} />
            <Route path="/database" element={<Database db={database} setDb={setDatabase} />} />
            <Route path="/history" element={<History data={history} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;