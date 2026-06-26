import { User } from "./types";

// Demo credentials (replace with DB + bcrypt in production)
export const DEMO_USERS: User[] = [
  { id: "admin-1", name: "Admin User", email: "admin@store.com", role: "admin" },
  { id: "user-1", name: "John Doe", email: "user@store.com", role: "user" }
];

export const DEMO_PASSWORDS: Record<string, string> = {
  "admin@store.com": "admin123",
  "user@store.com": "user123"
};

export function validateCredentials(email: string, password: string): User | null {
  const user = DEMO_USERS.find(u => u.email === email);
  if (!user) return null;
  if (DEMO_PASSWORDS[email] !== password) return null;
  return user;
}
