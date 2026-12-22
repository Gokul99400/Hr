import type { InterviewRecord } from '../types/recruiter';


export function isInterviewUpcoming(interview: InterviewRecord): boolean {
  if (interview.status !== 'Upcoming') {
    return false;
  }

  const cleanTime = interview.time.replace(/\s*IST$/i, '');
  const interviewDate = new Date(
    `${interview.date} ${cleanTime}`
  );

  return (
    !Number.isNaN(interviewDate.getTime()) &&
    interviewDate.getTime() >= Date.now()
  );
}