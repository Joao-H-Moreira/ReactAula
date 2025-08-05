import React, { useState } from 'react';

const InputControlado = () => {
  const [texto, setTexto] = useState('');

  const handleChange = (event) => {
    setTexto(event.target.value);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Digite algo:</h2>
      <input
        type="text"
        value={texto}
        onChange={handleChange}
        placeholder="Digite aqui..."
        style={{ padding: '8px', width: '100%', fontSize: '16px' }}
      />
      <p style={{ marginTop: '20px', fontSize: '18px' }}>
        Você digitou: <strong>{texto}</strong>
      </p>
    </div>
  );
};

export default InputControlado;
