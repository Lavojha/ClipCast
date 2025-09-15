import React from 'react'
import { createBrowserRouter, Route ,RouterProvider } from 'react-router-dom';
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';
import './App.css'
import Navbar from './components/Navbar';

const router = createBrowserRouter([
  {
    path: '/',
    element: 
    <div>
    <Navbar />
    <Home />
    </div>,
    errorElement: <div>404 Not Found</div>
  },
  {
    path: '/pastes',
    element: 
    <div>
    <Navbar />
    <Paste />
    </div>,
  },
  {
    path: '/pastes/:id',
    element: 
    <div>
    <Navbar />
    <ViewPaste />
    </div>,
  },
]);

function App() {


  return (
    <div>
      {/* <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <br /> */}
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
