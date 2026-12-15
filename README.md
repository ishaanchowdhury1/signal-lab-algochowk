# SignalLab: Trading Research Workflow Prototype

A small front-end prototype built for the AlgoChowk AI Full-Stack Developer Intern assignment (Option 2: Thinking & Building Challenge).

It shows a workflow for turning a vague trading question into a testable experiment:

**Ask -> Clarify -> Define -> Test -> Learn**

It is a workflow demo, not a trading tool. **There is no AI model in this version**, and the backtest numbers are fixed sample values, not real market results.

## What It Does

1. Takes a plain-English trading research question.
2. Reads the instrument, entry condition, filter and holding period from the text with keyword and regex rules.
3. Detects a missing holding period and asks the user to choose one instead of guessing.
4. Turns the question into a structured experiment with its assumptions listed.
5. Shows a **simulated** backtest result.
6. Separates "what the data shows" from "what we can reasonably conclude".
7. Suggests follow-up research questions and keeps a short local history.

## What Is Real and What Is Not

| Part | Status |
|---|---|
| Question parsing | Keyword and regex rules in `parseQuestion()`. It recognises NIFTY and BANKNIFTY, percentages, holding periods and volatility words. |
| Experiment definition | Built from the parsed fields, with documented default assumptions. |
| Backtest | **Not a real backtest.** `simulateBacktest()` returns fixed demo numbers that change only with the volatility filter. The screen is labelled "SIMULATED DATA". |
| Chart | Illustrative bars with fixed values. |
| LLM or API | None. No backend and no API key are needed. |

## Technology

React, Vite, JavaScript, Lucide React icons and CSS.

## Architecture

```text
Question -> parseQuestion() -> missing field? -> Clarification screen
                              -> buildExperiment() -> simulateBacktest() -> Evidence, conclusion, next questions
```

The parsing and experiment functions are small and separate, so they can later be replaced by an LLM call and a real backtesting service without changing the screens.

## Run Locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL that Vite prints. For a production build, run `npm run build` and then `npm run preview`.

## Key Product Decisions

1. **Clarify rather than guess.** "Does buying NIFTY after a sharp fall work?" is incomplete. A holding period is the minimum needed, so the app asks for it.
2. **Make assumptions visible.** If the user says "sharp fall" without a number, the app proposes a 1.5% daily decline and labels it as proposed.
3. **Avoid look-ahead bias.** Entry is the next session open after the signal, not the same close used to detect it.
4. **Include costs.** The experiment lists a round-trip cost and slippage assumption.
5. **Separate evidence from conclusion.** The Learn screen has two separate sections.

## AI Usage Note

I used ChatGPT as a development partner to interpret the assignment, structure the workflow, generate and refine initial React and CSS code, review edge cases around ambiguity, and draft the documentation.

I chose the product flow, the clarification rule, the split between user-given facts and assumptions, the experiment structure, the simulated-data disclosure and the screen layout. I reviewed and changed the generated code so the prototype stays small and understandable. I chose not to build a generic chatbot because the point was to structure a research problem.

## What I Would Improve With More Time

1. Replace the keyword parser with structured LLM output checked against a JSON schema.
2. Add a backend that validates experiment definitions before running them.
3. Connect a licensed historical data source and a real backtesting engine with point-in-time data.
4. Check for look-ahead bias, survivorship bias and data leakage.
5. Store experiments and results so the system can compare them.
6. Add statistical significance, confidence intervals and out-of-sample testing.
7. Add authentication and rate limits before any public deployment.

*Research assistant, not financial advice.*
