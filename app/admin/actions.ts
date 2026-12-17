"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ADMIN_COOKIE, ADMIN_MAX_AGE, adminConfigured, sessionToken, sessionValid } from "@/lib/admin-session";
import { authState, checkPassword, savePassword } from "@/lib/desk-password";

function setSession(token: string) {
  return cookies().then((jar) => {
    jar.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_MAX_AGE,
    });
  });
}

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const state = await authState();
  if (!(await checkPassword(password, state))) redirect("/admin/?error=1");

  await setSession(sessionToken(state.generation));
  redirect("/admin/");
}

export async function logout() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  redirect("/admin/");
}

export async function changePassword(formData: FormData) {
  const jar = await cookies();
  const state = await authState();
  if (!adminConfigured() || !sessionValid(jar.get(ADMIN_COOKIE)?.value, state.generation)) {
    redirect("/admin/");
  }

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (next.length < 10 || next.length > 200) redirect("/admin/?notice=short");
  if (next !== confirm) redirect("/admin/?notice=mismatch");
  if (!(await checkPassword(current, state))) redirect("/admin/?notice=wrong");

  const saved = await savePassword(next);
  if (!saved) redirect("/admin/?notice=failed");

  const updated = await authState();
  await setSession(sessionToken(updated.generation));
  redirect("/admin/?notice=saved");
}
