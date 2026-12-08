import React, { useState, useMemo } from 'react';
import Form from "@rjsf/core";
import AjvValidator from '@rjsf/validator-ajv8';
import { FhirJsonForm, FhirJsonResp } from 'fhirformjs';
import { PHQ9Questionnaire } from './phq9-questionnaire';
import { valueSetResolver } from './valueset-resolver';
import './App.css';

function App() {
  const [questionnaire, setQuestionnaire] = useState(PHQ9Questionnaire);
  const [formData, setFormData] = useState({});
  const [response, setResponse] = useState(null);

  // Convert questionnaire to JSON Schema once per change
  const fhirForm = useMemo(() => {
    return FhirJsonForm(questionnaire, { valueSetResolver });
  }, [questionnaire]);

  const { schema, uiSchema, model } = fhirForm;

  const handleSubmit = (e) => {
    const respData = FhirJsonResp(model, e.formData, schema);
    setResponse(respData);
    console.log('QuestionnaireResponse:', JSON.stringify(respData, null, 2));
  };

  const handleQuestionnaireChange = (newQuestionnaire) => {
    setQuestionnaire(newQuestionnaire);
    setResponse(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>{questionnaire.title || 'FHIR Questionnaire'}</h1>
        <p>
          Example: <a href="https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html" target="_blank" rel="noopener noreferrer">
            HL7 FHIR R4 PHQ-9 Questionnaire
          </a>
        </p>

        <div className="form-container">
          <h2>Questionnaire</h2>
          <Form
            schema={schema}
            uiSchema={uiSchema}
            validator={AjvValidator}
            formData={formData}
            onSubmit={handleSubmit}
          >
            <button type="submit">Submit</button>
          </Form>
        </div>

        {response && (
          <div className="response-container">
            <h2>QuestionnaireResponse</h2>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}

        <div className="editor-container">
          <h2>Edit Questionnaire JSON</h2>
          <p className="editor-note">
            Note: JSON editor removed for simplicity. Use a code editor to modify src/phq9-questionnaire.js
          </p>
        </div>
      </header>
    </div>
  );
}

export default App;
