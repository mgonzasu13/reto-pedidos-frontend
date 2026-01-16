import { http } from "./http";

export type LoginRequest = { email: string; password: string };
export type LoginResponse = { token: string; expiresIn?: number };

export async function login(req: LoginRequest): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>(
    "/api/auth/login",
    null,
    { params: { email: req.email, password: req.password } }
  );
  return data;
}
