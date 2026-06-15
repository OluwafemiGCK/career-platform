import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProfilePage from './pages/ProfilePage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import CareerDetailPage from './pages/CareerDetailPage.jsx';
import { COLORS } from './theme.js';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ background: COLORS.bg, minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<ProfilePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/career/:id" element={<CareerDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
