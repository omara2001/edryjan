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

export interface UserSummary {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role?: string;
}

export interface Enrollment {
  id: number;
  user_id: number;
  course_id: number;
  payment_status?: string;
  enrolled_at: string;
  user?: UserSummary;
  course?: Course;
}

export interface CreateEnrollmentData {
  course_id: number;
  user_id: number;
  payment_status: string;
}

export interface UpdateEnrollmentData {
  course_id: number;
  user_id: number;
  payment_status: string;
}

export interface CreateCourseData {
  title: string;
  description: string;
  category: string;
  image?: File;
}

export interface UpdateCourseData {
  title: string;
  description: string;
  category: string;
  image?: File;
}

export interface CreateEpisodeData {
  course_id: number;
  title: string;
  description: string;
  Video?: File;
}

export interface UpdateEpisodeData {
  course_id: number;
  title: string;
  description: string;
  Video?: File;
}

export const adminService = {
  async getCourses(): Promise<ApiResponse<Course[]>> {
    return apiService.get<Course[]>('admin/courses');
  },

  async getCourse(id: number): Promise<ApiResponse<Course>> {
    return apiService.get<Course>(`admin/courses/${id}`);
  },

  async createCourse(data: CreateCourseData): Promise<ApiResponse<Course>> {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    if (data.image) {
      formData.append('image', data.image);
    }
    return apiService.post<Course>('admin/courses', formData);
  },

  async updateCourse(id: number, data: UpdateCourseData): Promise<ApiResponse<Course>> {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    if (data.image) {
      formData.append('image', data.image);
    }
    return apiService.post<Course>(`admin/courses/${id}`, formData);
  },

  async deleteCourse(id: number): Promise<ApiResponse> {
    return apiService.delete(`admin/courses/${id}`);
  },

  async getEpisode(id: number): Promise<ApiResponse<Episode>> {
    return apiService.get<Episode>(`admin/episodes/${id}`);
  },

  async createEpisode(data: CreateEpisodeData): Promise<ApiResponse<Episode>> {
    const formData = new FormData();
    formData.append('course_id', data.course_id.toString());
    formData.append('title', data.title);
    formData.append('description', data.description);
    if (data.Video) {
      formData.append('Video', data.Video);
    }
    return apiService.post<Episode>('admin/episodes', formData);
  },

  async updateEpisode(id: number, data: UpdateEpisodeData): Promise<ApiResponse<Episode>> {
    const formData = new FormData();
    formData.append('course_id', data.course_id.toString());
    formData.append('title', data.title);
    formData.append('description', data.description);
    if (data.Video) {
      formData.append('Video', data.Video);
    }
    return apiService.post<Episode>(`admin/episodes/${id}`, formData);
  },

  async deleteEpisode(id: number): Promise<ApiResponse> {
    return apiService.delete(`admin/episodes/${id}`);
  },

  async getEnrollments(): Promise<ApiResponse<Enrollment[]>> {
    return apiService.get<Enrollment[]>('admin/enroll');
  },

  async getEnrollment(id: number): Promise<ApiResponse<Enrollment>> {
    return apiService.get<Enrollment>(`admin/enroll/${id}`);
  },

  async createEnrollment(data: CreateEnrollmentData): Promise<ApiResponse<Enrollment>> {
    const formData = new FormData();
    formData.append('course_id', data.course_id.toString());
    formData.append('user_id', data.user_id.toString());
    formData.append('payment_status', data.payment_status);
    return apiService.post<Enrollment>('admin/enroll', formData);
  },

  async updateEnrollment(id: number, data: UpdateEnrollmentData): Promise<ApiResponse<Enrollment>> {
    const formData = new FormData();
    formData.append('course_id', data.course_id.toString());
    formData.append('user_id', data.user_id.toString());
    formData.append('payment_status', data.payment_status);
    return apiService.post<Enrollment>(`admin/enroll/${id}`, formData);
  },

  async deleteEnrollment(id: number): Promise<ApiResponse> {
    return apiService.delete(`admin/enroll/${id}`);
  }
};
