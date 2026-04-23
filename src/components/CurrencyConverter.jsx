import { useState, useEffect } from 'react';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        // Using exchangerate-api for free, no-key basic access to latest rates based on USD
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
        if (!response.ok) throw new Error('Failed to fetch rates');
        const data = await response.json();
        setRates(data.rates);
        setLoading(false);
      } catch (err) {
        setError('Error fetching real-time rates.');
        setLoading(false);
      }
    };

    fetchRates();
  }, [fromCurrency]);

  const handleAmountChange = (e) => {
    // Only allow numbers and one decimal point
    const value = e.target.value.replace(/[^0-9.]/g, '');
    if (value.split('.').length > 2) return;
    setAmount(value);
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertedAmount = amount && rates[toCurrency] 
    ? (parseFloat(amount) * rates[toCurrency]).toFixed(2) 
    : '0.00';

  return (
    <div className="calculator-container" style={{ width: '100%' }}>
      <div className="calculator currency-converter">
        <h2 style={{ 
          fontFamily: 'Oswald', 
          color: '#fff', 
          textAlign: 'center', 
          marginBottom: '20px', 
          letterSpacing: '1px' 
        }}>
          REAL-TIME CONVERTER
        </h2>

        {loading && <p style={{ color: '#888', textAlign: 'center' }}>Syncing with global markets...</p>}
        {error && <p style={{ color: '#ef4444', textAlign: 'center' }}>{error}</p>}

        {!loading && !error && (
          <div className="converter-body">
            
            <div className="currency-input-group">
              <label>Amount</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  value={amount} 
                  onChange={handleAmountChange} 
                  placeholder="0.00"
                />
                <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
                  {Object.keys(rates).map(curr => (
                    <option key={curr} value={curr}>{curr}</option>
                  ))}
                </select>
              </div>
            </div>

            <button className="swap-btn" onClick={handleSwap}>
              ⇅
            </button>

            <div className="currency-input-group">
              <label>Converted Amount</label>
              <div className="input-wrapper result-wrapper">
                <div className="converted-display">{convertedAmount}</div>
                <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                  {Object.keys(rates).map(curr => (
                    <option key={curr} value={curr}>{curr}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rate-info">
              1 {fromCurrency} = {rates[toCurrency]?.toFixed(4)} {toCurrency}
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
