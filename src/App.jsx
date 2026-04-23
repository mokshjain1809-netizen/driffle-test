import { useState } from 'react';
import Calculator from './components/Calculator';
import Vault from './components/Vault';
import CurrencyConverter from './components/CurrencyConverter';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeView, setActiveView] = useState('calculator'); // 'calculator' or 'currency'

  return (
    <div className="app-container">
      {/* Barely visible watermark across all pages */}
      <div className="watermark">RADHU</div>

      {isUnlocked ? (
        <Vault onLock={() => setIsUnlocked(false)} />
      ) : (
        <div className="home-wrapper">
          <div className="view-toggle">
            <button 
              className={`toggle-btn ${activeView === 'calculator' ? 'active' : ''}`}
              onClick={() => setActiveView('calculator')}
            >
              CALCULATOR
            </button>
            <button 
              className={`toggle-btn ${activeView === 'currency' ? 'active' : ''}`}
              onClick={() => setActiveView('currency')}
            >
              CURRENCY
            </button>
          </div>
          
          <div className="view-content">
            {activeView === 'calculator' ? (
              <Calculator onUnlock={() => setIsUnlocked(true)} />
            ) : (
              <CurrencyConverter />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
