const baseUrl = 'http://localhost:5000';

export async function getReportByName(username) {
    try {
        const response = await fetch(`${baseUrl}/report/${username}`, {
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
        console.error('Get reports error:', error);
        throw error;
    }
}


export async function getReportByUserId(id) {
    try {
        const response = await fetch(`${baseUrl}/report/${id}`, {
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
        console.error('Get report by id error:', error);
        throw error;
    }
}

