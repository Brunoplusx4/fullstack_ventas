const mysql = require('mysql2/promise');

async function alterDb() {
    try {
        const pool = mysql.createPool({
            host: '127.0.0.1',
            user: 'root',
            password:'',
            database:'ventas_db',
        });
        
        console.log('Modifying table...');
        await pool.query('ALTER TABLE distritos ADD COLUMN supervisor VARCHAR(255) DEFAULT NULL');
        console.log('Column added successfully!');
        
        process.exit(0);
    } catch (e) {
        if (e.code === 'ER_DUP_FIELDNAME') {
            console.log('Column already exists.');
            process.exit(0);
        } else {
            console.error('Error:', e);
            process.exit(1);
        }
    }
}

alterDb();
