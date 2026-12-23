import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { useCalculatorService } from './context/CalculatorServiceContext';
import './styles.css';
import './App.css';

export default function App() {
  const calc = useCalculatorService();
  const [title, setTitle] = useState('my-minimal-app');

  return (
      <>
      <h1>Hello, {title}</h1>
      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Calculator</NavLink>
        <NavLink to="/history" className={({ isActive }) => isActive ? 'active' : ''}>History ({calc.totalCount})</NavLink>
        <NavLink to="/currency" className={({ isActive }) => isActive ? 'active' : ''}>Currency</NavLink>
      </nav>
      <AppRoutes />
      </>
  );
}
