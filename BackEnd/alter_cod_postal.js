const mysql = require('mysql2/promise');

async function alterDb() {
    try {
        const pool = mysql.createPool({
            host: '127.0.0.1',
            user: 'root',
            password:'',
            database:'ventas_db',
        });
        
        console.log('Modifying cod_postal column size...');
        await pool.query('ALTER TABLE distritos MODIFY cod_postal VARCHAR(20) NOT NULL');
        console.log('Column modified successfully!');
        
        process.exit(0);
    } catch (e) {
        console.error('Error:', e);
        process.exit(1);
    }
}

alterDb();
