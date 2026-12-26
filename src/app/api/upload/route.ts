import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !["manager", "admin"].includes(session.user.role as string)) {
    return Response.json({ message: "Not allowed" }, { status: 401 });
  }
  const file = (await req.formData()).get("image");
  if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 4 * 1024 * 1024) {
    return Response.json({ message: "Choose an image under 4MB" }, { status: 400 });
  }
  const body = new FormData();
  body.set("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, { method: "POST", body });
  if (!res.ok) return Response.json({ message: "Upload failed" }, { status: 502 });
  return Response.json({ url: (await res.json()).data.url });
}