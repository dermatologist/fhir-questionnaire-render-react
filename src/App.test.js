import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders PHQ-9 questionnaire title', () => {
    render(<App />);
    expect(screen.getByText('Patient Health Questionnaire (PHQ-9)')).toBeInTheDocument();
  });

  test('renders questionnaire questions', () => {
    render(<App />);
    expect(screen.getByText('Little interest or pleasure in doing things')).toBeInTheDocument();
    expect(screen.getByText('Feeling down, depressed, or hopeless')).toBeInTheDocument();
  });

  test('renders submit button', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  test('renders HL7 link', () => {
    render(<App />);
    const link = screen.getByText(/HL7 FHIR R4 PHQ-9 Questionnaire/i);
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', 'https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html');
  });
});
