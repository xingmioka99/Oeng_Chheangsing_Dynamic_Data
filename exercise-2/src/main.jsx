import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
function Main() {
  return (
    <main>
      <p>
        React (also known as ReactJS) is a free and open-source front-end
        JavaScript library for building user interfaces.
      </p>
    </main>
  );
}

export default Main;

