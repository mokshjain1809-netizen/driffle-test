import { useState, useEffect } from 'react';

export default function Calculator({ onUnlock }) {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState('');
  const [secretPin, setSecretPin] = useState(() => localStorage.getItem('secretPin') || '1234');
  const [isResetMode, setIsResetMode] = useState(false);

  useEffect(() => {
    let timeoutId;

    if (isResetMode) {
      if (history.endsWith('==')) {
        // User typed new password and double tapped '='
        const newPin = history.slice(0, -2);
        if (newPin.length > 0) {
          localStorage.setItem('secretPin', newPin);
          setSecretPin(newPin);
          setIsResetMode(false);
          setDisplay('PIN SAVED');
          setHistory('');
          setEquation('');
        }
      }
    } else {
      if (history.endsWith(secretPin + '===')) {
        // Trigger Reset Mode
        setIsResetMode(true);
        setDisplay('RESET PIN');
        setHistory('');
        setEquation('');
      } else if (history.endsWith(secretPin + '==')) {
        // Do nothing, waiting to see if a 3rd '=' is pressed
      } else if (history.endsWith(secretPin + '=')) {
        // Standard unlock, wait 400ms to ensure they aren't typing '==='
        timeoutId = setTimeout(() => {
          onUnlock();
          setHistory('');
          setDisplay('0');
          setEquation('');
        }, 400);
      }
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [history, secretPin, isResetMode, onUnlock]);

  const handleNumber = (num) => {
    const isTextStatus = ['0', 'RESET PIN', 'PIN SAVED', 'Error'].includes(display);
    setDisplay(isTextStatus ? num : display + num);
    setHistory(prev => prev + num);
  };

  const handleOperator = (op) => {
    const isTextStatus = ['0', 'RESET PIN', 'PIN SAVED', 'Error'].includes(display);
    if (['RESET PIN', 'PIN SAVED', 'Error'].includes(display)) return;

    if (display === '0' && equation !== '') {
      if (equation.endsWith(' ')) {
        setEquation(equation.slice(0, -3) + ' ' + op + ' ');
        setHistory(prev => prev.slice(0, -1) + op);
        return;
      }
    }
    
    setEquation(prev => prev + display + ' ' + op + ' ');
    setDisplay('0');
    setHistory(prev => prev + op);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setHistory(prev => prev + 'AC'); // AC for All Clear in history
  };

  const handleDelete = () => {
    const isTextStatus = ['0', 'RESET PIN', 'PIN SAVED', 'Error'].includes(display);
    if (!isTextStatus) {
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
      setHistory(prev => prev.slice(0, -1));
    }
  };

  const handleEqual = () => {
    setHistory(prev => prev + '=');
    
    try {
      if (equation) {
        // Safe evaluation since we only allow numbers and operators from the UI
        const result = eval(equation + display);
        // Format to avoid long decimals
        const formattedResult = Number.isInteger(result) ? result.toString() : result.toFixed(4).replace(/\.?0+$/, '');
        setDisplay(formattedResult);
        setEquation('');
      }
    } catch (e) {
      setDisplay('Error');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') e.preventDefault();
      
      if (/^[0-9.]$/.test(e.key)) {
        handleNumber(e.key);
      } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperator(e.key);
      } else if (e.key === 'Enter' || e.key === '=') {
        handleEqual();
      } else if (e.key === 'Backspace') {
        handleDelete();
      } else if (e.key === 'Escape') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }); // Run on every render to avoid stale closures with the handlers

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="calc-display">
          <div className="equation">{equation}</div>
          <div className="current">{display}</div>
        </div>
        
        <div className="calc-keypad">
          <button className="calc-btn utility" onClick={handleClear}>AC</button>
          <button className="calc-btn utility" onClick={handleDelete}>⌫</button>
          <button className="calc-btn utility" onClick={() => handleOperator('/')}>&divide;</button>
          <button className="calc-btn utility" onClick={() => handleOperator('*')}>&times;</button>
          
          <button className="calc-btn marvel-spidey" onClick={() => handleNumber('7')}>7</button>
          <button className="calc-btn marvel-strange" onClick={() => handleNumber('8')}>8</button>
          <button className="calc-btn marvel-marvel" onClick={() => handleNumber('9')}>9</button>
          <button className="calc-btn operator" onClick={() => handleOperator('-')}>&minus;</button>
          
          <button className="calc-btn marvel-thor" onClick={() => handleNumber('4')}>4</button>
          <button className="calc-btn marvel-panther" onClick={() => handleNumber('5')}>5</button>
          <button className="calc-btn marvel-widow" onClick={() => handleNumber('6')}>6</button>
          <button className="calc-btn operator" onClick={() => handleOperator('+')}>+</button>
          
          <button className="calc-btn marvel-ironman" onClick={() => handleNumber('1')}>1</button>
          <button className="calc-btn marvel-cap" onClick={() => handleNumber('2')}>2</button>
          <button className="calc-btn marvel-hulk" onClick={() => handleNumber('3')}>3</button>
          <button className="calc-btn operator row-span-2" onClick={handleEqual}>=</button>
          
          <button className="calc-btn col-span-2 marvel-thanos" onClick={() => handleNumber('0')}>0</button>
          <button className="calc-btn utility" onClick={() => handleNumber('.')}>.</button>
        </div>
      </div>
    </div>
  );
}
