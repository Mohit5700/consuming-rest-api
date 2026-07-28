export default async function postData(url, data) {
  try {
    const response = await fetch(url, {
      // 1. Specify the HTTP method (defaults to GET if omitted)
      method: "POST",

      // 2. Inform the server that the incoming payload body is formatted as JSON
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      // 3. Finally, we need to include the data that we want to send to the API.
      //    We use JSON.stringify to convert the data to a JSON string.
      //    This is necessary because the fetch request only accepts strings and not JSON objects
      body: JSON.stringify(data),
    });

    // 🛑 Check for HTTP status codes outside the 200-299 range (e.g., 400 Bad Request, 500 Error)
    if (!response.ok) {
      throw new Error(
        `POST Request Failed! Status: ${response.status} ${response.statusText}`,
      );
    }

    // Parse the newly created resource returned by the server (including its auto-generated ID)
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("POST Request Error:", error.message);
    throw error; // Re-throw to allow caller components to handle UI states
  }
}
