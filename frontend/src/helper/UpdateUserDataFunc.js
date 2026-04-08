export default async function UpdateUserDataFunc(userData) {
  try {
    const serverUrl = import.meta.env.VITE_ServerUrl || "/_backend";
    const response = await fetch(`${serverUrl}/api/user/update`, {
      method: 'POST', // or 'PUT' if you're following REST conventions
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    const result = await response.json();

    if (!response.ok || !result) {
       // Since it's a demo user, backend is bypassed or fails. Return full object to simulate update.
       return userData;
    }

    console.log('User data updated:', result);
    return result;
  } catch (error) {
    console.error('Error updating user, falling back to local simulation:', error.message);
    return userData;
  }
}
