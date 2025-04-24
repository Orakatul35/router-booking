import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import Books from '../Pages/Books/Books';
import LawyerProfile from '../Pages/LawyerProfile/LawyerProfile';
import Blogs from '../Pages/Blog/Blog';
import Contact from '../Pages/Contact/Contact';

export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      errorElement:<ErrorPage></ErrorPage>,
      children : [
        {
          index: true,
          path:"/",
          Component:Home
        },
        {
           path:'/myBooking',
           Component: Books
        },
        {
          path:'/lawyerProfile/:id',
          Component: LawyerProfile
       },
       {
        path:'/Blogs',
        Component: Blogs
     },
     {
      path:'/Contact',
      Component:Contact
     }
      ]
    },
  ]);
