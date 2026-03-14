const mysql = require('mysql2/promise');
const fs = require('fs');

async function dumpUsers() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'proyecto_formativo_db'
    });

    try {
        const [rows] = await connection.execute('SELECT c.login, c.password, r.nombre as rol, u.estado FROM credenciales c JOIN roles r ON c.rol = r.id_rol JOIN usuarios u ON c.usuario = u.id_usuario');
        fs.writeFileSync('users_dump.json', JSON.stringify(rows, null, 2));
        console.log("Dump created");
    } catch (error) {
        console.error("Error", error);
    } finally {
        await connection.end();
    }
}

dumpUsers();
