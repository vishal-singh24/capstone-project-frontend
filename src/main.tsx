import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'

import App from '@/App'
import { store } from '@/app/store'
import { ErrorBoundary } from '@/components/common'
import '@/styles/globals.css'
import 'react-toastify/dist/ReactToastify.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
      <ToastContainer position="top-right" newestOnTop closeOnClick pauseOnHover />
    </Provider>
  </StrictMode>,
)
