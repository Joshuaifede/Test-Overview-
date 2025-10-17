const API_BASE_URL = "http://localhost:8000/api";

export const testConnection = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/test`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("API connection test failed:", error);
    throw error;
  }
};
