import React, { useState } from 'react';

const ListaDinamica = () => {
  const [frutas, setFrutas] = useState(['Maçã', 'Banana', 'Uva']);
  const [adicionando, setAdicionando] = useState(false);
  const [novaFruta, setNovaFruta] = useState('');

  const mostrarInput = () => {
    setAdicionando(true);
  };

  const salvarFruta = () => {
    if (novaFruta.trim() !== '') {
      setFrutas([...frutas, novaFruta.trim()]);
      setNovaFruta('');
      setAdicionando(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      salvarFruta();
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Lista de Frutas</h2>

      <ul style={{ textAlign: 'left' }}>
        {frutas.map((fruta, index) => (
          <li key={index}>{fruta}</li>
        ))}
      </ul>

      {!adicionando ? (
        <button
          onClick={mostrarInput}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#007bff',
            color: 'white',
            marginTop: '10px',
          }}
        >
          Adicionar Fruta
        </button>
      ) : (
        <div style={{ marginTop: '10px' }}>
          <input
            type="text"
            value={novaFruta}
            onChange={(e) => setNovaFruta(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite o nome da fruta"
            style={{ padding: '8px', fontSize: '16px', width: '70%' }}
          />
          <button
            onClick={salvarFruta}
            style={{
              padding: '8px 16px',
              fontSize: '16px',
              marginLeft: '8px',
              border: 'none',
              borderRadius: '8px',
              backgroundColor: 'green',
              color: 'white',
            }}
          >
            Salvar
          </button>
        </div>
      )}
    </div>
  );
};

export default ListaDinamica;
