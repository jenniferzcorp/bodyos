/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Treino } from './pages/Treinos';
import { Cargas } from './pages/Cargas';
import { Cardio } from './pages/Cardio';
import { Rotina } from './pages/Rotina';
import { Medidas } from './pages/Medidas';
import { ActiveWorkout } from './pages/ActiveWorkout';
import { initializeData } from './data/initialData';
import { WorkoutRoutine, WorkoutSession } from './types';
import { db } from './services/db';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [activeRoutine, setActiveRoutine] = useState<WorkoutRoutine | null>(null);
  const [readOnlySession, setReadOnlySession] = useState<WorkoutSession | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initializeData();
    setIsInitialized(true);
  }, []);

  const handleViewFinishedWorkout = () => {
    const todayDateStr = new Date().toISOString().split('T')[0];
    const sessions = db.getWorkoutSessions().filter(s => s.date.startsWith(todayDateStr) && s.isFinished);
    if (sessions.length > 0) {
      setReadOnlySession(sessions[sessions.length - 1]); // Show the most recent one
    }
  };

  if (!isInitialized) return null;

  return (
    <>
      <ErrorBoundary>
        <AppLayout currentTab={currentTab} onChangeTab={setCurrentTab}>
          {currentTab === 'dashboard' && <Dashboard onStartWorkout={() => setCurrentTab('treino')} onNavigate={setCurrentTab} onViewFinishedWorkout={() => handleViewFinishedWorkout()} />}
          {currentTab === 'treino' && <Treino onStartRoutine={setActiveRoutine} onViewFinishedWorkout={setReadOnlySession} />}
          {currentTab === 'cargas' && <Cargas />}
          {currentTab === 'cardio' && <Cardio />}
          {currentTab === 'medidas' && <Medidas />}
          {currentTab === 'rotina' && <Rotina />}
        </AppLayout>
      </ErrorBoundary>

      {activeRoutine && (
        <ActiveWorkout 
          routine={activeRoutine} 
          onFinish={() => setActiveRoutine(null)} 
          onCancel={() => setActiveRoutine(null)} 
        />
      )}

      {readOnlySession && (
        <ActiveWorkout 
          readOnlySession={readOnlySession} 
          onFinish={() => setReadOnlySession(null)} 
          onCancel={() => setReadOnlySession(null)} 
        />
      )}
    </>
  );
}
