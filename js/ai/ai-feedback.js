export async function requestAiFeedback(data) {
  const response = await fetch("http://localhost:3000/api/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Die KI konnte nicht erreicht werden.");
  }

  return result.feedback;
}
