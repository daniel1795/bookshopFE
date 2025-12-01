const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
  };
}

export interface ApiError {
  message: string;
  statusCode?: number;
  error?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem('access_token') 
      : null;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        message: 'Error desconocido',
        statusCode: response.status,
      }));
      throw error;
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return null as T;
    }

    const text = await response.text();
    if (!text) {
      return null as T;
    }

    try {
      return JSON.parse(text);
    } catch {
      return null as T;
    }
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getBooks(params?: {
    page?: number;
    limit?: number;
    title?: string;
    author?: string;
    publicationYear?: number;
    status?: 'available' | 'reserved';
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
  }): Promise<{ data: Book[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, String(value));
        }
      });
    }
    const queryString = queryParams.toString();
    return this.request<{ data: Book[]; total: number }>(
      `/books${queryString ? `?${queryString}` : ''}`
    );
  }

  async getBook(id: string): Promise<Book> {
    return this.request<Book>(`/books/${id}`);
  }

  async updateBook(id: string, bookData: UpdateBookRequest): Promise<Book> {
    return this.request<Book>(`/books/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(bookData),
    });
  }

  async deleteBook(id: string): Promise<void> {
    return this.request<void>(`/books/${id}`, {
      method: 'DELETE',
    });
  }

  async createBook(bookData: CreateBookRequest): Promise<Book> {
    return this.request<Book>('/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    });
  }
}

export const api = new ApiClient(API_BASE_URL);

export interface Book {
  id: string;
  title: string;
  author: string;
  publicationYear: number;
  status: 'available' | 'reserved';
  createdAt: string;
  updatedAt: string;
}

export interface UpdateBookRequest {
  title?: string;
  author?: string;
  publicationYear?: number;
  status?: 'available' | 'reserved';
}

export interface CreateBookRequest {
  title: string;
  author: string;
  publicationYear: number;
  status?: 'available' | 'reserved';
}

