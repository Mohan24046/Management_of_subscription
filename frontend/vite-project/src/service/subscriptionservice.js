
const API_URL = "http://127.0.0.1:8000/api/subscriptions/";

export async function getSubscriptions() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            const errorData = await response.json();
            console.error("GET Backend Error:", errorData);
            throw new Error("Failed to fetch subscriptions");
        }

        return await response.json();

    } catch (error) {
        console.error("GET API Error:", error);
        throw error;
    }
}

// POST: Save subscription into PostgreSQL
export async function addSubscription(subscriptionData) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(subscriptionData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("POST Backend Error:", errorData);
            throw new Error("Failed to save subscription");
        }

        return await response.json();

    } catch (error) {
        console.error("POST API Error:", error);
        throw error;
    }
}
