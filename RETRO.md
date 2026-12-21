# Engineering retrospective

AI-assisted draft based on the repository and test history. Personal ratings and reflections require the applicant's review.

## 1. Hardest bug

The most misleading failure in the build was a test suite that passed immediately before the application failed to compile. The calculator used TypeScript modules shared by the browser and the Node test runner. The initial failure was an unresolved module. The file existed and the path pointed to the right directory, so the first useful distinction was between a missing file and a resolver that expected an explicit extension. Adding the .ts suffix made Node resolve the imports. All seven tests then passed. The production build still failed with TS5097 because the TypeScript configuration rejected those same extensions.

The fix was to enable allowImportingTsExtensions in the existing noEmit configuration and make the package module type explicit. The final check included the test runner, lint and a full production build. Running only the first command would have left the repository in a state where the calculator looked correct but could not ship. CI now runs these checks together and explicitly invokes the type checker after route types are generated.

## 2. A decision that changed

The first recommendation screen called an entire model replacement routing. That made the savings card easy to read, but the label hid a real operational difference. A team can change every request to a cheaper model, or keep the existing model for difficult cases and send only a small portion elsewhere. Those choices expose different users to quality risk. Counting both savings against the same original bill would also exaggerate the potential benefit.

The current comparison prices the existing model, a policy candidate and a weighted split separately. The pilot assumes thirty percent of eligible traffic is easy enough to move. That is a scenario to test, not an observed property of a support queue. Code, agentic and frontier-locked workloads skip the split. The winning scenario contributes either a switch bar or a routing bar. Caching, batching and commitment savings are then attributed using its traffic mix. The reconciliation test checks that the bars add up to the difference between the original and final bill. A future version should let users supply their own measured split.

## 3. Intake design

The example “40k support chats and a nightly tagging job” illustrates the main problem with a single flat response. One request count belongs to the support workload. The tagging job has a different latency requirement and an unknown volume. Combining them would assign batch eligibility to the wrong requests. The current instruction therefore asks for separate lines and a list of inferred fields for each. The draft remains editable before the calculation runs.

The failure reproduced during development was at the validation boundary. A numeric conversion can accept a boolean as one or a null percentage as zero. That is especially misleading when a model uses null to mean unknown. A fixture now passes unexpected values and checks that the response fails. The extraction layer requires numeric JSON values before the shared parser handles ranges, model ownership and allowed categories. The parser also rejects an extra cost field. No live prompt comparison was available without credentials, so this section documents a design example and a fixture rather than claiming an observed model failure. The next experiment should compare missing-field accuracy on several two-workload descriptions.

## 4. AI tool disclosure

Codex wrote substantial parts of the application, including the typed pricing catalogue, validation, routing logic, interface, server handlers, unit tests and documentation drafts. It also ran local builds and pushed commits. The applicant ran the Day 2 tests in VS Code. The development history should be read with that division of work in mind. The product itself limits generative inference to translating descriptions into structured fields. Application code owns every monetary calculation.

One error in the AI-assisted process was recording three hours on a build day without confirming time spent. Those estimates were removed from the current log. Another was treating a successful build as enough evidence for a working deployment. HTTP checks on a local production server established that a public-style link rendered and that its image returned PNG content. The same checks showed that unconfigured external services return unavailable responses. Live delivery, database writes, provider behavior and public availability each need separate verification. A generated summary cannot establish those facts. The applicant should add any personally identified errors before submitting this reflection.

## 5. Self-assessment

Applicant ratings are pending. Use these evidence notes to choose scores from one to ten.

Discipline should reflect the missed December 20 session and the actual distribution of commits, including the difference between a day with generated changes and a day spent personally reviewing the project.

Code quality can be assessed by following one workload through parsing, comparison and presentation, checking whether the separation makes the calculation easy to explain and whether the rejection cases cover realistic mistakes.

Design sense should account for the visibility of assumptions, the experience of reading long model names on a phone and the clarity of the distinction between sharing a link and saving contact information.

Problem-solving should weigh the module-resolution fix and the correction to the routing calculation alongside the external integrations that still need credentials and a live test.

Product thinking should consider whether asking for contact details after showing results earns trust, and how much confidence is justified before the proposed customer interviews have taken place.
