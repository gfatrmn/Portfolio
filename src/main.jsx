import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import 'animate.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='container mx-auto'>
      <Navbar />
      <App />
      <Footer />
    </div>
    
  </StrictMode>,
)
