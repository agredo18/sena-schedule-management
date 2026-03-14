const mysql = require('mysql2/promise');

async function checkUsers() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'proyecto_formativo_db'
    });

    try {
        const [rows] = await connection.execute('SELECT c.login, r.nombre as rol, u.estado FROM credenciales c JOIN roles r ON c.rol = r.id_rol JOIN usuarios u ON c.usuario = u.id_usuario');
        console.log("USUARIOS ENCONTRADOS:");
        console.table(rows);
    } catch (error) {
        console.error("Error consultando BD:", error.message);
    } finally {
        await connection.end();
    }
}

checkUsers();
