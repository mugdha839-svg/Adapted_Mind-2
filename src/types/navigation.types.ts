/**
 * Navigation TypeScript types
 */

export type RootStackParamList = {
  '(auth)': undefined;
  '(student)': undefined;
  '(teacher)': undefined;
  '(admin)': undefined;
};

export type AuthStackParamList = {
  login: undefined;
  signup: undefined;
  'forgot-password': undefined;
  'role-select': undefined;
};

export type StudentTabParamList = {
  dashboard: undefined;
  courses: undefined;
  quiz: undefined;
  analytics: undefined;
  profile: undefined;
};

export type TeacherTabParamList = {
  dashboard: undefined;
  lessons: undefined;
  analytics: undefined;
  students: undefined;
  profile: undefined;
};

export type AdminTabParamList = {
  dashboard: undefined;
  users: undefined;
  subjects: undefined;
  activity: undefined;
  profile: undefined;
};
