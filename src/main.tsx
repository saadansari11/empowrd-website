import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import noOrphans from './noOrphans'

const root = document.getElementById('root')!
noOrphans(root)
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
