import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CareerProvider, useCareer } from './context/CareerContext';
import { AgentPage } from './pages/AgentPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { HomeDashboardPage } from './pages/HomeDashboardPage';
import { IdentityPage } from './pages/IdentityPage';
import { InternshipsPage } from './pages/InternshipsPage';
import { LearnPage } from './pages/LearnPage';
import { OnboardingWizardPage } from './pages/OnboardingWizardPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { WelcomeAuthPage } from './pages/WelcomeAuthPage';

const AppGate: React.FC = () => {
  const { state } = useCareer();

  if (!state.authenticated) {
    return <WelcomeAuthPage />;
  }

  if (!state.profile.onboardingCompleted) {
    return <OnboardingWizardPage />;
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeDashboardPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/jobs" element={<InternshipsPage />} />
        <Route path="/identity" element={<IdentityPage />} />
        <Route path="/agent" element={<AgentPage />} />
        <Route path="/profile" element={<ProfileSettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <CareerProvider>
        <AppGate />
      </CareerProvider>
    </BrowserRouter>
  );
}

export default App;
