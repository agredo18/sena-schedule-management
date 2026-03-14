const bcrypt = require('bcryptjs');

async function generarHash() {
  const password = 'password123';
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  
  console.log('='.repeat(50));
  console.log('Password original:', password);
  console.log('Hash generado:', hash);
  console.log('='.repeat(50));
  console.log('\nCopia este hash y actualiza la base de datos');
}

generarHash();