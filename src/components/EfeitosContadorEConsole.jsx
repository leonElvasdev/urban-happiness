import { useState, useEffect } from 'react';

export default function EfeitosContadorEConsole() {
  const [contador, setContador] = useState(0);
  const [nome, setNome] = useState('');

  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  useEffect(() => {
    if (nome) {
      console.log(`O estado 'nome' mudou para: ${nome}`);
    }
  }, [nome]);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>1 & 2. useEffect (Título da Aba e Console)</h3>
      <div>
        <p>Contador (olhe para a aba do navegador): {contador}</p>
        <button onClick={() => setContador(contador + 1)}>Aumentar Aba</button>
      </div>
      <div style={{ marginTop: '15px' }}>
        <label htmlFor="inputConsoleEffect">Nome (olhe o Console F12): </label>
        <input 
          id="inputConsoleEffect"
          type="text" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
        />
      </div>
    </div>
  );
}