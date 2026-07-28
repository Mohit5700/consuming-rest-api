export default async function deleteData(url, id) {
  try {
    url = `${url}/${id}`;
    const response = await fetch(url, { method: "DELETE" });

    // 🛑 Check if HTTP status is in the success range (200-299)
    if (!response.ok) {
      throw new Error(
        `DELETE Request Failed! Status: ${response.status} ${response.statusText}`,
      );
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
}
