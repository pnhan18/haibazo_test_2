import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

export interface Author {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  authorId: number;
  authorName: string;
}

export interface Review {
  id: number;
  review: string;
  bookId: number;
  bookTitle: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  timestamp: string;
}

function unwrapResponseData<T>(payload: T | ApiResponse<T>): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    return payload.data as T;
  }

  return payload as T;
}

function normalizePageResponse<T>(payload: unknown): PageResponse<T> {
  const data = unwrapResponseData(payload as PageResponse<T> | ApiResponse<PageResponse<T>> | T[]);

  if (Array.isArray(data)) {
    return {
      content: data,
      page: 0,
      size: data.length,
      totalElements: data.length,
      totalPages: data.length > 0 ? 1 : 0,
    };
  }

  const pageData = (data ?? {}) as Partial<PageResponse<T>>;
  const content = Array.isArray(pageData.content) ? pageData.content : [];

  return {
    content,
    page: typeof pageData.page === "number" ? pageData.page : 0,
    size: typeof pageData.size === "number" ? pageData.size : content.length,
    totalElements: typeof pageData.totalElements === "number" ? pageData.totalElements : content.length,
    totalPages: typeof pageData.totalPages === "number" ? pageData.totalPages : (content.length > 0 ? 1 : 0),
  };
}

export const authorApi = {
  getAll: (page = 0, size = 10) =>
    api.get<ApiResponse<PageResponse<Author>> | PageResponse<Author> | Author[]>("/authors", { params: { page, size } }).then((r) => normalizePageResponse<Author>(r.data)),
  getById: (id: number) => api.get<ApiResponse<Author> | Author>(`/authors/${id}`).then((r) => unwrapResponseData<Author>(r.data)),
  create: (data: { name: string }) => api.post<ApiResponse<Author> | Author>("/authors", data).then((r) => unwrapResponseData<Author>(r.data)),
  update: (id: number, data: { name: string }) => api.put<ApiResponse<Author> | Author>(`/authors/${id}`, data).then((r) => unwrapResponseData<Author>(r.data)),
  delete: (id: number) => api.delete(`/authors/${id}`),
};

export const bookApi = {
  getAll: (page = 0, size = 10) =>
    api.get<ApiResponse<PageResponse<Book>> | PageResponse<Book> | Book[]>("/books", { params: { page, size } }).then((r) => normalizePageResponse<Book>(r.data)),
  getById: (id: number) => api.get<ApiResponse<Book> | Book>(`/books/${id}`).then((r) => unwrapResponseData<Book>(r.data)),
  create: (data: { title: string; authorId: number }) => api.post<ApiResponse<Book> | Book>("/books", data).then((r) => unwrapResponseData<Book>(r.data)),
  update: (id: number, data: { title: string; authorId: number }) => api.put<ApiResponse<Book> | Book>(`/books/${id}`, data).then((r) => unwrapResponseData<Book>(r.data)),
  delete: (id: number) => api.delete(`/books/${id}`),
};

export const reviewApi = {
  getAll: (page = 0, size = 10) =>
    api.get<ApiResponse<PageResponse<Review>> | PageResponse<Review> | Review[]>("/reviews", { params: { page, size } }).then((r) => normalizePageResponse<Review>(r.data)),
  getById: (id: number) => api.get<ApiResponse<Review> | Review>(`/reviews/${id}`).then((r) => unwrapResponseData<Review>(r.data)),
  create: (data: { review: string; bookId: number }) => api.post<ApiResponse<Review> | Review>("/reviews", data).then((r) => unwrapResponseData<Review>(r.data)),
  update: (id: number, data: { review: string; bookId: number }) => api.put<ApiResponse<Review> | Review>(`/reviews/${id}`, data).then((r) => unwrapResponseData<Review>(r.data)),
  delete: (id: number) => api.delete(`/reviews/${id}`),
};
