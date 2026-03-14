const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

async function fixPasswords() {
    const pool = mysql.createPool({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'proyecto_formativo_db'
    });

    const users = [
        { login: 'admin', password: 'admin123' },
        { login: 'instructor1', password: 'instructor123' }
    ];

    for (const user of users) {
        const hash = await bcrypt.hash(user.password, 10);
        const [result] = await pool.query(
            'UPDATE credenciales SET password = ? WHERE login = ?',
            [hash, user.login]
        );
        console.log(`✅ ${user.login} -> rows actualizadas: ${result.affectedRows} | hash: ${hash}`);
    }

    // Verificación final
    const [rows] = await pool.query('SELECT login, password FROM credenciales WHERE login IN (?, ?)', ['admin', 'instructor1']);
    for (const row of rows) {
        const hashLen = row.password.length;
        console.log(`\n🔍 ${row.login}: largo del hash en DB = ${hashLen} (debe ser 60)`);
    }

    await pool.end();
    console.log('\n¡Proceso completado!');
}

fixPasswords().catch(console.error);
