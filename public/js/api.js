const PORT = 3000;
const API_URL = `http://localhost:${PORT}`;

export async function fetchData(endpoint) {
  try {
    const response = await fetch(`${API_URL}/${endpoint}`, {
      credentials: 'include', // This sends cookies with the request
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint} on client side:`, error);
    return [];
  }
}

export async function fetchTasksForCategory(slug) {
  try {
    const response = await fetch(`/tasks/${slug}`, {
      credentials: 'include', // voor cookie
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch tasks for category ${slug}`);
    }

    const tasks = await response.json();
    return tasks;
  } catch (error) {
    console.error(`Error fetching tasks for category ${slug}:`, error);
    return [];
  }
}

