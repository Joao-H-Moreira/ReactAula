import React, { useState } from 'react';
import './Contador.css';

function Curtir() {
  const [Curtir, setContador] = useState(0);

  const incrementar = () => {
    setContador(Curtir + 1);
  };



  return (
    <div className="contador">
      <h2>Curtir: {Curtir}</h2>
      <button onClick={incrementar}>+</button>
    </div>
  );
}

export default Curtir;

