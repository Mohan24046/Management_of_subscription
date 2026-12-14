
const DEFAULT_API_BASE_URL = import.meta.env.PROD
    ? "https://management-of-subscription.onrender.com"
    : "http://127.0.0.1:8000";
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(
    /\/+$/,
    "",
);
const SUBSCRIPTIONS_URL = `${API_BASE_URL}/api/subscriptions/`;

async function readResponse(response) {
    const body = await response.text();
    let data;

    try {
        data = body ? JSON.parse(body) : null;
    } catch {
        throw new Error(`Backend returned an invalid response (${response.status}).`);
    }

    if (!response.ok) {
        const detail = data && typeof data === "object" ? data.detail : null;
        throw new Error(
            typeof detail === "string"
                ? detail
                : `Request failed with status ${response.status}.`
        );
    }

    return data;
}

export async function getSubscriptions() {
    const response = await fetch(SUBSCRIPTIONS_URL);
    return readResponse(response);
}

export async function addSubscription(subscriptionData) {
    const response = await fetch(SUBSCRIPTIONS_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(subscriptionData),
    });

    return readResponse(response);
}
