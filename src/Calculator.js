import React, { useState, useEffect } from 'react';

const Calculator = () => {
  const [input, setInput] = useState('');

  const handleClick = (value) => setInput((prev) => prev + value);
  const handleClear = () => setInput('');
  const handleBackspace = () => setInput((prev) => prev.slice(0, -1));
  const handleCalculate = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput('Erro');
    }
  };

  // Suporte ao teclado físico
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (/[\d+\-*/.]/.test(key)) {
        setInput((prev) => prev + key);
      } else if (key === 'Backspace') {
        event.preventDefault(); // evita ir para trás na página
        handleBackspace();
      } else if (key === 'Enter') {
        event.preventDefault(); // evita submissão de forms
        handleCalculate();
      } else if (key === 'Escape') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input]); // adicionando input no array de dependência garante que sempre use o valor correto

  return (
    <div className="calculator">
      <input type="text" value={input} readOnly />
      <div className="buttons">
        <button onClick={handleClear}>C</button>
        <button onClick={handleBackspace}>⌫</button>
        <button onClick={() => handleClick('/')}>/</button>
        <button onClick={() => handleClick('*')}>*</button>

        {[7, 8, 9].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick('-')}>-</button>

        {[4, 5, 6].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick('+')}>+</button>

        {[1, 2, 3].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick('0')}>0</button>
        <button onClick={() => handleClick('.')}>.</button>
        <button className="equal" onClick={handleCalculate}>
          =
        </button>
      </div>
    </div>
  );
};

export default Calculator;
