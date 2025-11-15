const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '');

const buildUrl = (path: string) => {
  const cleanPath = path.replace(/^\/+/, '');
  return `${API_BASE_URL}/${cleanPath}`;
};

type AuthPayload = Record<string, unknown>;
type UserPayload = Record<string, unknown>;

const toRecord = (value: unknown): Record<string, unknown> | undefined => {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return undefined;
};

const collectValidationErrors = (payload: AuthPayload | undefined) => {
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

const persistSession = (token?: string, user?: UserPayload, roleOverride?: string) => {
  if (token) {
    localStorage.setItem('auth_token', token);
  }
  if (user) {
    localStorage.setItem('user_data', JSON.stringify(user));
  } else {
    localStorage.removeItem('user_data');
  }

  const roleFromUser = typeof user?.role === 'string' ? user.role : undefined;
  const role = roleOverride || roleFromUser;
  if (role) {
    localStorage.setItem('user_role', role);
  } else {
    localStorage.removeItem('user_role');
  }
};

const authRequest = async (
  path: string,
  formData: FormData,
  fallbackMessage: string,
  roleOverride?: string
): Promise<AuthResponse> => {
  try {
    const response = await fetch(buildUrl(path), {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: formData
    });

    const text = await response.text();
    let payload: AuthPayload | undefined;

    if (text) {
      try {
        const parsed = JSON.parse(text);
        payload = toRecord(parsed);
      } catch {
        payload = undefined;
      }
    }

    const payloadMessage = typeof payload?.message === 'string' ? payload.message : undefined;
    const token =
      (typeof payload?.access_token === 'string' ? payload.access_token : undefined) ??
      (typeof payload?.token === 'string' ? payload.token : undefined);
    const user = toRecord(payload?.user) ?? toRecord(payload?.data);

    if (response.ok) {
      persistSession(token, user, roleOverride);

      return {
        success: true,
        message: payloadMessage || fallbackMessage,
        ...(user ? { data: user } : {}),
        ...(token ? { token } : {})
      };
    }

    return {
      success: false,
      message: collectValidationErrors(payload) || payloadMessage || 'حدث خطأ في المصادقة'
    };
  } catch (error) {
    console.error('Auth request error:', error);
    return {
      success: false,
      message: 'حدث خطأ في الاتصال بالخادم'
    };
  }
};

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone: string;
}

export interface AdminRegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface LoginData {
  email: string;
  password: string;
  password_confirmation?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
  token?: string;
}

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('password_confirmation', data.password_confirmation);
    formData.append('phone', data.phone);

    return authRequest('/register', formData, 'تم التسجيل بنجاح');
  },

  async login(data: LoginData): Promise<AuthResponse> {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    if (data.password_confirmation) {
      formData.append('password_confirmation', data.password_confirmation);
    }

    return authRequest('/login', formData, 'تم تسجيل الدخول بنجاح');
  },

  logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_role');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  },

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  },

  getUserData(): Record<string, unknown> | null {
    const userData = localStorage.getItem('user_data');
    if (!userData) {
      return null;
    }

    try {
      return toRecord(JSON.parse(userData)) ?? null;
    } catch {
      return null;
    }
  },

  async registerAdmin(data: AdminRegisterData): Promise<AuthResponse> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('password_confirmation', data.password_confirmation);

    return authRequest('/register-admin', formData, 'تم تسجيل المسؤول بنجاح', 'admin');
  },

  async loginAdmin(data: LoginData): Promise<AuthResponse> {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    if (data.password_confirmation) {
      formData.append('password_confirmation', data.password_confirmation);
    }

    return authRequest('/login-admin', formData, 'تم تسجيل دخول المسؤول بنجاح', 'admin');
  },

  isAdmin(): boolean {
    return localStorage.getItem('user_role') === 'admin';
  }
};
