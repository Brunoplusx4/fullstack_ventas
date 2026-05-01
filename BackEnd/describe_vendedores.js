const mysql = require('mysql2/promise');

async function describeTable() {
    try {
        const pool = mysql.createPool({
            host: '127.0.0.1',
            user: 'root',
            password:'',
            database:'ventas_db',
        });
        
        const [rows] = await pool.query('DESCRIBE vendedores');
        console.log(JSON.stringify(rows, null, 2));
        
        process.exit(0);
    } catch (e) {
        console.error('Error:', e);
        process.exit(1);
    }
}

describeTable();
