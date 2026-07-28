export default async function getData(URL) {
  try {
    const response = await fetch(URL);

    // 🛑 Check if HTTP status is in the 200-299 range
    if (!response.ok)
      throw new Error(
        `Failed to fetch data: ${response.status} ${response.statusText}`,
      );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("GET Request Error:", error.message);
    throw error; // Re-throw so the caller can handle UI loading/error states
  }
}
