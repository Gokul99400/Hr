import type { CandidateAssessment } from '../types/candidate';

/**
 * Mock assessment data for Stage 4 candidate experience.
 */
export const MOCK_ASSESSMENTS: CandidateAssessment[] = [
  {
    id: 'assess-1',
    title: 'React & TypeScript Core Assessment',
    type: 'Technical MCQ (Sample)',
    dueDate: 'Dec 22, 2026',
    duration: '15 mins',
    status: 'pending',
    questions: [
      {
        id: 'q1',
        question: 'Which React hook is used to manage local state inside a function component?',
        options: ['useEffect', 'useState', 'useMemo', 'useRef'],
        correctIndex: 1,
      },
      {
        id: 'q2',
        question: 'In TypeScript, what is the main benefit of defining an interface for component props?',
        options: [
          'It automatically connects the component to a database',
          'It catches type mismatches and missing props before runtime',
          'It compiles CSS styles into Tailwind classes',
          'It disables React Router navigation',
        ],
        correctIndex: 1,
      },
      {
        id: 'q3',
        question: 'Why does YOGYATA keep human reviewers in the recruitment loop?',
        options: [
          'AI only supports with evidence; humans make final hiring decisions',
          'AI cannot read PDF files',
          'To slow down the application process',
          'Because React requires manual approval',
        ],
        correctIndex: 0,
      },
      {
        id: 'q4',
        question: 'Which React Router component is used to navigate without reloading the browser?',
        options: ['<a href>', '<Link>', '<Redirect>', '<Window>'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'assess-2',
    title: 'UI/UX & Accessibility Fundamentals',
    type: 'Design & Usability Quiz (Sample)',
    dueDate: 'Dec 01, 2026',
    duration: '10 mins',
    status: 'completed',
    score: 90,
    questions: [],
  },
];
