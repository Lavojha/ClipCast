import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store.js'
import { Toaster } from 'react-hot-toast';
import './index.css'
import App from './App.jsx'
import ThemeProvider from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
  <Provider store={store}>
    <App />
    <Toaster />
  </Provider>
</ThemeProvider>
</React.StrictMode>
)
