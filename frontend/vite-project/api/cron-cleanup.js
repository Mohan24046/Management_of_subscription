import { env } from "node:process";

const API_BASE_URL = (
  env.VITE_API_BASE_URL ||
  "https://management-of-subscription.onrender.com"
).replace(/\/+$/, "");

export async function GET() {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/api/subscriptions/`, {
      cache: "no-store",
    });
  } catch (error) {
    console.error("Scheduled subscription cleanup request failed.", error);
    return Response.json(
      { error: "Could not reach the subscriptions API." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error(
      `Scheduled subscription cleanup returned HTTP ${response.status}.`,
    );
    return Response.json(
      { error: "The subscriptions API rejected the cleanup request." },
      { status: 502 },
    );
  }

  await response.body?.cancel();
  return Response.json({ status: "cleanup_triggered" });
}
