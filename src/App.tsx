import { useEffect, useState } from 'react';
import './App.css';

interface Advice {
  slip: {
    id: number;
    advice: string;
  };
}

const fetchAdvice = async () => {
  try {    
    const response = await fetch("https://api.adviceslip.com/advice");
    const data: Advice = await response.json();
    return data.slip;
  }
   catch (error) {
    console.log(error);
    return null;
  }
};

function App() {
  const [advice, setAdvice] = useState<Advice>({
    slip: {
      id: 0,
      advice: "",
    },
  });
  const [isLoading, setIsLoading] = useState(false);

  const loadAdvice = async () => {
    setIsLoading(true);
    const data = await fetchAdvice();
    if (data) {
      setAdvice({
        slip: {
          id: data.id,
          advice: data.advice,
        },
      });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadAdvice();
  }, []);

  return (
    <>
      {/* Energy field background */}
      <div className="energy-field"></div>
      
      {/* Advanced quantum particle system */}
      <div className="particles">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${20 + Math.random() * 15}s`
            }}
          />
        ))}
      </div>

      <main className={isLoading ? 'loading' : ''}>
        <div className="quote-container">
          <div className="quote-id">
            {advice.slip.id}
          </div>
          
          <h1 className="quote-text">
            {advice.slip.advice || "Initializing quantum wisdom..."}
          </h1>
          
          <button
            className="generate-btn"
            onClick={loadAdvice}
            disabled={isLoading}
          >
            {isLoading ? "Quantum Processing..." : "Generate Quantum Wisdom"}
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
