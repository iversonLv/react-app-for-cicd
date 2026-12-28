import { API_URL, APP_ENV, ANOTHER_CONFIG, SHARE } from "./config"

function App() {

  return (
    <div>
      <h1>React CI/CD Lab from release</h1>
      <p>Env: {APP_ENV}</p>
      <p>Env api url: {API_URL}</p>
      <p>Env Share item: {SHARE}</p>
      <p>window app config another config: {ANOTHER_CONFIG}</p>
    </div>
  )
}

export default App
