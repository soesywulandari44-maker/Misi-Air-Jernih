/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Beranda } from './components/Beranda';
import { KenaliLapisanFilter } from './components/KenaliLapisanFilter';
import { KuisAirJernih } from './components/KuisAirJernih';
import { MisteriAirKeruh } from './components/MisteriAirKeruh';
import { RancangFiltermu } from './components/RancangFiltermu';
import { TopNav } from './components/TopNav';
import type { SectionId, ViewId } from './types';

const STORAGE_KEY = 'misi_air_jernih_completed';

const INITIAL_COMPLETION: Record<SectionId, boolean> = {
  misteri: false,
  lapisan: false,
  rancang: false,
  kuis: false,
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('beranda');
  const [completedSections, setCompletedSections] = useState<Record<SectionId, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_COMPLETION;
      const parsed = JSON.parse(saved) as Partial<Record<SectionId, boolean>>;
      return { ...INITIAL_COMPLETION, ...parsed };
    } catch {
      return INITIAL_COMPLETION;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSections));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }, [completedSections]);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkCompleted = (sectionId: SectionId) => {
    setCompletedSections((prev) => ({
      ...prev,
      [sectionId]: true,
    }));
  };

  const handleResetProgress = () => {
    setCompletedSections(INITIAL_COMPLETION);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#0F2942] flex flex-col">
      <TopNav
        activeView={activeView}
        completedSections={completedSections}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {activeView === 'beranda' && (
          <Beranda
            completedSections={completedSections}
            onSelectSection={(sec) => handleNavigate(sec)}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeView === 'misteri' && (
          <MisteriAirKeruh
            isCompleted={completedSections.misteri}
            onComplete={() => handleMarkCompleted('misteri')}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'lapisan' && (
          <KenaliLapisanFilter
            isCompleted={completedSections.lapisan}
            onComplete={() => handleMarkCompleted('lapisan')}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'rancang' && (
          <RancangFiltermu
            isCompleted={completedSections.rancang}
            onComplete={() => handleMarkCompleted('rancang')}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'kuis' && (
          <KuisAirJernih
            isCompleted={completedSections.kuis}
            onComplete={() => handleMarkCompleted('kuis')}
            onNavigate={handleNavigate}
          />
        )}
      </div>
    </div>
  );
}
