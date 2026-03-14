const axios = require('axios');

async function testLogin() {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/login', {
            login: 'admin',
            password: 'admin123'
        });
        console.log("LOGIN EXITOSO:", response.data);
    } catch (error) {
        if (error.response) {
            console.error("ERROR API:", error.response.status, error.response.data);
        } else {
            console.error("ERROR DE RED:", error.message);
        }
    }
}

testLogin();
