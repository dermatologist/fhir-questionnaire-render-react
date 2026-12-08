// Local ValueSet resolver for LOINC LL358-3
// This provides the four answer choices for PHQ-9 questions
// Source: http://loinc.org/vs/LL358-3
export const LOINC_LL358_3_ANSWERS = [
  {
    valueCoding: {
      code: '0',
      display: 'Not at all'
    }
  },
  {
    valueCoding: {
      code: '1',
      display: 'Several days'
    }
  },
  {
    valueCoding: {
      code: '2',
      display: 'More than half the days'
    }
  },
  {
    valueCoding: {
      code: '3',
      display: 'Nearly every day'
    }
  }
];

// ValueSet resolver function for FHIRFormJS
export const valueSetResolver = async (valueSetUrl) => {
  if (valueSetUrl === 'http://loinc.org/vs/LL358-3') {
    return LOINC_LL358_3_ANSWERS;
  }
  // For other ValueSets, return empty array or fetch from a server
  return [];
};
