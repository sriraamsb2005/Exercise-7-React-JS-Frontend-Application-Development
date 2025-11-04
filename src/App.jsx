import { useState } from 'react'

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [operation, setOperation] = useState('+')
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const validate = () => {
    if (num1 === '' || num2 === '') {
      setError('Please enter both numbers')
      return false
    }
    if (operation === '/' && parseFloat(num2) === 0) {
      setError('Cannot divide by zero')
      return false
    }
    setError('')
    return true
  }

  const calculate = () => {
    if (!validate()) return

    const number1 = parseFloat(num1)
    const number2 = parseFloat(num2)
    let calculatedResult

    switch (operation) {
      case '+':
        calculatedResult = number1 + number2
        break
      case '-':
        calculatedResult = number1 - number2
        break
      case '*':
        calculatedResult = number1 * number2
        break
      case '/':
        calculatedResult = number1 / number2
        break
      default:
        return
    }

    setResult(calculatedResult)
    setHistory([
      ...history,
      `${number1} ${operation} ${number2} = ${calculatedResult}`
    ])
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Simple Calculator</h1>
      
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <div className="mb-3">
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Enter first number"
                  value={num1}
                  onChange={(e) => setNum1(e.target.value)}
                />
                <select
                  className="form-select mb-2"
                  value={operation}
                  onChange={(e) => setOperation(e.target.value)}
                >
                  <option value="+">+</option>
                  <option value="-">-</option>
                  <option value="*">×</option>
                  <option value="/">÷</option>
                </select>
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Enter second number"
                  value={num2}
                  onChange={(e) => setNum2(e.target.value)}
                />
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <button
                className="btn btn-primary w-100 mb-3"
                onClick={calculate}
              >
                Calculate
              </button>

              {result !== null && (
                <div className="alert alert-success">
                  Result: {result}
                </div>
              )}

              <div className="mt-4">
                <h5>History</h5>
                <ul className="list-group">
                  {history.map((item, index) => (
                    <li key={index} className="list-group-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App