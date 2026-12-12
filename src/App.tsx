import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DependencyProvider } from './app/DependencyContext';
import { createDependencies } from './app/dependencies';
import { LandingPage } from './presentation/pages/LandingPage';
import { InvitationPage } from './presentation/pages/InvitationPage';
import './presentation/styles/tokens.css';
import './presentation/styles/global.css';

const dependencies = createDependencies();

export function App(): JSX.Element {
  return (
    <BrowserRouter>
      <DependencyProvider dependencies={dependencies}>
        <Routes>
          <Route path="wedding-asrin-lala/" element={<LandingPage />} />
          <Route path="wedding-asrin-lala/invitation" element={<InvitationPage />} />
        </Routes>
      </DependencyProvider>
    </BrowserRouter>
  );
}
