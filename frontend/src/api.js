const BASE_URL = "http://127.0.0.1:8000";

export async function signupUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.detail || "Signup failed");
  }

  return data;
}

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.detail || "Login failed");
  }

  return data;
}

export async function fetchAgents() {
  try {
    const res = await fetch(`${BASE_URL}/agent`);
    return await res.json();
  } catch (error) {
    console.error("Fetch agents error:", error);
    return [];
  }
}

export async function sendAudio(audioBlob, agentId) {
  try {
    const formData = new FormData();
    formData.append("audio", audioBlob);
    formData.append("agent_id", agentId);

    const res = await fetch(`${BASE_URL}/voice/talk`, {
      method: "POST",
      body: formData,
    });

    return await res.json();
  } catch (error) {
    console.error("Send audio error:", error);
    return { error: "Audio request failed" };
  }
}
