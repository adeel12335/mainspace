export type SubmitResult = { ok: true } | { ok: false; error: string };

const FALLBACK = "Something went wrong on our side. Please try again.";

export async function submitInquiry(body: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/inquiries/", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: unknown } | null;
    if (response.ok && data?.ok === true) return { ok: true };
    const error = typeof data?.error === "string" && data.error.trim() ? data.error : FALLBACK;
    return { ok: false, error };
  } catch {
    return { ok: false, error: FALLBACK };
  }
}
