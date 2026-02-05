import { ApiResponse } from "../types/api";
import { LoginRequest, LoginResponse } from "../types/auth";
import type { CreateUserRequest, CreateUserResponse } from "../types/user";
import api from "./apiClient";

export async function registerUser(data: CreateUserRequest): Promise<ApiResponse<any>> {
  const res = await api.post("/api/v1/users", data);
  return res.data as ApiResponse<any>;
}

export async function login(data: LoginRequest): Promise<ApiResponse<LoginResponse>> {
  const res = await api.post("/api/v1/auth/login", data);
  return res.data as ApiResponse<LoginResponse>;
}

export async function logout(): Promise<ApiResponse<void>> {
  const res = await api.post("/api/v1/auth/logout");
  return res.data as ApiResponse<void>;
}
