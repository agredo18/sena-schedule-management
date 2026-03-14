const axios = require('axios');

async function testCreateHorario() {
    try {
        // 1. Obtener token de admin
        const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
            login: 'admin',
            password: 'admin123'
        });
        const token = loginRes.data.data.token;
        console.log("Token obtenido");

        // 2. Crear horario
        const horarioRes = await axios.post('http://localhost:3002/api/horarios', {
            id_curso: 1, // asumiendo que el curso 1 existe
            id_ambiente: 1, // asumiendo que el ambiente 1 existe
            dia: 'Lunes',
            hora_inicio: '08:00',
            hora_fin: '10:00'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log("HORARIO CREADO EXITOSAMENTE:", horarioRes.data);
    } catch (error) {
        if (error.response) {
            console.error("ERROR DE API (Horarios):", error.response.status, error.response.data);
        } else {
            console.error("ERROR:", error.message);
        }
    }
}

testCreateHorario();
