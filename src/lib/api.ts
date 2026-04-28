export interface AppUser {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface CommunityPost {
  id: number;
  userId: number;
  userName: string;
  userRole: string;
  content: string;
  likes: number;
  createdAt: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: string;
}

interface AuthResponse {
  token: string;
  user: AppUser;
}

const AUTH_TOKEN_KEY = 'bharat-heritage-token';

export function getStoredToken() {
  return typeof window === 'undefined' ? null : window.localStorage.getItem(AUTH_TOKEN_KEY);
}

export function storeToken(token: string) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
}

export function clearStoredToken() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

async function apiRequest<T>(path: string, init: RequestInit = {}, useAuth = true): Promise<T> {
  const headers = new Headers(init.headers);

  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (useAuth) {
    const token = getStoredToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(path, {
    ...init,
    headers,
  });

  if (!response.ok) {
    let message = 'Request failed.';

    try {
      const body = await response.json();
      message = body.message ?? message;
    } catch {
      // Ignore parsing errors and use the default message.
    }

    if (response.status === 401) {
      clearStoredToken();
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export function registerUser(payload: RegisterPayload) {
  return apiRequest<AuthResponse>(
    '/api/auth/register',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
    false,
  );
}

export function loginUser(email: string, password: string) {
  return apiRequest<AuthResponse>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    },
    false,
  );
}

export function getCurrentUser() {
  return apiRequest<AppUser>('/api/auth/me');
}

export function logoutUser() {
  return apiRequest<{ ok: boolean }>(
    '/api/auth/logout',
    {
      method: 'POST',
    },
  );
}

export function fetchComments() {
  return apiRequest<CommunityPost[]>('/api/comments', {}, false);
}

export function createComment(content: string) {
  return apiRequest<CommunityPost>(
    '/api/comments',
    {
      method: 'POST',
      body: JSON.stringify({ content }),
    },
  );
}

export function likeComment(commentId: number) {
  return apiRequest<{ ok: boolean }>(
    `/api/comments/${commentId}/like`,
    {
      method: 'POST',
    },
  );
}
