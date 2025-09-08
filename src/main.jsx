import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Form from './component/AdmissionForm.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Form/>
  </StrictMode>,
)
