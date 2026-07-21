import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Jobs from '../pages/Jobs';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, // Asosiy karkas (Navbar shu yerda)
    children: [
      {
        index: true, // Saytga kirgandayoq ('/') shu sahifa ochiladi
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contacts',
        element: <Contact />,
      },
      {
        path: 'jobs',
        element: <Jobs />,
      },
    ],
  },
]);