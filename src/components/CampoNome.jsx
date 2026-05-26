import { useState } from 'react';

export default function CampoNome() {
  const [nome, setNome] = useState('');

  return (
    <div Appcss={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>5. Campo de Nome</h3>
      <label htmlFor="nomeInput">Digite seu nome: </label>
      <input 
        id="nomeInput"
        type="text" 
        value={nome} 
        onChange={(e) => setNome(e.target.value)} 
        placeholder="Ex: Júlio"
      />
      {nome && <p>Seja bem-vindo, <strong>{nome}</strong>!</p>}
    </div>
  );
}