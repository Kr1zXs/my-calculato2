import { useEffect, useState } from "react";

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('+'); 
  const [result, setResult] = useState(null);


  useEffect(()=> {
    document.addEventListener('keydown', (event) => {
      if (event.key === '+') {
        setOperation('+')
      }
      else if (event.key === '-') {
        setOperation('-')
      }
      else if (event.key === '*') {
        setOperation('*')
      }
      else if (event.key === '/') {
        setOperation('/')
      }
    })
  }, [])


  const calculateResult = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);

    switch (operation) {
      case '+': setResult(n1 + n2); break;
      case '-': setResult(n1 - n2); break;
      case '*': setResult(n1 * n2); break;
      case '/': setResult(n2 !== 0 ? n1 / n2 : 'Ошибка (деление на 0)'); break;
      
    }
  };

  return (
    <>
    <div>
      <input 
        type="number"
        value={num1} 
        onChange={(event) => setNum1(event.target.value)}
        placeholder="Первое число"
      />
      
      <span>{operation}</span> 
      <input 
        type="number"
        value={num2} 
        onChange={(event) => setNum2(event.target.value)}
        placeholder="Второе число"
      />
      <button onClick={calculateResult}>
        получить Результат
      </button>
    </div>
    <div>
      {result !== null ? `Результат: ${result}` : 'Введите числа'}
    </div>
    <div>
     
      <button onClick={() => setOperation('+')}>+</button>
      <button onClick={() => setOperation('-')}>-</button>
      <button onClick={() => setOperation('*')}>*</button>
      <button onClick={() => setOperation('/')}>/</button>
    </div>
    </>
  );
}

export default App;
