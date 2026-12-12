import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Login } from '../components/login/Login';
import { Register } from '../components/register/Register';
import { HomeSite } from '../components/home/HomeSite';
import { AppLayout } from '../components/layout/AppLayout';
import { UsersAdmin } from '../components/usersAdmin/UsersAdmin';
import { AdminRoute } from './AdminRoute';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomeSite />} />

          <Route element={<AdminRoute />}>
            <Route path="/admin/users" element={<UsersAdmin />} />
          </Route>
        </Route>
      </Route>

      <Route path="/users" element={<Navigate to="/admin/users" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);
