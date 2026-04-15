import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setLogin, setRepo, setBlacklist, loadFromStorage } from '../store/settingsSlice';
import '../styles/Settings.css';

const Settings: React.FC = () => {
  const dispatch = useDispatch();
  const { login, repo, blacklist } = useSelector((state: RootState) => state.settings);
  
  const [localLogin, setLocalLogin] = useState(login);
  const [localRepo, setLocalRepo] = useState(repo);
  const [localBlacklist, setLocalBlacklist] = useState(blacklist.join(', '));

  useEffect(() => {
    dispatch(loadFromStorage());
  }, [dispatch]);

  useEffect(() => {
    setLocalLogin(login);
    setLocalRepo(repo);
    setLocalBlacklist(blacklist.join(', '));
  }, [login, repo, blacklist]);

  const saveSettings = () => {
    if (localRepo && !localRepo.match(/^[\w.-]+\/[\w.-]+$/)) {
      alert('Неверный формат репозитория. Используйте формат: owner/repo');
      return;
    }
    
    dispatch(setLogin(localLogin));
    dispatch(setRepo(localRepo));
    
    const blacklistArray = localBlacklist
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
    dispatch(setBlacklist(blacklistArray));
    
    alert('Настройки сохранены');
  };

  return (
    <div className="settings">
      <h3>Настройки</h3>
      
      <div className="settings-field">
        <label>Логин текущего пользователя:</label>
        <input
          type="text"
          value={localLogin}
          onChange={(e) => setLocalLogin(e.target.value)}
          placeholder="например: huggingface"
        />
      </div>
      
      <div className="settings-field">
        <label>Репозиторий (owner/repo):</label>
        <input
          type="text"
          value={localRepo}
          onChange={(e) => setLocalRepo(e.target.value)}
          placeholder="например: huggingface/transformers"
        />
      </div>
      
      <div className="settings-field">
        <label>Черный список (логины через запятую):</label>
        <input
          type="text"
          value={localBlacklist}
          onChange={(e) => setLocalBlacklist(e.target.value)}
          placeholder="login1, login2, login3"
        />
      </div>
      
      <button className="settings-save-btn" onClick={saveSettings}>
        Сохранить
      </button>
    </div>
  );
};

export default Settings;