# Thinking Note — SignalLab

## 1. Interpreting the question

For the example:

> “Does buying NIFTY after a sharp fall work?”

The user is expressing a hypothesis about short-term mean reversion, but the question is incomplete.

What the user actually said:
- Market: NIFTY
- Direction: buy after a fall
- Trigger: “sharp fall”
- Goal: determine whether the strategy “works”

What is not specified:
- exact definition of “sharp”;
- entry timing;
- exit rule;
- holding period;
- test period;
- transaction costs/slippage;
- whether “works” means positive average return, excess return versus a benchmark, or another metric.

## 2. Assumptions

I would avoid hiding assumptions because they can materially change the result.

For a first-pass prototype:
- “sharp fall” → propose a 1.5% daily close-to-close decline;
- entry → next session open after the signal;
- holding period → ask the user rather than assume;
- test period → propose 1 Jan 2021 to 31 Dec 2025;
- costs → 0.10% round trip plus 0.05% slippage;
- primary outcome → average/net forward return, with trade count and win rate as supporting metrics.

The UI labels these as assumptions/proposals.

## 3. Minimum clarification

The highest-value clarification is:

**How long should the position be held?**

Without a holding period, “does it work?” has no precise forward-return target.

Other parameters can have reasonable defaults for a first experiment if they are explicitly shown to the user. A production system should allow the user to edit them.

## 4. Experiment definition

Example:

- Market: NIFTY
- Timeframe: Daily
- Condition: daily decline ≥ 1.5%
- Entry: next session open
- Exit: close after selected holding period
- Holding period: user-confirmed
- Test period: 2021–2025
- Costs: 0.10% round trip + 0.05% slippage
- Hypothesis: post-fall rebound is positive, potentially stronger in high-volatility regimes.

## 5. What can go wrong?

### Ambiguous definitions
Changing “sharp fall” from 1% to 3% can produce a very different sample.

### Look-ahead bias
Entering using information from the same bar that is not actually available at the assumed execution time can inflate performance.

### Transaction costs and slippage
A small gross edge can disappear after realistic execution friction.

### Data quality
Missing observations, bad corporate-action handling, stale prices or inconsistent timestamps can corrupt results.

### Overfitting
Testing many thresholds, holding periods and filters and selecting the best result can create a false edge.

### Insufficient evidence
A positive historical sample does not establish that the strategy will continue to work.

### Regime dependence
A strategy may work only in one volatility or market regime.

## 6. Product principle

The most important product decision is:

**The assistant should make uncertainty visible, not hide it behind a confident answer.**

That is why the flow is:

**Ask → Clarify → Define → Test → Learn**

rather than:

**Ask → AI gives trading answer**
