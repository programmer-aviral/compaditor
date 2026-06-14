import React, { useState, useRef, useEffect } from 'react';

const SUGGESTED = [
  'What is our biggest market threat right now?',
  'Which competitor is growing fastest this quarter?',
  'What opportunity should we pursue next?',
  'Generate a counter-strategy for Salesforce price cut',
  'What does our brand sentiment look like?',
  'Run a what-if simulation: 15% price reduction',
];

const INITIAL_MSGS = [
  {
    role: 'assistant',
    content: "Hello. I'm your COMPETITORMIND AI Copilot — an advanced multi-agent system with access to real-time market intelligence, competitor data, and strategic simulations.\n\nI'm currently monitoring 6 competitors across 847 data sources. All 5 agents are online and ready.\n\nWhat strategic intelligence can I provide for you today?",
    agent: 'Executive Agent',
    agentColor: '#EC4899',
    reasoning: ['Initializing Executive Agent...', 'Loading market context...', 'All agents synchronized', 'Ready for input'],
    timestamp: '09:47 AM',
  },
];

type Message = {
  role: 'user' | 'assistant';
  content: string;
  agent?: string;
  agentColor?: string;
  reasoning?: string[];
  timestamp: string;
};

const AI_RESPONSES: Record<string, { content: string; agent: string; agentColor: string; reasoning: string[] }> = {
  default: {
    content: "Based on my multi-agent analysis, I'm synthesizing intelligence from all 5 agents. The Monitoring Agent has detected 3 critical competitor moves this week. The Strategy Agent recommends prioritizing customer retention and feature differentiation. The Social Agent reports strong brand sentiment at 88% positive.\n\nKey recommendation: Execute the competitive response playbook within 14 days to capture the market opportunity created by Salesforce's pricing instability.",
    agent: 'Strategy Agent',
    agentColor: '#F59E0B',
    reasoning: ['Querying all 5 agents...', 'Monitoring Agent: 23 alerts', 'Strategy Agent: Processing...', 'Sentiment analysis: 88% positive', 'Generating recommendation...'],
  },
  threat: {
    content: "**CRITICAL THREAT IDENTIFIED**: OpenAI's enterprise expansion is your most significant near-term threat (95/100 threat score). They've reached 1M+ enterprise users and are targeting your top accounts with GPT-4o Enterprise.\n\n**Recommended Response (Confidence: 94.7%)**:\n1. Accelerate Q4 AI roadmap — ship 3 key differentiating features by Nov\n2. Run win-back campaign for at-risk accounts (est. $1.8M ARR at risk)\n3. Position on data privacy & compliance (their weakness)\n4. Lock in 2-year enterprise contracts NOW\n\nSalesforce's 27% price cut is also creating customer confusion — an acquisition window.",
    agent: 'Monitoring + Strategy Agent',
    agentColor: '#EF4444',
    reasoning: ['Scanning threat landscape...', 'Monitoring Agent: OpenAI flagged CRITICAL', 'Salesforce: HIGH threat', 'Cross-referencing intelligence...', 'Generating strategic response...'],
  },
  opportunity: {
    content: "**TOP OPPORTUNITY IDENTIFIED**: The Salesforce pricing instability has created a $3.2M SMB acquisition window.\n\nHubSpot's NPS dropped to 3.8★ this quarter — their customers are actively looking for alternatives. My Sentiment Agent detected 2,400 conversations about switching CRMs in the last 7 days.\n\n**AI Recommendation (Confidence: 91%)**:\nLaunch a '60-Day Free Migration' campaign immediately. Target: Salesforce SMB customers earning $10K–$500K ARR. Projected conversion: 340 accounts = $1.8M ARR in 90 days.\n\nThis is the highest-ROI opportunity this quarter.",
    agent: 'Strategy + Sentiment Agent',
    agentColor: '#10B981',
    reasoning: ['Analyzing market signals...', 'Sentiment Agent: 2,400 switching convos', 'Strategy Agent: Modeling opportunity...', 'Revenue simulation complete', 'Opportunity score: 92/100'],
  },
};

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export function InsightChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MSGS);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [thinkingStep, setThinkingStep] = useState(0);
  const [reasoningVisible, setReasoningVisible] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', content: text, timestamp: now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setThinking(true);
    setThinkingStep(0);

    const lc = text.toLowerCase();
    const resp = lc.includes('threat') || lc.includes('risk') ? AI_RESPONSES.threat
      : lc.includes('opportunit') ? AI_RESPONSES.opportunity
      : AI_RESPONSES.default;

    // Simulate thinking steps
    const steps = resp.reasoning;
    let step = 0;
    const stepInterval = setInterval(() => {
      step++;
      setThinkingStep(step);
      if (step >= steps.length) clearInterval(stepInterval);
    }, 350);

    await new Promise(r => setTimeout(r, 1800 + steps.length * 350));
    setThinking(false);

    const aiMsg: Message = { role: 'assistant', content: resp.content, agent: resp.agent, agentColor: resp.agentColor, reasoning: resp.reasoning, timestamp: now() };
    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', display: 'flex', flexDirection: 'column', padding: '20px 28px' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 700, height: 250, background: 'radial-gradient(ellipse, rgba(124,58,237,0.06), transparent)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20, position: 'relative', zIndex: 1 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(0,217,255,0.3))', border: '2px solid rgba(0,217,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, animation: 'neural-pulse 3s infinite' }}>◗</div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: '50%', background: '#10B981', border: '2px solid #04040D', animation: 'pulse-glow 1.5s infinite' }} />
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#E2E8F0' }}>COMPETITORMIND Copilot</div>
          <div style={{ fontSize: 11.5, color: '#475569' }}>Multi-agent AI assistant · All 5 agents active · 847 data sources</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {['🎙️ Voice', '📊 Analysis', '📋 Report'].map(btn => (
            <button key={btn} style={{ padding: '7px 13px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 11.5, background: 'rgba(255,255,255,0.04)', color: '#64748B', outline: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.18s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,217,255,0.08)'; e.currentTarget.style.color = '#00D9FF'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#64748B'; }}>
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        {SUGGESTED.map((s, i) => (
          <button key={i} onClick={() => sendMessage(s)} style={{
            padding: '6px 12px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 11,
            background: 'rgba(0,217,255,0.06)', color: '#94A3B8',
            outline: '1px solid rgba(0,217,255,0.12)', transition: 'all 0.18s',
            whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,217,255,0.12)'; e.currentTarget.style.color = '#00D9FF'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,217,255,0.06)'; e.currentTarget.style.color = '#94A3B8'; }}>
            {s}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="glass" style={{ flex: 1, borderRadius: 16, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 400, maxHeight: 520, position: 'relative', zIndex: 1 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', gap: 12, alignItems: 'flex-start' }}>
            {/* Avatar */}
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              background: msg.role === 'user'
                ? 'linear-gradient(135deg, #00D9FF, #7C3AED)'
                : `linear-gradient(135deg, ${msg.agentColor || '#7C3AED'}50, rgba(0,0,0,0.5))`,
              border: `1.5px solid ${msg.agentColor || '#00D9FF'}60`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, color: msg.role === 'user' ? '#000' : (msg.agentColor || '#00D9FF'),
            }}>
              {msg.role === 'user' ? 'You' : '◗'}
            </div>

            <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {msg.role === 'assistant' && msg.agent && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: msg.agentColor, fontWeight: 700 }}>{msg.agent.toUpperCase()}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>{msg.timestamp}</span>
                  {msg.reasoning && (
                    <button onClick={() => setReasoningVisible(prev => prev === i ? null : i)} style={{ fontSize: 9, padding: '2px 7px', borderRadius: 4, border: 'none', cursor: 'pointer', background: 'rgba(0,217,255,0.08)', color: '#00D9FF' }}>
                      {reasoningVisible === i ? '▲ Hide' : '▼ Reasoning'}
                    </button>
                  )}
                </div>
              )}

              {/* Reasoning trace */}
              {msg.role === 'assistant' && msg.reasoning && reasoningVisible === i && (
                <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 8, padding: '10px 14px', marginBottom: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#475569', lineHeight: 2 }}>
                  {msg.reasoning.map((step, si) => (
                    <div key={si} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ color: '#10B981' }}>✓</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{
                padding: '12px 16px', borderRadius: msg.role === 'user' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
                background: msg.role === 'user' ? 'linear-gradient(135deg, rgba(0,217,255,0.15), rgba(124,58,237,0.15))' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${msg.role === 'user' ? 'rgba(0,217,255,0.2)' : `${msg.agentColor || 'rgba(255,255,255'}0.1`}`,
                fontSize: 13, color: '#E2E8F0', lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}>
                {msg.content}
              </div>

              {msg.role === 'user' && (
                <div style={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>{msg.timestamp}</div>
              )}
            </div>
          </div>
        ))}

        {/* Thinking indicator */}
        {thinking && (
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(124,58,237,0.2)', border: '1.5px solid rgba(124,58,237,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, animation: 'neural-pulse 1s infinite' }}>◗</div>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px 14px 14px 14px', padding: '12px 16px' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#64748B', marginBottom: 8 }}>AGENTS REASONING...</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5 }}>
                {AI_RESPONSES.default.reasoning.slice(0, thinkingStep + 1).map((step, si) => (
                  <div key={si} style={{ display: 'flex', gap: 8, color: si < thinkingStep ? '#10B981' : '#00D9FF', animation: si === thinkingStep ? 'pulse-glow 0.8s infinite' : 'none' }}>
                    <span>{si < thinkingStep ? '✓' : '▶'}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ marginTop: 12, position: 'relative', zIndex: 1 }}>
        <div className="glass cyber-border" style={{ borderRadius: 14, padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
            placeholder="Ask anything... 'What's our competitive position?' · 'Run a pricing simulation' · 'Analyze threats'"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none', resize: 'none',
              color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, minHeight: 44, maxHeight: 120,
              fontFamily: 'Inter, sans-serif',
            }}
            rows={1}
          />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || thinking} style={{
            width: 40, height: 40, borderRadius: 10, border: 'none', cursor: input.trim() ? 'pointer' : 'not-allowed',
            background: input.trim() ? 'linear-gradient(135deg, #00D9FF, #7C3AED)' : 'rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
            color: input.trim() ? '#000' : '#334155', transition: 'all 0.2s', flexShrink: 0,
            boxShadow: input.trim() ? '0 0 20px rgba(0,217,255,0.3)' : 'none',
          }}>▶</button>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#334155' }}>Press Enter to send · Shift+Enter for new line</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#1E293B' }}>Powered by 5 AI Agents · GPT-4o + Custom Models</span>
        </div>
      </div>
    </div>
  );
}
