import { useState } from 'react';

export default function LikeInstagram() {
  const [curtido, setCurtido] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
      <h3>2. Like do Instagram</h3>
      <p>{curtido ? '❤️' : '🤍'} Curtidas: {curtido ? 1 : 0}</p>
      <button onClick={() => setCurtido(!curtido)}>
        {curtido ? 'Descurtir' : 'Curtir'}
      </button>
    </div>
  );
}