# Plan conventions

Store approved plans in `plans/`. Name each file `NNNN_short-kebab-case-title.md`, using the next available four-digit number. For example, the first plan is `0001_facet-sveltekit-template.md`. Keep the filename once the plan is approved so references stay valid.

Each plan should explain the goal, break the work into numbered steps, and include a verification check for each step. Keep layout, code, and server conventions in their corresponding documents under `conventions/`.

## Approval and delivery

1. Explain what the upcoming step will change and how it will be verified. Ask for approval and wait before starting.
2. Implement the approved step and run its verification checks. Record the result in the plan and identify any remaining verification.
3. Commit and push the completed step with a descriptive Conventional Commit message. Report the commit and the verification result.
4. Explain the next step and request its approval. If the scope changes, agree on the revised plan before implementing that change.
