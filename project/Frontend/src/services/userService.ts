import { apiService, ApiResponse } from './apiService';

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  image?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Episode {
  id: number;
  course_id: number;
  title: string;
  description: string;
  video_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Enrollment {
  id: number;
  user_id: number;
  course_id: number;
  enrolled_at: string;
}

export const userService = {
  async getCourses(): Promise<ApiResponse<Course[]>> {
    return apiService.get<Course[]>('user/courses');
  },

  async getCourse(id: number): Promise<ApiResponse<Course>> {
    return apiService.get<Course>(`user/courses/${id}`);
  },

  async getEpisode(id: number): Promise<ApiResponse<Episode>> {
    return apiService.get<Episode>(`user/episodes/${id}`);
  },

  async getEnrollments(): Promise<ApiResponse<Enrollment[]>> {
    return apiService.get<Enrollment[]>('user/enroll');
  },

  async enrollCourse(courseId: number): Promise<ApiResponse> {
    const formData = new FormData();
    formData.append('course_id', courseId.toString());
    return apiService.post('user/enroll', formData);
  },

  async unenrollCourse(enrollmentId: number): Promise<ApiResponse> {
    return apiService.delete(`user/enroll/${enrollmentId}`);
  }
};
