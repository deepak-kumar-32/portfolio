import { createRoot } from 'react-dom/client'
import Admin from './Admin.jsx'
import App from './App.jsx'
import './style.css'
import './fixes.css'
createRoot(document.getElementById('root')).render(location.pathname === '/admin' ? <Admin /> : <App />)
