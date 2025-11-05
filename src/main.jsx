import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Root from './Layout/Root.jsx';

import Home from './Component/Home/Home.jsx';
import login from './Pages/login.jsx';
import SignUp from './Pages/SignUp.jsx';
import AuthProvider from './Component/Context/AuthProvider.jsx';
import PrivateRoute from './Component/PrivateRoute/PrivateRoutes.jsx';
import Allproducs from './Component/Allproducts/Allproducs.jsx';
import MyProducts from './Component/MyProducts/MyProducts.jsx';
import MyBids from './Component/MyBids/MyBids.jsx';
import CreateProduct from './Component/CreateProduct/CreateProduct.jsx';
import ProductDetails from './Component/ProductDetails/ProductDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {
        index:true,
        Component: Home
      },
      {
        path:"/login",
        Component:login
      },
      {
        path:"/register",
        Component:SignUp
      },
      {
        path:"allproducts",
        Component: Allproducs
      },
      {
        path:"myproducts",
        element:<PrivateRoute>
          <MyProducts></MyProducts>
        </PrivateRoute>
      },
      {
        path:"mybids",
        element:<PrivateRoute>
        <MyBids></MyBids>
        </PrivateRoute>
      },
      {
        path:"createproduct",
        element:<PrivateRoute>
          <CreateProduct></CreateProduct>
        </PrivateRoute>
      },
      {
        path:"productdetails/:id",
        loader:({params})=> fetch(`http://localhost:5000/products/${params.id}`),
        element:<PrivateRoute>
          <ProductDetails></ProductDetails>
        </PrivateRoute>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
     <RouterProvider router={router}></RouterProvider>
   </AuthProvider>

  </StrictMode>,
)
