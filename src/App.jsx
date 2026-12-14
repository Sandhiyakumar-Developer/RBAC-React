import Login from './Login'
import Home from './Home'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ProtectedRoute,PublicRoute } from './Protected';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path='/login' element={<Login />}/>
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path='/' element={<Home />}/>
          </Route>
          <Route path="*" element={<Navigate to="/Login" />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
