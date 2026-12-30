import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function isAdminAuthenticated() {
  try {
    const token = (await cookies()).get("admin_token")?.value;
    const secret = process.env.AUTH_SECRET;

    if (!token || !secret) return false;

    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );

    return payload.role === "admin";
  } catch {
    return false;
  }
}