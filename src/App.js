import React, { useState, useMemo, useEffect } from 'react';
import Form from "@rjsf/core";
import AjvValidator from '@rjsf/validator-ajv8';
import { FhirJsonForm, FhirJsonResp } from 'fhirformjs';
import { valueSetResolver } from './valueset-resolver';
import './App.css';

const HL7_PHQ9_URL = 'https://hl7.org/fhir/R4/questionnaire-cqf-example.json';

function App() {
  const [questionnaire, setQuestionnaire] = useState(null);
  const [formData, setFormData] = useState({});
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch questionnaire from HL7 online resource
  useEffect(() => {
    const fetchQuestionnaire = async () => {
      try {
        setLoading(true);
        const res = await fetch(HL7_PHQ9_URL);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setQuestionnaire(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Failed to fetch PHQ-9 questionnaire:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestionnaire();
  }, []);

  // Convert questionnaire to JSON Schema once per change
  const fhirForm = useMemo(() => {
    if (!questionnaire) {
      return { schema: null, uiSchema: null, model: null };
    }
    return FhirJsonForm(questionnaire, { valueSetResolver });
  }, [questionnaire]);

  const { schema, uiSchema, model } = fhirForm || {};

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
        <h1>FHIR Questionnaire Renderer</h1>
        <p>
          Example: <a href="https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html" target="_blank" rel="noopener noreferrer">
            HL7 FHIR R4 PHQ-9 Questionnaire
          </a>
        </p>

        {loading && <p>Loading questionnaire...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {questionnaire && !loading && !error && (
          <>
            <h1>{questionnaire.title || 'FHIR Questionnaire'}</h1>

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
                Edit the questionnaire JSON below to customize the form:
              </p>
              <textarea
                className="json-editor"
                value={JSON.stringify(questionnaire, null, 2)}
                onChange={(e) => {
                  try {
                    const parsed = JSON.parse(e.target.value);
                    handleQuestionnaireChange(parsed);
                  } catch (err) {
                    console.error('Invalid JSON:', err);
                  }
                }}
                rows={20}
              />
            </div>
          </>
        )}
      </header>
    </div>
  );
}

export default App;
