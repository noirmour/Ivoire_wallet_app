import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { AppKitProvider } from '@reown/appkit'
import { appKit } from './appkit'

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode>
    <AppKitProvider appKit={appKit}>
      <App />
    </AppKitProvider>
  </React.StrictMode>
)
