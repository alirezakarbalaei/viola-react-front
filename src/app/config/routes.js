
import React from 'react';
import Login from 'app/pages/auth-pages/login';
import Signup from "app/pages/auth-pages/signup";
import MiscDashboard from 'app/pages/dashboards/misc/MiscDashboard';
import forgotPassword from "app/pages/auth-pages/forgot-password";


const routes = [
    {
      path: '/user-login',
      component: Login,
      isPrivate: false,
    },
    {
        path: '/user-signup',
        component: Signup,
        isPrivate: false,
      },
    {
      path: '/dashboards/misc',
      component: MiscDashboard,
      isPrivate: false,
    },
  ];
   
   
  export default routes;