import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Estudiantes from './components/Estudiantes'

 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Perfil</h1>
    <Estudiantes/>
  </StrictMode>,
)
 