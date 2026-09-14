# SignalLab — AI Trading Research Assistant

A small functional prototype for the AlgoChowk AI Full-Stack Developer Intern assignment.

## Chosen option

**Option 2 — AI Full-Stack Developer Intern: Thinking & Building Challenge**

The assignment asks for a workflow of:

**Question → Clarify → Define → Test → Learn**

The prototype intentionally focuses on that workflow instead of trying to build a complete trading platform.

## What it does

1. Accepts a natural-language trading research question.
2. Extracts the instrument, timeframe, entry condition, filter and holding period when present.
3. Detects a key missing parameter instead of silently inventing it.
4. Lets the user confirm a holding period.
5. Converts the question into a structured experiment with visible assumptions.
6. Runs an illustrative sample backtest using simulated results.
7. Separates what the data shows from what the system concludes.
8. Suggests next research questions.
9. Keeps a short local history of recent questions.

## Technology

- React
- Vite
- JavaScript
- Lucide React icons
- CSS
- No backend or API key is required for the demo.

## Architecture

```text
Natural-language question
        |
        v
  parseQuestion()
        |
        +---- missing important field? ----> Clarification UI
        |
        v
 buildExperiment()
        |
        v
 simulateBacktest()
        |
        v
 Evidence + conclusion + next questions
```

The parsing and experiment-building functions are deliberately small and isolated so they can later be replaced with an LLM API and a real backtesting service without changing the UI flow.

## Why simulated data?

The assignment explicitly permits simulated/mock data and says a production-grade backtesting engine is not required. The prototype therefore demonstrates the research workflow without presenting invented numbers as real market evidence.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

For a production build:

```bash
npm run build
npm run preview
```

## Key product decisions

### 1. Clarify rather than guess

“Does buying NIFTY after a sharp fall work?” is incomplete. “Work” requires a measurable outcome, and a holding period is a minimum parameter. The UI therefore asks for the holding period.

### 2. Make assumptions visible

If the user says “sharp fall” but gives no threshold, the prototype proposes a 1.5% daily decline and labels it as a proposed definition.

### 3. Avoid look-ahead bias

The entry is defined as the next session open after the signal is observed rather than the same close used to detect the signal.

### 4. Include costs

The experiment exposes a round-trip transaction-cost and slippage assumption so the result is not interpreted as a frictionless return.

### 5. Separate evidence from conclusion

The Learn screen has separate sections for “What the data shows” and “What we can reasonably conclude”.

## AI Usage Note

I used ChatGPT as a development partner to:
- interpret the assignment requirements;
- help structure the research workflow;
- generate and refine initial React/CSS implementation ideas;
- review edge cases around ambiguity and assumptions;
- draft README and thinking-note content.

I personally chose the product flow, the clarification rule, the distinction between user-provided information and assumptions, the experiment schema, the simulated-test disclosure, and the UI structure. I also reviewed and modified the generated implementation so that the prototype remains intentionally small and understandable.

I rejected the idea of making it a generic chatbot because the assignment evaluates whether AI is used meaningfully to structure a research problem.

## What I would improve with more time

1. Replace deterministic parsing with structured LLM output using JSON schema validation.
2. Add a backend that validates experiment definitions before execution.
3. Connect a licensed historical market-data source.
4. Build a real backtesting engine with point-in-time data handling.
5. Add explicit checks for look-ahead bias, survivorship bias and data leakage.
6. Store experiments and results in a database so the system can remember what it learned.
7. Add experiment comparison and reproducibility/versioning.
8. Add statistical significance, confidence intervals and out-of-sample testing.
9. Add authentication and rate limits if deployed publicly.
