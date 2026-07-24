const baseUrl = 'http://localhost:5000';

export async function getMissionsByOfficerName(officerName) {
    try {
        const url = officerName ? `${baseUrl}/messions?officerName=${encodeURIComponent(officerName)}` : `${baseUrl}/messions`;
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Get missions error:', error);
        throw error;
    }
}
