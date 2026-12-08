# FHIR Questionnaire Renderer

A modern React application demonstrating how to render [FHIR Questionnaires](https://hl7.org/fhir/R4/questionnaire.html) using [FHIRFormJS](https://github.com/dermatologist/fhirformjs) and [React JSON Schema Form](https://rjsf-team.github.io/react-jsonschema-form/).

## About

- **[FHIRFormJS](https://github.com/dermatologist/fhirformjs) Works on any FHIR R4 Questionnaire resource**

This *demo* renders the official [HL7 FHIR R4 PHQ-9 Questionnaire](https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html) from [HL7 FHIR Example](https://hl7.org/fhir/R4/questionnaire-cqf-example.json). The application:

- Converts FHIR Questionnaire resources to JSON Schema using [FHIRFormJS 2.0](https://github.com/dermatologist/fhirformjs)
- Renders interactive forms with React JSON Schema Form
- Resolves answer ValueSets locally for offline operation
- Generates FHIR QuestionnaireResponse on submission
- Renders in real-time as you type.

## Demo Screenshot

![PHQ-9 Questionnaire Demo](./notes/phq9-demo.png)

_The rendered PHQ-9 questionnaire with all 9 questions and answer choices. Renders in real-time as you type._

## Quick Start

```bash
# Install dependencies (requires Node 18+)
npm ci

# Start development server
npm start

# Run tests
npm test -- --watchAll=false

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Example Questionnaire

The default example uses the [HL7 FHIR R4 PHQ-9 Questionnaire](https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html), which includes:

- 9 choice questions assessing depression symptoms
- Answer options from LOINC ValueSet LL358-3 (Not at all, Several days, More than half the days, Nearly every day)
- CQF expression metadata for total score calculation (displayed but not evaluated)

The questionnaire is fetched directly from the [HL7 online resource](https://hl7.org/fhir/R4/questionnaire-cqf-example.json) on application startup, ensuring you always have the latest official version.

## Architecture

- **React 18** with Create React App for stable build tooling
- **FHIRFormJS 2.0** for FHIR Questionnaire to JSON Schema conversion
- **@rjsf/core 5.x** for form rendering with AJV8 validation
- **Jest** and **React Testing Library** for testing
- **Local ValueSet resolver** for answer choice expansion

## Key Features

- ✅ Full FHIR R4 Questionnaire support
- ✅ Fetches questionnaire from official HL7 online resource
- ✅ Local ValueSet resolution for answer choices
- ✅ QuestionnaireResponse generation on submit
- ✅ Responsive, accessible UI
- ✅ Loading and error state handling

## Learn More

- [FHIRFormJS Documentation](https://github.com/dermatologist/fhirformjs)
- [React JSON Schema Form Docs](https://rjsf-team.github.io/react-jsonschema-form/)
- [FHIR Questionnaire Resource](https://hl7.org/fhir/R4/questionnaire.html)
- [FHIR QuestionnaireResponse Resource](https://hl7.org/fhir/R4/questionnaireresponse.html)

## Author

[Bell Eapen](https://nuchange.ca)
