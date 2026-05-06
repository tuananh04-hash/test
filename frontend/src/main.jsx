import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Đảm bảo không có dấu { } quanh chữ App
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)