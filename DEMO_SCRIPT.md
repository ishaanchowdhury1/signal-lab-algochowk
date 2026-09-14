# 2–3 Minute Demo Script

## 0:00–0:20 — Intro

“Hi, this is SignalLab, my submission for the AlgoChowk AI Full-Stack Developer Intern challenge. I chose Option 2.

The idea is to help a user move from a natural-language market question to a structured research experiment without hiding important assumptions.”

## 0:20–0:55 — Ask and Clarify

“Here I enter: ‘Does buying NIFTY after a sharp fall work better during high-volatility periods?’

The system extracts NIFTY, daily timeframe, a sharp-fall condition and the high-volatility filter.

Notice that the holding period is missing. Instead of silently choosing one, the product asks me to clarify it. I’ll choose 3 days.”

## 0:55–1:30 — Define

“Now the question becomes a structured experiment.

The condition is a 1.5% daily fall, which is explicitly presented as a proposed definition because I did not provide a threshold.

Entry is at the next session open, which helps avoid look-ahead bias. I also show the test period and cost assumptions.

This is the key product decision: assumptions are visible and editable rather than hidden.”

## 1:30–2:00 — Test

“Next I run the sample test. This prototype uses simulated data because the assignment allows mock data and does not require a production-grade backtesting engine.

The metrics show trades, win rate, gross return and net return. The screen clearly says simulated data, so these numbers are not represented as real market evidence.”

## 2:00–2:35 — Learn

“Finally, the Learn screen separates what the sample data shows from what we can reasonably conclude.

The conclusion is deliberately cautious: a positive sample is a reason to investigate further, not proof of a robust live trading edge.

I also generate next research questions around different periods, realistic execution costs and market regimes.”

## 2:35–2:50 — Close

“With more time, I would replace the deterministic parser with structured LLM output, connect a real licensed market-data source and backtesting engine, add statistical validation and store experiments/results for reproducibility.

The main thing I wanted to demonstrate is the research workflow and the handling of ambiguity, rather than building a full trading platform.”
