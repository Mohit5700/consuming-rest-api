export default async function patchData(url, id, data) {
  try {
    url = `${url}/${id}`;
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(
        `Patch Request Failed: ${response.status} : ${response.statusText}`, // ✅
      );
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
}
