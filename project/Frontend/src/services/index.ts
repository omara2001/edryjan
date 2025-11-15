export { authService } from './authService';
export { userService } from './userService';
export { adminService } from './adminService';
export { apiService } from './apiService';

export type { RegisterData, LoginData, AdminRegisterData, AuthResponse } from './authService';
export type { Course, Episode, Enrollment } from './userService';
export type {
  Course as AdminCourse,
  Episode as AdminEpisode,
  Enrollment as AdminEnrollment,
  CreateCourseData,
  UpdateCourseData,
  CreateEpisodeData,
  UpdateEpisodeData,
  CreateEnrollmentData,
  UpdateEnrollmentData
} from './adminService';
export type { ApiResponse } from './apiService';
