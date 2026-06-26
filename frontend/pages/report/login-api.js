const baseUrl = 'http://localhost:5000';

export async function getuser(id,name) {
    try {
        const response = await fetch(`${baseUrl}/user/?id=${id}&name=${name}`, {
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
        console.error('Get user error:', error);
        throw error;
    }
}

export async function getuserbyid(id) {
    try {
        const response = await fetch(`${baseUrl}/user/${id}`, {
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
        console.error('Get user by id error:', error);
        throw error;
    }
}

export async function createUser() {
    try {
        const response = await fetch(`${baseUrl}/user`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Get user by email error:', error);
        throw error;
    }
}

export async function updateuser(id, data) {
    try {
        const response = await fetch(`${baseUrl}/user/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Update user error:', error);
        throw error;
    }
}


export async function deleteuser(id) {
    try {
        const response = await fetch(`${baseUrl}/user/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Delete user error:', error);
        throw error;
    }
}
