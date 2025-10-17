export interface Student {
  id: string;
  lastName: string;
  firstName: string;
  username: string;
  campus: string;
  grade: number;
}

export interface GradeRecord {
  id: string;
  subject: string;
  startDate: string;
  endDate: string;
  groupKey: string;
  teacherName: string;
  creationDate: string;
  students: Student[];
}