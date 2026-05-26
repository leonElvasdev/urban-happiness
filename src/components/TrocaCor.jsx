import { useState } from 'react';

export default function TrocaCor() {
  const [corFundo, setCorFundo] = useState('#ffffff');
  const [corTexto, setCorTexto] = useState('#333333');

  return (
    <div className="card" style={{ backgroundColor: corFundo }}>
      <h3 style={{ color: corTexto }}>4. Troca de Cor</h3>
      <button onClick={() => setCorFundo(corFundo === '#ffffff' ? '#e0e0e0' : '#ffffff')}>
        Mudar Fundo
      </button>
      <button onClick={() => setCorTexto(corTexto === '#333333' ? '#ff4757' : '#333333')} style={{ marginLeft: '10px' }}>
        Mudar Cor do Texto
      </button>
    </div>
  );
}