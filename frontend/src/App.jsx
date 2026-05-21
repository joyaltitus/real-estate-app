import { useState } from 'react'
import axios from 'axios'

// Main app component — shows homepage and health check button
function App() {
  const [healthResponse, setHealthResponse] = useState(null)

  // Calls backend /health route and stores the response text
  const checkHealth = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/health`)
      setHealthResponse(JSON.stringify(res.data))
    } catch (err) {
      setHealthResponse('Error: ' + err.message)
    }
  }

  return (
    <div>
      <h1>Real Estate Marketplace</h1>
      <p>Coming soon — Part 1 setup complete</p>
      <button onClick={checkHealth}>Check Backend Health</button>
      {healthResponse && <p>{healthResponse}</p>}
    </div>
  )
}

export default App
