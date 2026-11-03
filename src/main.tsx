import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import Admin from './Admin'
import './styles.css'

const Page = window.location.pathname.replace(/\/$/, '') === '/admin' ? Admin : App

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><Page /></React.StrictMode>,
)
