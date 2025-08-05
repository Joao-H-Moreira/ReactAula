import React, { useState } from 'react';

const BotaoToggle = () => {
  const [ligado, setLigado] = useState(true);

  const alternarEstado = () => {
    setLigado(!ligado);
  };

  const estiloBotao = {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    backgroundColor: ligado ? 'green' : 'red',
    transition: 'background-color 0.3s ease',
  };

  return (
    
    <button onClick={alternarEstado} style={estiloBotao}>
      {ligado ? 'ON' : 'OFF'}
    </button>
  );
};

export default BotaoToggle;
