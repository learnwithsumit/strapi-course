import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './router'
import { StrapiProvider } from './context/StrapiContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StrapiProvider>
      <RouterProvider router={router} />
    </StrapiProvider>
  </React.StrictMode>,
)

