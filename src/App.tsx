import React, { useState, useEffect } from 'react';
import { AccentType, PhonemeData, UserProgress } from './types';
import { storageService } from './services/storageService';
import { Navbar } from './components/Navbar';
import { NavigationSidebar, MobileBottomNav } from './components/NavigationSidebar';
import { Dashboard } from './components/Dashboard';
import { IpaChart } from './components/IpaChart';
import { LessonViewer } from './components/LessonViewer';
import { ListeningDiscriminationGame } from './components/ListeningDiscriminationGame';
import { WordStressVisualizer } from './components/WordStressVisualizer';
import { SpeakingLab } from './components/SpeakingLab';
import { ConnectedSpeechStudio } from './components/ConnectedSpeechStudio';
import { SpacedRepetitionView } from './components/SpacedRepetitionView';
import { PersonalErrorProfileView } from './components/PersonalErrorProfileView';
import { PhonemeDetailModal } from './components/PhonemeDetailModal';
import { DiagnosticTestModal } from './components/DiagnosticTestModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  const [accent, setAccent] = useState<AccentType>(() => storageService.getAccent());
  const [progress, setProgress] = useState<UserProgress>(() => storageService.getProgress());
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Modals state
  const [selectedPhoneme, setSelectedPhoneme] = useState<PhonemeData | null>(null);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Sync state helpers
  const handleRefreshProgress = () => {
    setProgress({ ...storageService.getProgress() });
  };

  const handleToggleAccent = () => {
    const nextAccent: AccentType = accent === 'UK' ? 'US' : 'UK';
    setAccent(nextAccent);
    storageService.setAccent(nextAccent);
  };

  const handleOpenDiagnostic = () => {
    setShowDiagnostic(true);
  };

  const handleDiagnosticFinished = (score: number) => {
    handleRefreshProgress();
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1C1E] flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Top Navigation */}
      <Navbar
        accent={accent}
        progress={progress}
        onToggleAccent={handleToggleAccent}
        onOpenSearch={() => setShowSearch(true)}
        onOpenSettings={() => setShowSettings(true)}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-20 lg:pb-8">
        {/* Desktop Left Sidebar */}
        <NavigationSidebar activeTab={activeTab} onSelectTab={(t) => setActiveTab(t)} />

        {/* Dynamic Center Stage */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard
              progress={progress}
              accent={accent}
              onNavigate={(tab) => setActiveTab(tab)}
              onStartDiagnostic={handleOpenDiagnostic}
            />
          )}

          {activeTab === 'ipa' && (
            <IpaChart
              accent={accent}
              onSelectPhoneme={(p) => setSelectedPhoneme(p)}
            />
          )}

          {activeTab === 'curriculum' && (
            <LessonViewer
              accent={accent}
              onLessonFinished={() => handleRefreshProgress()}
            />
          )}

          {activeTab === 'listening' && (
            <ListeningDiscriminationGame accent={accent} />
          )}

          {activeTab === 'stress' && (
            <WordStressVisualizer accent={accent} />
          )}

          {activeTab === 'speaking' && (
            <SpeakingLab accent={accent} />
          )}

          {activeTab === 'connected' && (
            <ConnectedSpeechStudio accent={accent} />
          )}

          {activeTab === 'srs' && (
            <SpacedRepetitionView accent={accent} />
          )}

          {activeTab === 'errors' && (
            <PersonalErrorProfileView
              onStartTargetedDrill={(sound) => {
                setActiveTab('listening');
              }}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav activeTab={activeTab} onSelectTab={(t) => setActiveTab(t)} />

      {/* Deep-Dive Phoneme Modal */}
      <PhonemeDetailModal
        phoneme={selectedPhoneme}
        accent={accent}
        onClose={() => setSelectedPhoneme(null)}
      />

      {/* Diagnostic Test Modal */}
      {showDiagnostic && (
        <DiagnosticTestModal
          accent={accent}
          onClose={() => setShowDiagnostic(false)}
          onFinish={handleDiagnosticFinished}
        />
      )}

      {/* Global Search Modal (⌘K) */}
      <GlobalSearchModal
        isOpen={showSearch}
        onClose={() => setShowSearch(false)}
        accent={accent}
        onSelectPhoneme={(p) => {
          setSelectedPhoneme(p);
        }}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        accent={accent}
        onAccentChange={(newAcc) => setAccent(newAcc)}
        onProgressUpdated={handleRefreshProgress}
      />
    </div>
  );
}
