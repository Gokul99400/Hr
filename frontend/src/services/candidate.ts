/**
 * Candidate profile & resume autofill service layer.
 *
 * Stage 1 uses a temporary frontend-only mock parser (`parseResumeMock`).
 * In Stage 2, replace its implementation with a multipart request to:
 *   POST /api/v1/candidate/resume/parse
 */

export interface CandidateProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  currentLocation: string;
  currentCompany: string;
  currentTitle: string;
  privacyAccepted: boolean;
  marketingResubscribe: boolean;
}

export type CandidateProfileTextField =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'phone'
  | 'linkedinUrl'
  | 'currentLocation'
  | 'currentCompany'
  | 'currentTitle';

export type ExtractedProfileFields = Partial<
  Pick<CandidateProfileForm, CandidateProfileTextField>
>;

export interface ParsedResumeResponse {
  fileName: string;
  extractedFields: ExtractedProfileFields;
  parsedAt: string;
  source: 'mock' | 'api';
}

const MOCK_PARSE_DELAY_MS = 1200;

function deriveNameFromFileName(fileName: string): {
  firstName: string;
  lastName: string;
} {
  const baseName = fileName
    .replace(/\.(pdf|docx)$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b(resume|cv|final|updated|latest|\d{4})\b/gi, '')
    .trim();

  const parts = baseName
    .split(/\s+/)
    .filter((token) => /^[a-zA-Z]{2,}$/.test(token));

  if (parts.length >= 2) {
    const capitalize = (word: string) =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    return {
      firstName: capitalize(parts[0]),
      lastName: capitalize(parts[1]),
    };
  }

  return {
    firstName: 'Aarav',
    lastName: 'Sharma',
  };
}

/**
 * Temporary mock resume parser simulating async extraction.
 * Returns the exact contract expected from `POST /api/v1/candidate/resume/parse`.
 */
export async function parseResumeMock(file: File): Promise<ParsedResumeResponse> {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, MOCK_PARSE_DELAY_MS);
  });

  const { firstName, lastName } = deriveNameFromFileName(file.name);
  const slug = `${firstName}.${lastName}`.toLowerCase();

  return {
    fileName: file.name,
    extractedFields: {
      firstName,
      lastName,
      email: `${slug}@example.com`,
      phone: '+91 98765 43210',
      linkedinUrl: `https://www.linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      currentLocation: 'Bengaluru, India',
      currentCompany: 'Acme Technologies',
      currentTitle: 'Software Engineer',
    },
    parsedAt: new Date().toISOString(),
    source: 'mock',
  };
}
