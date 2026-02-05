export type UserSearchResult = {
  id: string;
  email: string;
  roles?: string[];
};

import api from "./apiClient";

export async function searchUsers(q: string): Promise<UserSearchResult[]> {
  try {
    const res = await api.get("/api/v1/users/search", { params: { search: q } });
    const json = res.data;
    const users = Array.isArray(json?.result) ? json.result : [];
    return users as UserSearchResult[];
  } catch (err) {
    console.error("searchUsers error:", err);
    throw err;
  }
}


