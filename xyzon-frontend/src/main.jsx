import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AppContextProvider from './Appcontext'
import { GoogleOAuthProvider } from '@react-oauth/google'
createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 <AppContextProvider>
  <GoogleOAuthProvider clientId='742882062712-que73db250nq1v254k0q90h1jlfjef1c.apps.googleusercontent.com'>
    <App />
    </GoogleOAuthProvider>
  </AppContextProvider>
  </BrowserRouter>
)
