import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CalculatorPage from '../components/CalculatorPage';
import CurrencyPage from '../components/CurrencyPage';
import HistoryPage from '../components/HistoryPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CalculatorPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/currency" element={<CurrencyPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
