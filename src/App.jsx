import { useState, createContext } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Index from './Pages/Index';
import Error from './Pages/Error';
import LoginComponent from './components/LoginComponent';
import About from './Pages/About';

export const AuthContext = createContext(null);

const KEY = "app_user_name";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Index />
  },
  {
    path: '/about',
    element: <About />
  },
  {
    path: '*',
    element: <Error />
  },
]);

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, handleLogout }}>
      <Toaster position="top-right" />
      {user ? (
        <RouterProvider router={router} />
      ) : (
        <LoginComponent onLogin={(name) => setUser(name)} />
      )}
    </AuthContext.Provider>
  )
}

export default App