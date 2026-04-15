import React, { useState, useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { fetchContributors, clearContributors } from '../store/contributorsSlice';
import '../styles/ReviewerFinder.css';

const ReviewerFinder: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { login, repo, blacklist } = useSelector((state: RootState) => state.settings);
  const { items: contributors, status, error: apiError } = useSelector((state: RootState) => state.contributors);
  
  const [isSearching, setIsSearching] = useState(false);
  const [currentCandidate, setCurrentCandidate] = useState<string>('');
  const [selectedReviewer, setSelectedReviewer] = useState<string>('');
  const [lastRepo, setLastRepo] = useState('');

  useEffect(() => {
    const currentRepo = repo;
    if (currentRepo !== lastRepo) {
      dispatch(clearContributors());
      setSelectedReviewer('');
      setCurrentCandidate('');
      setLastRepo(currentRepo);
    }
  }, [repo, lastRepo, dispatch]);

  const getAvailableContributors = useCallback(() => {
    if (status !== 'succeeded') return [];
    
    return contributors.filter(c => {
      if (login && c.login === login) return false;
      if (blacklist.includes(c.login)) return false;
      return true;
    });
  }, [contributors, login, blacklist, status]);

  const findReviewer = useCallback(async () => {
    setSelectedReviewer('');
    setCurrentCandidate('');
    
    if (!repo) {
      alert('Сначала укажите репозиторий в настройках');
      return;
    }
    
    if (contributors.length === 0 && status !== 'loading' && status !== 'succeeded') {
      await dispatch(fetchContributors(repo));
      return;
    }
    
    const available = getAvailableContributors();
    
    if (available.length === 0) {
      alert('Нет доступных кандидатов после фильтрации');
      return;
    }
    
    setIsSearching(true);
    
    let index = 0;
    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      let speed: number;
      if (progress < 0.7) {
        speed = 50;
      } else if (progress < 0.9) {
        speed = 150;
      } else {
        speed = 300;
      }
      
      setCurrentCandidate(available[index % available.length].login);
      index++;
      
      if (progress < 1) {
        setTimeout(animate, speed);
      } else {
        const randomIndex = Math.floor(Math.random() * available.length);
        setSelectedReviewer(available[randomIndex].login);
        setCurrentCandidate('');
        setIsSearching(false);
      }
    };
    
    animate();
  }, [repo, contributors, status, dispatch, getAvailableContributors]);

  useEffect(() => {
    if (status === 'succeeded' && contributors.length > 0 && !isSearching && !selectedReviewer && !currentCandidate) {
      const available = getAvailableContributors();
      if (available.length > 0) {
        setIsSearching(true);
        
        let index = 0;
        const duration = 2000;
        const startTime = Date.now();
        
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          let speed: number;
          if (progress < 0.7) {
            speed = 50;
          } else if (progress < 0.9) {
            speed = 150;
          } else {
            speed = 300;
          }
          
          setCurrentCandidate(available[index % available.length].login);
          index++;
          
          if (progress < 1) {
            setTimeout(animate, speed);
          } else {
            const randomIndex = Math.floor(Math.random() * available.length);
            setSelectedReviewer(available[randomIndex].login);
            setCurrentCandidate('');
            setIsSearching(false);
          }
        };
        
        animate();
      } else if (available.length === 0) {
        alert('Нет доступных кандидатов после фильтрации');
      }
    }
  }, [status, contributors, getAvailableContributors, isSearching, selectedReviewer, currentCandidate]);

  const isLoading = status === 'loading';
  const currentLogin = login || 'не указан';
  const error = apiError;

  return (
    <div className="reviewer-finder">
      <button 
        className="find-reviewer-btn"
        onClick={findReviewer} 
        disabled={isLoading || isSearching}
      >
        {isLoading ? 'Загрузка...' : isSearching ? 'Поиск...' : 'Найти ревьюера'}
      </button>
      
      {error && <p className="error-message">{error}</p>}
      
      <div className="result-block">
        <p className="current-user">
          <strong>Текущий пользователь:</strong> {currentLogin}
        </p>
        
        {isSearching && (
          <div className="animation-section">
            <p className="animation-label"><strong>Перебор кандидатов:</strong></p>
            <h2 className="candidate-name">{currentCandidate}</h2>
          </div>
        )}
        
        {selectedReviewer && !isSearching && (
          <div className="result-section">
            <p className="result-label"><strong>Выбранный ревьюер:</strong></p>
            <h2 className="reviewer-name">{selectedReviewer}</h2>
          </div>
        )}
        
        {!isSearching && !selectedReviewer && status === 'succeeded' && contributors.length > 0 && (
          <p className="hint">Нажмите "Найти ревьюера"</p>
        )}
      </div>
    </div>
  );
};

export default ReviewerFinder;