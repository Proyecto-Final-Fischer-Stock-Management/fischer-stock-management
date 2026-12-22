import { apiRequest } from "../../../../services/apiClient";
import type { Account, UserFormData } from "../../../../types/user";

export async function GetUsers(token: string) {
  const response = await apiRequest<{ users: Account[] }>(
    `/administrator/accounts/users`,
    { token },
  );
  return response.users;
}

export async function GetUser(id: string, token: string) {
  const response = await apiRequest<{ user: Account }>(
    `/administrator/accounts/user/${id}`,
    { token },
  );
  return response.user;
}

export function CreateUser(data: UserFormData, token: string) {
  return apiRequest("/administrator/accounts/user", {
    method: "POST",
    body: data,
    token,
  });
}

export function UpdateUser(id: number, data: UserFormData, token: string) {
  return apiRequest("/administrator/accounts/user", {
    method: "PUT",
    body: { id, ...data },
    token,
  });
}

export function DeleteUser(id: number, token: string) {
  return apiRequest("/administrator/accounts/user", {
    method: "DELETE",
    body: { id },
    token,
  });
}
