import React, { useState } from 'react';

export type Page = 'command' | 'agents' | 'competitors' | 'market' | 'strategy' | 'executive' | 'alerts' | 'copilot' | 'agentic';

const NAV = [
  { id: 'command' as Page, label: 'Command Center', icon: '⌂', badge: null, color: '#00D9FF' },
  { id: 'agents' as Page, label: 'Agent Operations', icon: '◈', badge: '5', color: '#10B981' },
  { id: 'competitors' as Page, label: 'Competitor Intel', icon: '⚔', badge: null, color: '#EF4444' },
  { id: 'market' as Page, label: 'Market Radar', icon: '◎', badge: null, color: '#F59E0B' },
  { id: 'agentic' as Page, label: 'Agent Network', icon: '⬡', badge: null, color: '#7C3AED' },
  { id: 'strategy' as Page, label: 'Strategy War Room', icon: '◆', badge: null, color: '#EC4899' },
  { id: 'executive' as Page, label: 'Executive Center', icon: '▲', badge: null, color: '#00D9FF' },
  { id: 'alerts' as Page, label: 'Alert Center', icon: '◉', badge: '12', color: '#EF4444' },
  { id: 'copilot' as Page, label: 'AI Copilot', icon: '◗', badge: null, color: '#7C3AED' },
];

interface Props { current: Page; onChange: (p: Page) => void; }

export function Sidebar({ current, onChange }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const w = collapsed ? 64 : 226;

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, height: '100vh', width: w,
      background: 'rgba(4, 6, 18, 0.94)', backdropFilter: 'blur(28px)',
      borderRight: '1px solid rgba(0,217,255,0.12)',
      display: 'flex', flexDirection: 'column', zIndex: 50,
      transition: 'width 0.25s ease',
      boxShadow: '4px 0 24px rgba(0,0,0,0.4)',
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? '20px 0' : '20px 16px', borderBottom: '1px solid rgba(0,217,255,0.08)', display: 'flex', alignItems: 'center', gap: 10, justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
          background: 'linear-gradient(135deg, #00D9FF, #7C3AED)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px rgba(0,217,255,0.35)',
          cursor: 'pointer',
        }} onClick={() => setCollapsed(!collapsed)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        {!collapsed && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', color: '#00D9FF', lineHeight: 1 }}>COMPETITOR</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', color: '#7C3AED', lineHeight: 1.4 }}>MIND AI</div>
          </div>
        )}
      </div>

      {/* Status */}
      {!collapsed && (
        <div style={{ padding: '8px 16px', borderBottom: '1px solid rgba(0,217,255,0.06)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981', animation: 'pulse-glow 2s infinite' }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#10B981', letterSpacing: '0.12em' }}>ALL SYSTEMS ACTIVE</span>
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {!collapsed && (
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', color: '#2D3748', padding: '6px 10px 8px', fontFamily: 'JetBrains Mono, monospace' }}>NAVIGATION</div>
        )}
        {NAV.map(item => {
          const active = current === item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: collapsed ? '10px 0' : '10px 12px',
              borderRadius: 8, marginBottom: 2, border: 'none', cursor: 'pointer',
              background: active ? `${item.color}12` : 'transparent',
              outline: active ? `1px solid ${item.color}30` : '1px solid transparent',
              transition: 'all 0.18s ease', position: 'relative',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}>
              {active && (
                <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 3, height: 18, borderRadius: '0 3px 3px 0', background: item.color, boxShadow: `0 0 8px ${item.color}` }} />
              )}
              <span style={{ fontSize: 15, color: active ? item.color : '#334155', flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span style={{ fontSize: 12.5, fontWeight: active ? 600 : 400, color: active ? '#E2E8F0' : '#64748B', flex: 1, textAlign: 'left', whiteSpace: 'nowrap' }}>{item.label}</span>
                  {item.badge && (
                    <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 10, background: active ? `${item.color}25` : 'rgba(124,58,237,0.2)', color: active ? item.color : '#A78BFA', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>{item.badge}</span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: collapsed ? '12px 0' : '12px 16px', borderTop: '1px solid rgba(0,217,255,0.08)', display: 'flex', alignItems: 'center', gap: 10, justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #00D9FF, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#000', flexShrink: 0 }}>AI</div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#E2E8F0' }}>CEO Mode</div>
            <div style={{ fontSize: 9.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>v4.2.1 • PRO</div>
          </div>
        )}
      </div>
    </aside>
  );
}
