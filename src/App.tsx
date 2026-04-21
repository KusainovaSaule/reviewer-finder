import React, { useState, useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import Settings from './components/Settings';
import ReviewerFinder from './components/ReviewerFinder';
import { setLogin, setRepo, setBlacklist } from './store/settingsSlice';
import './styles/App.css';

const App: React.FC = () => {
  const [showSettings, setShowSettings] = useState(false);
  const dispatch = useDispatch();
  
  useLayoutEffect(() => {
    const saved = localStorage.getItem('reviewerSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.login) dispatch(setLogin(parsed.login));
        if (parsed.repo) dispatch(setRepo(parsed.repo));
        if (parsed.blacklist) dispatch(setBlacklist(parsed.blacklist));
      } catch (e) {
        console.error('Ошибка загрузки настроек', e);
      }
    }
  }, [dispatch]);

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