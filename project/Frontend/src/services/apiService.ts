const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '');
type ApiPayload = Record<string, unknown>;

const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    Accept: 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

const buildUrl = (endpoint: string) => {
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  return `${API_BASE_URL}/${cleanEndpoint}`;
};

const extractPayload = <T = unknown>(payload: ApiPayload | undefined): T | undefined => {
  if (!payload) {
    return undefined;
  }

  const preferredKeys = [
    'data',
    'course',
    'courses',
    'episode',
    'episodes',
    'enrollment',
    'enrollments'
  ];

  for (const key of preferredKeys) {
    const value = (payload as Record<string, unknown>)[key];
    if (value !== undefined) {
      return value as T;
    }
  }

  return undefined;
};

const collectValidationErrors = (payload: ApiPayload | undefined) => {
  const errors = payload?.errors as Record<string, unknown> | undefined;
  if (!errors) {
    return null;
  }

  const messages: string[] = [];
  Object.values(errors).forEach((value) => {
    if (Array.isArray(value)) {
      messages.push(...value);
    } else if (typeof value === 'string') {
      messages.push(value);
    }
  });

  return messages.length ? messages.join(' ') : null;
};

const request = async <T>(
  endpoint: string,
  options: RequestInit,
  fallbackSuccessMessage: string
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(buildUrl(endpoint), options);
    const text = await response.text();
    let payload: ApiPayload | undefined;

    if (text) {
      try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          payload = parsed as ApiPayload;
        }
      } catch {
        payload = undefined;
      }
    }

    const payloadMessage = typeof payload?.message === 'string' ? payload.message : undefined;

    if (response.ok) {
      const data = extractPayload<T>(payload);
      return {
        success: true,
        message: payloadMessage || fallbackSuccessMessage,
        ...(data !== undefined ? { data } : {})
      };
    }

    const errorData = extractPayload<T>(payload);
    return {
      success: false,
      message: collectValidationErrors(payload) || payloadMessage || 'حدث خطأ',
      ...(errorData !== undefined ? { data: errorData } : {})
    };
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      message: 'حدث خطأ في الاتصال بالخادم'
    };
  }
};

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export const apiService = {
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      method: 'GET',
      headers: getAuthHeaders()
    }, 'تم بنجاح');
  },

  async post<T>(endpoint: string, data: Record<string, unknown> | FormData): Promise<ApiResponse<T>> {
    const isFormData = data instanceof FormData;
    const headers = getAuthHeaders();

    const requestHeaders = isFormData
      ? {
          Accept: 'application/json',
          ...(headers.Authorization && { Authorization: headers.Authorization })
        }
      : {
          ...headers,
          'Content-Type': 'application/json'
        };

    return request<T>(endpoint, {
      method: 'POST',
      headers: requestHeaders,
      body: isFormData ? data : JSON.stringify(data)
    }, 'تم بنجاح');
  },

  async put<T>(endpoint: string, data: Record<string, unknown> | FormData): Promise<ApiResponse<T>> {
    const isFormData = data instanceof FormData;
    const headers = getAuthHeaders();

    const requestHeaders = isFormData
      ? {
          Accept: 'application/json',
          ...(headers.Authorization && { Authorization: headers.Authorization })
        }
      : {
          ...headers,
          'Content-Type': 'application/json'
        };

    return request<T>(endpoint, {
      method: 'PUT',
      headers: requestHeaders,
      body: isFormData ? data : JSON.stringify(data)
    }, 'تم التحديث بنجاح');
  },

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      method: 'DELETE',
      headers: getAuthHeaders()
    }, 'تم الحذف بنجاح');
  }
};
