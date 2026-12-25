import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function requireUser(role?: "customer" | "manager" | "admin") {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.isActive === false || (role && session.user.role !== role)) redirect("/unauthorized");
  return session.user;
}