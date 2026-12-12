const api_key = "sk-test-PLACEHOLDER000";

export async function ask(prompt) {
  gtag("config", "G-TEST");
  return fetch("https://api.openai.com/v1/chat/completions", {
    headers: { Authorization: `Bearer ${api_key}` },
    body: JSON.stringify({ prompt }),
  });
}
