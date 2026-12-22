import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { MOCK_INTERVIEWS } from '../data/mockInterviews';
import { MOCK_RECRUITER_CANDIDATES } from '../data/mockRecruiterCandidates';
import type { InterviewRecord, RecruiterCandidate } from '../types/recruiter';


interface RecruiterContextType {
  interviews: InterviewRecord[];
  setInterviews: React.Dispatch<
    React.SetStateAction<InterviewRecord[]>
  >;

  candidates: RecruiterCandidate[];
  setCandidates: React.Dispatch<
    React.SetStateAction<RecruiterCandidate[]>
  >;
}

const RecruiterContext = createContext<
  RecruiterContextType | undefined
>(undefined);

export function RecruiterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [interviews, setInterviews] = useState<InterviewRecord[]>(() => {
    try {
      const saved = localStorage.getItem('yogyata_recruiter_interviews');

      return saved ? JSON.parse(saved) : MOCK_INTERVIEWS;
    } catch {
      return MOCK_INTERVIEWS;
    }
  });

  const [candidates, setCandidates] = useState<RecruiterCandidate[]>(() => {
  try {
    const saved = localStorage.getItem('yogyata_recruiter_candidates');

    return saved ? JSON.parse(saved) : MOCK_RECRUITER_CANDIDATES;
  } catch {
    return MOCK_RECRUITER_CANDIDATES;
  }
});

  useEffect(() => {
  localStorage.setItem(
    'yogyata_recruiter_interviews',
    JSON.stringify(interviews)
  );
}, [interviews]);

useEffect(() => {
  localStorage.setItem(
    'yogyata_recruiter_candidates',
    JSON.stringify(candidates)
  );
}, [candidates]);

  return (
    <RecruiterContext.Provider
  value={{
    interviews,
    setInterviews,
    candidates,
    setCandidates,
  }}
>
      {children}
    </RecruiterContext.Provider>
  );
}

export function useRecruiter() {
  const context = useContext(RecruiterContext);

  if (!context) {
    throw new Error(
      'useRecruiter must be used within RecruiterProvider'
    );
  }

  return context;
}