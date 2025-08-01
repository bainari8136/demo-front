import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router'
import  {RouterProvider} from 'react-router'
import Register from './Register.jsx'
import Login from './Login.jsx'
import Applicant from './Applicant.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element: <App />,
    errorElement: <div>Page not found</div>,
  },
  {
    path:'/register',
    element:<Register/>
  },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/applicant',
    element:<Applicant/>  
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    </RouterProvider>
  </StrictMode>,
);
