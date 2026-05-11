/**
 * Nabipur High School App Types
 */

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'General' | 'Exam' | 'Holiday' | 'Event';
  isImportant?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  phone: string;
  designation: string;
  image?: string;
}

export interface Student {
  id: string;
  name: string;
  roll: string;
  class: string;
  section?: string;
}

export interface ExamResult {
  id: string;
  studentRoll: string;
  studentName: string;
  class: string;
  examName: string;
  subjects: {
    name: string;
    marks: number;
    grade: string;
  }[];
  totalMarks: number;
  grade: string;
  publishedAt: string;
}

export interface ClassRoutine {
  id: string;
  className: string;
  image: string; // URL for the routine image or a structured table data
  updatedAt: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  createdAt: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  role: 'admin';
}

export interface SchoolSettings {
  id: string;
  schoolName: string;
  establishedIn: string;
  principalName: string;
  principalMessage: string;
  mobile: string;
  email: string;
  address: string;
  session: string;
}
