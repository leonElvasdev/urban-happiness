import { useState } from 'react';

export default function MostrarOcultar() {
  const [visivel, setVisivel] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>3. Mostrar/Ocultar Texto</h3>
      <button onClick={() => setVisivel(!visivel)}>
        {visivel ? 'Ocultar mensagem' : 'Mostrar mensagem'}
      </button>
      {visivel && <p style={{ marginTop: '10px' }}>✨ Esta é a mensagem secreta! ✨</p>}
    </div>
  );
}