import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Login from './components/login'
import About from './components/about'
import User from './components/user'
import Layout from './components/layout'
import Profile from './components/profile'
import Setting from './components/setting'
import Home from './components/home';

function App() {
  const router = createBrowserRouter ([
    {
      path: '/',
      element:<Layout/>,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: 'login',
          element: <><Login /></>,
       
        },
        {
          path: 'about',
          element: <><About  /></>
        },
        {
          path: 'user',
          element: <><User /></>,
          children: [ 
            {index: true,
              element: <Profile />
            },
            {
              path: 'profile',
              element: <Profile />
            },
            {
              path: 'setting',
              element: <Setting />
            }
          ]
        }
      ]
    },

    //* is used when no matching route is found
    {path: '*', element: <>404 Not found page</>}
    ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}


export default App
