/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { createBrowserRouter, RouterProvider, ScrollRestoration, Navigate } from 'react-router-dom';
import { DramaProvider } from './context/DramaContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Series from './pages/Series';
import MyList from './pages/MyList';
import Insights from './pages/Insights';
import AddDrama from './pages/AddDrama';
import DramaDetail from './pages/DramaDetail';

const router = createBrowserRouter([
  {
    element: (
      <>
        <ScrollRestoration />
        <Layout />
      </>
    ),
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/series',
        element: <Series />,
      },
      {
        path: '/drama/:id',
        element: <DramaDetail />,
      },
      {
        path: '/list',
        element: <MyList />,
      },
      {
        path: '/insights',
        element: <Insights />,
      },
      {
        path: '/add',
        element: <AddDrama />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

const App: React.FC = () => {
  return (
    <DramaProvider>
      <RouterProvider router={router} />
    </DramaProvider>
  );
};

export default App;
