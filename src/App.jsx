import { useState, createContext } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Index from './Pages/Index';
import Error from './Pages/Error';
import LoginComponent from './components/LoginComponent';
import About from './Pages/About';
import { ExpenseProvider } from './context/ExpenseContext';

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
  const [user, setUser] = useState(() => localStorage.getItem(KEY) || null);

  const handleLogout = () => {
    localStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, handleLogout }}>
      <ExpenseProvider>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#363636",
              color: "#FFF",
              borderRadius: "8px",
            },
            success: {
              iconTheme: {
                primary: "#10B981",
                secondary: "#FFF"
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#FFF"
              },
            },
          }}
        />
        {user ? (
          <RouterProvider router={router} />
        ) : (
          <LoginComponent onLogin={(name) => setUser(name)} />
        )}
      </ExpenseProvider>
    </AuthContext.Provider>
  )
}

export default App