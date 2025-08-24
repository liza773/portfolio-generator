// src/App.tsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';

import TemplateSelect from './pages/TemplateSelect';
import ProfileForm from './pages/ProfileForm';
import ProfessionalsList from './pages/ProfessionalsList';
import PortfolioPage from './pages/PortfolioPage';

export default function App() {
  return (
    <BrowserRouter>
      <ProfileProvider>
        <Routes>
          <Route path="/" element={<TemplateSelect />} />
          <Route path="/new/:template" element={<ProfileForm />} />
          <Route path="/professionals" element={<ProfessionalsList />} />
          <Route path="/portfolio/:id" element={<PortfolioPage />} />
        </Routes>
      </ProfileProvider>
    </BrowserRouter>
  );
}
