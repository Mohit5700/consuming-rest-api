export default async function updateData(url, id, data) {
  try {
    url = `${url}/${id}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    // 🛑 Check if HTTP status is outside the success range (200-299)
    if (!response.ok) {
      throw new Error(
        `PUT Request Failed! Status: ${response.status} ${response.statusText}`,
      );
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error", error);
  }
}
