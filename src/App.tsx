import React, { useState } from 'react';
import Settings from './components/Settings';
import ReviewerFinder from './components/ReviewerFinder';
import './styles/App.css';

const App: React.FC = () => {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="app">
      <div className="app-header">
        <h1>Поиск ревьюера на GitHub</h1>
        <button className="settings-toggle-btn" onClick={() => setShowSettings(!showSettings)}>
          {showSettings ? 'Скрыть настройки' : 'Показать настройки'}
        </button>
      </div>
      
      {showSettings && <Settings />}
      
      <div className="app-content">
        <ReviewerFinder />
      </div>
    </div>
  );
};

export default App;