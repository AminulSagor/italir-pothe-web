/** One row of the live course Google Sheet. */
export interface LiveCourse {
  name: string;
  subtitle: string;
  details: string;
  includes: string[];
  enrolFrom: string;
  enrolUntil: string;
  startDate: string;
  days: string;
  time: string;
  fee: string;
  status: string;
}
