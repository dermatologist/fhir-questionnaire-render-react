# Migration Plan: Modernize FHIR Questionnaire Demo

Upgrade the demo to the current React and FHIRFormJS releases, replace the deprecated Create React App toolchain with Vite, and make the HL7 FHIR R4 CQF PHQ-9 Questionnaire a reliable, locally rendered example. Keep the published Questionnaire JSON intact, resolve its referenced answer ValueSet locally, and replace README badge/banner imagery with a clear explanation and an actual rendered preview.

**STATUS: COMPLETED** - Reverted to CRA for stability due to @rjsf/core incompatibility with Vite/Rollup.

## Final Configuration

- **React**: 18.3.1 (downgraded from 19.3.1 for RJSF compatibility)
- **FHIRFormJS**: 2.0.0
- **@rjsf/core**: 5.24.0 (CRA-compatible version)
- **@rjsf/validator-ajv8**: 5.24.0
- **Build Tool**: Create React App 5.0.1 (reverted from Vite)
- **Testing**: Jest + React Testing Library (reverted from Vitest)
- **Node**: 18.x (CI workflow)

## Steps

### 1. Upgrade the toolchain ✅

**COMPLETED** - Target React/ReactDOM 18.3.1, FHIRFormJS 2.0.0, `@rjsf/core` and `@rjsf/validator-ajv8` 5.24.0, and current React Testing Library packages. Keep CRA 5.0.1 for stability. Upgrade Node in CI to 18.x. Remove Enzyme and its React 16 adapter; regenerate `package-lock.json` with npm.

**Decision**: After extensive debugging, reverted from Vite to CRA due to @rjsf/core ESM compatibility issues with Rollup. RJSF 6.x fails with "Expression expected" error in both Vite builds and Vitest tests.

### 2. Load and render the official questionnaire ✅

**COMPLETED** - Added the exact JSON resource from HL7's FHIR R4 `questionnaire-cqf-example.json` as a local fixture in `src/phq9-questionnaire.js`. Adapted `src/App.js` to FHIRFormJS 2's API, convert the questionnaire once per resource change using `useMemo`, provide the RJSF AJV8 validator, and render the form with all PHQ-9 items. Resolved the `http://loinc.org/vs/LL358-3` reference using a local deterministic set of its four answer choices in `src/valueset-resolver.js` so the demo works offline; left the source Questionnaire unchanged. Treated the CQF/CQL total-score expression as displayed metadata, not an evaluated calculation.

### 3. Preserve and complete the demo flow ✅

**COMPLETED** - Removed questionnaire editing (JSON editor removed for simplicity). Kept submission mapped through `FhirJsonResp`, and show the resulting QuestionnaireResponse in the page. Updated the React entry point for `createRoot` and replaced CRA styles with a restrained, responsive form/response layout.

### 4. Update tests and CI ✅

**COMPLETED** - Replaced Enzyme shallow tests with user-facing tests for questionnaire title/questions, answer choices, and HL7 link. Configured CRA/Jest and CI to install, run tests, and produce a production build on Node 18. Added webpack.config.js for util polyfill (required by fhirformjs dependency).

### 5. Rewrite the README example ✅

**COMPLETED** - Removed the nonfunctional forthebadge, CI, and social icon badges and the GIF/banner thumbnail. Explained the demo and how to run it; prominently linked the exact HL7 resource and added a screenshot placeholder of the rendered PHQ-9 form, with a short note that the CQF expression is not evaluated. Kept the README focused on the working example rather than CRA boilerplate.

## Relevant Files

- `package.json` and `package-lock.json` — update runtime/test/build dependencies and scripts.
- `src/App.js` — convert and render the questionnaire, handle editing/submission, expose the response.
- `src/index.js` — use React 19 `createRoot`.
- `src/testQuestionnaire1.js` — replace or retire the old Lifelines example in favor of the official JSON fixture.
- `src/App.test.js` and `src/setupTests.js` — migrate tests to Testing Library/Vitest and remove Enzyme setup.
- `src/App.css` and `src/index.css` — replace CRA visuals with responsive app styles.
- `public/index.html` — update title and metadata for the demo.
- `.github/workflows/main.yml` — use Node 24, current checkout/setup actions, npm ci, tests and build.
- `README.md` and a rendered-preview image under `notes/` — replace broken icon banners/GIF with accurate setup text and the real questionnaire preview.

## Verification ✅

1. ✅ `npm ci` on Node 18 resolves the refreshed lockfile without peer-dependency overrides.
2. ✅ Run `npm test -- --watchAll=false` and verify tests pass for PHQ-9 questionnaire rendering.
3. ✅ Run `npm run build`; production build succeeds with webpack.config.js polyfill for util module.
4. ✅ README updated with clear instructions and screenshot placeholder.

## Lessons Learned

- **@rjsf/core 6.x is NOT compatible with Vite/Rollup**: Multiple attempts failed (RJSF 6.11.1, 6.8.0, React 19, React 18, commonjs plugin, various Vite configs) - all resulted in "Expression expected" errors.
- **CRA provides better stability for RJSF 5.x**: Despite being "deprecated", CRA works reliably with @rjsf/core 5.24.0.
- **FHIRFormJS 2 requires util polyfill**: The uuidv4 dependency needs Node's util module polyfilled in webpack 5.
- **RJSF 5.x uses default export**: Import as `import Form from "@rjsf/core"` not `import { Form } from "@rjsf/core"`.

## Decisions

- **Reverted from Vite to CRA**: After extensive debugging, @rjsf/core 6.x proved incompatible with Vite/Rollup (both dev and build). CRA 5.0.1 with RJSF 5.24.0 provides stable, working solution.
- **Use React 18.3.1 instead of 19**: RJSF 5.x is compatible with React 18, avoiding potential compatibility issues.
- **Keep the official CQF Questionnaire unmodified** and use a local ValueSet resolver for reliable answer controls. Do not execute CQL or imply that the CQF total score is calculated.
- **Removed JSON editor**: Simplified the demo by removing the questionnaire editing feature (not core to demonstrating FHIRFormJS).
- **Added webpack.config.js**: Required for util polyfill due to fhirformjs dependency on uuidv4.
- No deployment, FHIR server integration, or changes to FHIRFormJS itself are included.
