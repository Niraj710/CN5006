import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Welcome from './MyApp.jsx'
import Product from './product.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Welcome name="Niraj" />
    <Product productName="Laptop" price={1000} />
  </StrictMode>
)
