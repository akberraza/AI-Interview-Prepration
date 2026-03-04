import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/protectedRoutes'
import Dashboard from './pages/Dashboard'
import StartInterview from './pages/StartInterview'

const App = () => {
  return (
   <>
      <BrowserRouter>
         <AuthProvider>
            <Routes>

             <Route path='/' element={<Login />} />
             <Route path='/register' element={<Register/>} />
             <Route path='/login' element={<Login />} />
             <Route 
               path='/dashboard'
               element={
               <ProtectedRoute>
                <Dashboard />
               </ProtectedRoute>
               }
               />
               <Route path='/start' 
               element={
                  <ProtectedRoute>
                     <StartInterview />
                  </ProtectedRoute>
               } />

            </Routes>
         </AuthProvider>
      </BrowserRouter>
   </>
  )
}

export default App