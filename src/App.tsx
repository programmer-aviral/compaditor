import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { LivingBackground } from './components/LivingBackground';
import { Sidebar, type Page } from './components/Sidebar';
import { CommandCenter } from './components/CommandCenter';
import { AgentOperations } from './components/AgentOperations';
import { AgenticVisualization } from './components/AgenticVisualization';
import { CompetitorIntelligence } from './components/CompetitorIntelligence';
import { MarketIntelligence } from './components/MarketIntelligence';
import { StrategyWarRoom } from './components/StrategyWarRoom';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { AlertCenter } from './components/AlertCenter';
import { InsightChat } from './components/InsightChat';

function PageContent({ page }: { page: Page }) {
  switch (page) {
    case 'command': return <CommandCenter />;
    case 'agents': return <AgentOperations />;
    case 'agentic': return <AgenticVisualization />;
    case 'competitors': return <CompetitorIntelligence />;
    case 'market': return <MarketIntelligence />;
    case 'strategy': return <StrategyWarRoom />;
    case 'executive': return <ExecutiveDashboard />;
    case 'alerts': return <AlertCenter />;
    case 'copilot': return <InsightChat />;
    default: return <CommandCenter />;
  }
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState<Page>('command');

  // Skip loading in dev mode by checking URL param
  const skipLoading = window.location.search.includes('skip');

  if (!loaded && !skipLoading) {
    return <LoadingScreen onComplete={() => setLoaded(true)} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#04040D', color: '#E2E8F0' }}>
      {/* Living background canvas */}
      <LivingBackground />

      {/* Sidebar */}
      <Sidebar current={page} onChange={setPage} />

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 226, minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        <PageContent page={page} />
      </main>
    </div>
  );
}
