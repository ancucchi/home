/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PrototypingFlowSection } from './components/PrototypingFlowSection';
import { WorkflowSection } from './components/WorkflowSection';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-zinc-100">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <PrototypingFlowSection />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
