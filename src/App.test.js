import { render, screen } from '@testing-library/react';
import App from './App';

// Mock fetch to avoid network calls in tests
global.fetch = jest.fn();

describe('App', () => {
  const mockQuestionnaire = {
    resourceType: 'Questionnaire',
    title: 'Patient Health Questionnaire (PHQ-9)',
    item: [
      { text: 'Little interest or pleasure in doing things' },
      { text: 'Feeling down, depressed, or hopeless' }
    ]
  };

  beforeEach(() => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => mockQuestionnaire
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders loading state initially', () => {
    render(<App />);
    expect(screen.getByText('Loading questionnaire...')).toBeInTheDocument();
  });

  test('renders PHQ-9 questionnaire title after loading', async () => {
    render(<App />);
    await screen.findByText('Patient Health Questionnaire (PHQ-9)');
    expect(screen.getByText('Patient Health Questionnaire (PHQ-9)')).toBeInTheDocument();
  });

  test('renders questionnaire questions after loading', async () => {
    render(<App />);
    await screen.findByText('Little interest or pleasure in doing things');
    expect(screen.getByText('Little interest or pleasure in doing things')).toBeInTheDocument();
    expect(screen.getByText('Feeling down, depressed, or hopeless')).toBeInTheDocument();
  });

  test('renders submit button after loading', async () => {
    render(<App />);
    await screen.findByRole('button', { name: /submit/i });
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  test('renders HL7 link', () => {
    render(<App />);
    const link = screen.getByText(/HL7 FHIR R4 PHQ-9 Questionnaire/i);
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', 'https://hl7.org/fhir/R4/questionnaire-cqf-example.json.html');
  });

  test('renders error state when fetch fails', async () => {
    global.fetch.mockRejectedValue(new Error('Network error'));
    render(<App />);
    await screen.findByText(/Error:/);
    expect(screen.getByText(/Error: Network error/)).toBeInTheDocument();
  });
});
