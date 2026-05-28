import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import App1 from './App1.jsx'
import Form from './Form.jsx'

createRoot(document.getElementById('root')).render(
  
    <>
    <App />,
    <App1/>,
    <Form/>
    </>
  
)
