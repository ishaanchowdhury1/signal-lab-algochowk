import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, BarChart3, Check, ChevronDown, CircleHelp, FlaskConical,
  History, Info, Lightbulb, RefreshCcw, Search, ShieldAlert, Sparkles,
  Target, TrendingDown, TrendingUp, X
} from "lucide-react";
import "./styles.css";

const defaultQuestion = "Does buying NIFTY after a sharp fall work better during high-volatility periods?";

const presets = [
  "Does buying NIFTY after a sharp fall work better during high-volatility periods?",
  "Does buying NIFTY after a 1% fall have an edge?",
  "Does buying BANKNIFTY after a 2% daily fall work over the next 3 days?"
];

function parseQuestion(q) {
  const text = q.toLowerCase();
  const instrument =
    text.includes("banknifty") || text.includes("bank nifty") ? "BANKNIFTY" :
    text.includes("nifty") ? "NIFTY" : null;

  const pct = text.match(/(\d+(?:\.\d+)?)\s*%/);
  const fall = pct ? Number(pct[1]) : null;

  const holding = text.match(/(?:next|over the next|for)\s+(\d+)\s*(day|days|week|weeks)/);
  const holdingPeriod = holding
    ? `${holding[1]} ${holding[2]}`
    : null;

  const highVol = /high[- ]volatility|high volatility|volatile/.test(text);
  const lowVol = /low[- ]volatility|low volatility/.test(text);
  const sharp = /sharp fall|sharp drop|large fall|big fall|steep fall/.test(text);

  const condition = fall
    ? `Daily close-to-close fall ≥ ${fall}%`
    : sharp
      ? "Daily close-to-close fall ≥ 1.5% (proposed definition)"
      : null;

  return {
    instrument,
    timeframe: instrument ? "Daily" : null,
    condition,
    filter: highVol ? "High-volatility regime" : lowVol ? "Low-volatility regime" : null,
    holdingPeriod,
    exit: holdingPeriod ? `Close at end of ${holdingPeriod}` : null,
    question: q,
    assumptions: [
      ...(sharp && !fall ? ["“Sharp fall” is defined as a daily decline of at least 1.5%."] : []),
      ...(!holdingPeriod ? ["Holding period is required before a meaningful backtest can be run."] : [])
    ]
  };
}

function buildExperiment(parsed, overrides) {
  return {
    market: parsed.instrument || overrides.instrument || "NIFTY",
    timeframe: parsed.timeframe || "Daily",
    condition: parsed.condition || "Daily close-to-close fall ≥ 1.5%",
    filter: parsed.filter || "None",
    entry: "Enter at the next session open after the condition is observed",
    exit: overrides.holdingPeriod
      ? `Close at end of ${overrides.holdingPeriod}`
      : parsed.holdingPeriod
        ? `Close at end of ${parsed.holdingPeriod}`
        : "Not defined",
    holdingPeriod: overrides.holdingPeriod || parsed.holdingPeriod || "Not defined",
    testPeriod: "1 Jan 2021 – 31 Dec 2025",
    costs: "0.10% round-trip transaction cost + 0.05% slippage assumption",
    hypothesis: parsed.filter
      ? `A post-fall rebound edge is stronger during ${parsed.filter.toLowerCase()}.`
      : "Buying after a large daily fall produces a positive forward-return edge.",
  };
}

function simulateBacktest(experiment) {
  // Intentionally transparent demo data: this is a workflow prototype, not a production backtest.
  const seed = experiment.filter.includes("High") ? 1 : 0;
  const gross = seed ? 7.8 : 5.4;
  const net = gross - 2.1;
  const trades = seed ? 96 : 184;
  const winRate = seed ? 57.3 : 54.1;
  const avgReturn = net / trades * 10;
  return {
    trades,
    gross,
    net,
    winRate,
    avgReturn,
    benchmark: 62.4,
    evidence: seed
      ? "In the simulated sample, the high-volatility subset has a higher average post-signal return than the baseline."
      : "In the simulated sample, the strategy shows a modest positive result after assumed costs.",
    caveat: "These figures are simulated for demonstrating the research workflow. They are not evidence that the strategy works in live markets."
  };
}

function App() {
  const [question, setQuestion] = useState(defaultQuestion);
  const [parsed, setParsed] = useState(parseQuestion(defaultQuestion));
  const [overrides, setOverrides] = useState({ holdingPeriod: "" });
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([defaultQuestion]);
  const [showAssumptions, setShowAssumptions] = useState(true);

  const experiment = useMemo(() => buildExperiment(parsed, overrides), [parsed, overrides]);
  const result = useMemo(() => simulateBacktest(experiment), [experiment]);

  const missing = !parsed.holdingPeriod;

  function analyze() {
    const clean = question.trim();
    if (!clean) return;
    const next = parseQuestion(clean);
    setParsed(next);
    setOverrides({ holdingPeriod: "" });
    setHistory((h) => h.includes(clean) ? h : [clean, ...h].slice(0, 5));
    setStep(2);
  }

  function confirmClarification() {
    if (!overrides.holdingPeriod) return;
    setStep(3);
  }

  function reset() {
    setQuestion(defaultQuestion);
    setParsed(parseQuestion(defaultQuestion));
    setOverrides({ holdingPeriod: "" });
    setStep(1);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="logo"><FlaskConical size={19}/></div>
          <div>
            <strong>SignalLab</strong>
            <span>Trading research workflow</span>
          </div>
        </div>
        <div className="top-actions">
          <span className="status"><span className="dot"/> Prototype mode</span>
          <button className="icon-btn" title="Reset" onClick={reset}><RefreshCcw size={17}/></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><Sparkles size={14}/> QUESTION → EVIDENCE</div>
          <h1>Turn a market question into a testable experiment.</h1>
          <p>SignalLab makes hidden assumptions visible before testing a trading idea.</p>
        </section>

        <section className="workspace">
          <aside className="sidebar">
            <div className="side-title">Research flow</div>
            {[
              ["01", "Ask", "Describe the idea", 1],
              ["02", "Clarify", "Resolve ambiguity", 2],
              ["03", "Define", "Create experiment", 3],
              ["04", "Test", "Run sample test", 4],
              ["05", "Learn", "Interpret evidence", 5],
            ].map(([n, label, sub, s]) => (
              <button className={`flow-item ${step === s ? "active" : ""}`} key={n} onClick={() => s <= step && setStep(s)}>
                <span className="flow-num">{n}</span>
                <span><b>{label}</b><small>{sub}</small></span>
                {s < step && <Check size={15}/>}
              </button>
            ))}
            <div className="sidebar-card">
              <ShieldAlert size={17}/>
              <div><b>Research guardrails</b><p>Ambiguous terms and important assumptions are surfaced instead of silently invented.</p></div>
            </div>
          </aside>

          <div className="content">
            {step === 1 && (
              <Card icon={<Search size={18}/>} title="Ask your research question" kicker="START">
                <label>Natural-language question</label>
                <textarea value={question} onChange={e => setQuestion(e.target.value)} rows={5}/>
                <div className="presets">
                  <span>Try an example</span>
                  {presets.map((p, i) => <button key={i} onClick={() => setQuestion(p)}>{p}</button>)}
                </div>
                <div className="action-row">
                  <span className="helper"><CircleHelp size={15}/> You can ask in plain English.</span>
                  <button className="primary" onClick={analyze}>Analyze question <ArrowRight size={17}/></button>
                </div>
              </Card>
            )}

            {step === 2 && (
              <Card icon={<CircleHelp size={18}/>} title="Clarify before testing" kicker="PARSED QUESTION">
                <div className="interpret">
                  <div className="interpret-title">What I understood</div>
                  <p>“{parsed.question}”</p>
                </div>
                <div className="field-grid">
                  <Field label="Instrument" value={parsed.instrument || "Not detected"} />
                  <Field label="Timeframe" value={parsed.timeframe || "Not detected"} />
                  <Field label="Entry condition" value={parsed.condition || "Not specified"} />
                  <Field label="Filter" value={parsed.filter || "None specified"} />
                </div>

                {missing ? (
                  <div className="clarify-box">
                    <div className="warning"><Info size={18}/></div>
                    <div className="clarify-main">
                      <b>One important detail is missing.</b>
                      <p>How long should the position be held? Without this, “does it work?” has no precise outcome.</p>
                      <div className="chips">
                        {["1 day", "3 days", "5 days", "10 days"].map(v =>
                          <button className={overrides.holdingPeriod === v ? "selected" : ""} key={v}
                            onClick={() => setOverrides({holdingPeriod: v})}>{v}</button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : <div className="success-box"><Check size={18}/> The question contains enough information to define a first-pass experiment.</div>}

                <div className="action-row">
                  <button className="secondary" onClick={() => setStep(1)}>Back</button>
                  <button className="primary" disabled={missing && !overrides.holdingPeriod} onClick={confirmClarification}>Confirm & define <ArrowRight size={17}/></button>
                </div>
              </Card>
            )}

            {step === 3 && (
              <Card icon={<Target size={18}/>} title="Your experiment" kicker="DEFINE">
                <div className="assumption-banner">
                  <Lightbulb size={18}/>
                  <div><b>Transparent assumptions</b><p>Definitions that were not explicitly provided are marked as proposed rather than presented as facts.</p></div>
                  <button onClick={() => setShowAssumptions(v => !v)}>{showAssumptions ? "Hide" : "Show"}</button>
                </div>
                <div className="experiment-grid">
                  <Field label="Market" value={experiment.market}/>
                  <Field label="Timeframe" value={experiment.timeframe}/>
                  <Field label="Condition" value={experiment.condition}/>
                  <Field label="Entry" value={experiment.entry}/>
                  <Field label="Exit" value={experiment.exit}/>
                  <Field label="Holding period" value={experiment.holdingPeriod}/>
                  <Field label="Test period" value={experiment.testPeriod}/>
                  <Field label="Cost assumptions" value={experiment.costs}/>
                </div>
                <div className="hypothesis"><span>HYPOTHESIS</span><b>{experiment.hypothesis}</b></div>
                {showAssumptions && <div className="assumption-list">
                  <span>Proposed definitions</span>
                  <ul>
                    <li>“Sharp fall” = at least 1.5% daily decline when the user did not provide a threshold.</li>
                    <li>Entry occurs at the next session open to avoid look-ahead bias.</li>
                    <li>Costs and slippage are included so raw returns are not overstated.</li>
                  </ul>
                </div>}
                <div className="action-row">
                  <button className="secondary" onClick={() => setStep(2)}>Back</button>
                  <button className="primary" onClick={() => setStep(4)}>Run sample test <BarChart3 size={17}/></button>
                </div>
              </Card>
            )}

            {step === 4 && (
              <Card icon={<BarChart3 size={18}/>} title="Test the experiment" kicker="SAMPLE BACKTEST">
                <div className="test-head">
                  <div><span className="muted">Running against</span><b>{experiment.market} · {experiment.testPeriod}</b></div>
                  <div className="badge">SIMULATED DATA</div>
                </div>
                <div className="metric-grid">
                  <Metric label="Trades" value={result.trades}/>
                  <Metric label="Win rate" value={`${result.winRate}%`}/>
                  <Metric label="Gross return" value={`+${result.gross}%`}/>
                  <Metric label="Net return" value={`+${result.net}%`}/>
                </div>
                <div className="chart">
                  <div className="chart-label">Illustrative cumulative return</div>
                  <div className="bars">
                    {[18,26,22,37,34,51,48,67,61,78].map((h,i) => <div key={i} className="bar-wrap"><div className="bar" style={{height:`${h}%`}}/></div>)}
                  </div>
                  <div className="axis"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span></div>
                </div>
                <div className="demo-note"><Info size={16}/>{result.caveat}</div>
                <div className="action-row">
                  <button className="secondary" onClick={() => setStep(3)}>Back</button>
                  <button className="primary" onClick={() => setStep(5)}>View findings <ArrowRight size={17}/></button>
                </div>
              </Card>
            )}

            {step === 5 && (
              <Card icon={<Lightbulb size={18}/>} title="What did we learn?" kicker="LEARN">
                <div className="result-hero">
                  <div><span>SIMULATED NET RETURN</span><strong>+{result.net}%</strong></div>
                  <div className="result-tag"><TrendingUp size={15}/> Positive in sample</div>
                </div>
                <section className="finding">
                  <h3>What the data shows</h3>
                  <p>{result.evidence}</p>
                </section>
                <section className="finding">
                  <h3>What we can reasonably conclude</h3>
                  <p>The sample supports investigating the hypothesis further, but it is not sufficient to claim a robust trading edge. The test is illustrative and uses simulated results.</p>
                </section>
                <section className="finding next">
                  <h3>What should we investigate next?</h3>
                  <div className="next-grid">
                    <NextQ text="Does the effect survive a different test period?"/>
                    <NextQ text="Does it remain after realistic spread and slippage?"/>
                    <NextQ text="Is the effect concentrated in a few market regimes?"/>
                  </div>
                </section>
                <div className="action-row">
                  <button className="secondary" onClick={reset}>New question</button>
                  <button className="primary" onClick={() => setStep(4)}>Review test <ArrowRight size={17}/></button>
                </div>
              </Card>
            )}
          </div>
        </section>

        <section className="bottom-note">
          <div><History size={16}/><b>Recent questions</b></div>
          <div className="history-list">{history.map((h,i)=><button key={i} onClick={() => {setQuestion(h); setParsed(parseQuestion(h)); setStep(2)}}>{h}</button>)}</div>
        </section>
      </main>

      <footer>
        <span>SignalLab prototype · Built for AlgoChowk AI Full-Stack Developer Intern challenge</span>
        <span>Research assistant ≠ financial advice</span>
      </footer>
    </div>
  );
}

function Card({icon, title, kicker, children}) {
  return <div className="card">
    <div className="card-heading"><div className="card-icon">{icon}</div><div><span>{kicker}</span><h2>{title}</h2></div></div>
    {children}
  </div>
}
function Field({label, value}) { return <div className="field"><span>{label}</span><b>{value}</b></div> }
function Metric({label,value}) { return <div className="metric"><span>{label}</span><b>{value}</b></div> }
function NextQ({text}) { return <div className="next-q"><ArrowRight size={15}/><span>{text}</span></div> }

createRoot(document.getElementById("root")).render(<App />);
