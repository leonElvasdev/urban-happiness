import { useState } from 'react';

export default function Contador() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>1. Contador</h3>
      <p>Valor atual: <strong>{contador}</strong></p>
      <button onClick={incrementar}>+</button>
      <button onClick={decrementar} disabled={contador === 0} style={{ marginLeft: '10px' }}>-</button>
    </div>
  );
}