import React, { useState } from 'react';

function App() {
  const [hours, setHours] = useState('');
  const [result, setResult] = useState(null);
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getGrade = (pct) => {
    if (pct >= 90) return { letter: 'A', color: '#15803d' };
    if (pct >= 80) return { letter: 'A-', color: '#16a34a' };
    if (pct >= 70) return { letter: 'B', color: '#ca8a04' };
    if (pct >= 60) return { letter: 'B-', color: '#ea580c' };
    if (pct >= 50) return { letter: 'C-', color: '#ea580c' };
    if (pct >= 40) return { letter: 'C-', color: '#ea580c' };
    if (pct >= 30) return { letter: 'D', color: '#ea580c' };
    return { letter: 'F', color: '#dc2626' };
  };

  const handlePredict = async () => {
    try {
        // Change from http://localhost:5000/predict to 8000
        const backendUrl = `http://${window.location.hostname}:8000/predict`;
        const response = await fetch(backendUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ hours: parseFloat(hours) }),
        });
        
        const data = await response.json();
        
        if (data.success) {
            setResult(data.prediction);
        } else {
            console.error("Prediction failed");
        }
    } catch (error) {
        console.error("Error connecting to FastAPI:", error);
    }
};

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      fontFamily: "'Segoe UI', sans-serif"
    },
    card: {
      background: '#ffffff',
      padding: '40px',
      borderRadius: '20px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
      width: '320px',
      textAlign: 'center'
    },
    input: {
      width: '80px',
      padding: '12px',
      margin: '20px 0',
      borderRadius: '10px',
      border: '2px solid #1e3c72',
      fontSize: '20px',
      textAlign: 'center',
      outline: 'none',
      color: '#1e3c72',
      fontWeight: 'bold'
    },
    button: {
      backgroundColor: '#f39c12',
      color: 'white',
      padding: '12px 0',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      cursor: 'pointer',
      fontWeight: 'bold',
      width: '100%',
      transition: '0.3s'
    },
    resultBox: {
      marginTop: '25px',
      padding: '15px',
      borderRadius: '12px',
      backgroundColor: '#f8fafc',
      border: '2px dashed #cbd5e1'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ color: '#1e3c72', margin: '0' }}>AI Grader</h2>
        <p style={{ color: '#64748b', fontSize: '14px' }}>Predict student performance</p>
        
        <input 
          type="number" 
          value={hours} 
          onChange={(e) => setHours(e.target.value)}
          style={styles.input}
          placeholder="Hrs"
        />
        
        <button onClick={handlePredict} disabled={loading} style={styles.button}>
          {loading ? 'Processing...' : 'Predict Result'}
        </button>

        {result !== null && (
          <div style={styles.resultBox}>
            <div style={{ fontSize: '14px', color: '#64748b' }}>Predicted Score</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1e3c72' }}>{result}%</div>
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#64748b' }}>Final Grade</div>
            <div style={{ fontSize: '40px', fontWeight: '900', color: grade.color }}>{grade.letter}</div>
          </div>
        )}

        {error && <div style={{ color: '#ef4444', marginTop: '15px', fontSize: '14px' }}>{error}</div>}
      </div>
    </div>
  );
}

export default App;