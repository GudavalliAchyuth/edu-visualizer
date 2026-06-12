export async function askMentor(question) {
  const response = await fetch(
    "http://127.0.0.1:8000/mentor", // Updated port and route
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question,
      }),
    }
  );

  return response.json();
}