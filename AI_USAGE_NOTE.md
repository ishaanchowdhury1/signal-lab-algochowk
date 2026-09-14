# AI Usage Note

## Tools used

- ChatGPT — requirements analysis, product-flow reasoning, code generation/refinement, documentation drafting.
- Local development tools — running/building the React/Vite prototype.

## What AI was used for

AI helped translate the assignment into a small architecture, generate the initial React implementation, suggest UI patterns, and review ambiguity/guardrail considerations.

## Decisions made by me

I selected Option 2 and intentionally built:
- a five-step research workflow;
- a clarification gate for missing holding period;
- visible assumptions;
- next-session entry to reduce look-ahead risk;
- explicit cost/slippage assumptions;
- simulated-data disclosure;
- separate evidence and conclusion sections.

## Suggestions rejected or modified

I avoided turning the application into a generic conversational chatbot. The central object is a structured experiment, because that better matches the assignment's goal.

I also avoided presenting simulated returns as real NIFTY performance. The test screen clearly labels the results as simulated.

## Part I am most proud of

The clarification step is the key product decision: the system does not pretend that an incomplete trading question is testable. It asks for the smallest missing piece that materially changes the experiment.
