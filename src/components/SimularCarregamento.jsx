import { useState, useEffect } from 'react';

export default function SimularCarregamento() {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>3. Simular Carregamento</h3>
      {carregando ? <p>⏳ Carregando...</p> : <p>🎉 Bem-vindo!</p>}
    </div>
  );
}