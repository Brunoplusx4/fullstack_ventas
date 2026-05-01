const mysql = require('mysql2/promise');

async function seedData() {
    try {
        const pool = mysql.createPool({
            host: '127.0.0.1',
            user: 'root',
            password: '',
            database: 'ventas_db',
        });
        
        console.log('Insertando 25 registros de prueba en distritos...');
        
        const query = `
            INSERT INTO distritos (nom_dis, cod_postal) VALUES 
            ('Miraflores', '15074'),
            ('San Isidro', '15073'),
            ('Surco', '15038'),
            ('San Borja', '15036'),
            ('La Molina', '15024'),
            ('Barranco', '15063'),
            ('Magdalena del Mar', '15076'),
            ('Lince', '15046'),
            ('Jesús María', '15072'),
            ('Pueblo Libre', '15084'),
            ('San Miguel', '15088'),
            ('Los Olivos', '15301'),
            ('San Martín de Porres', '15102'),
            ('Comas', '15311'),
            ('Independencia', '15332'),
            ('Callao', '07001'),
            ('Bellavista', '07011'),
            ('La Perla', '07016'),
            ('Carmen de La Legua', '07031'),
            ('La Punta', '07021'),
            ('Chorrillos', '15064'),
            ('San Juan de Miraflores', '15801'),
            ('Villa El Salvador', '15831'),
            ('Villa María del Triunfo', '15816'),
            ('Lurín', '15823'),
            ('Pachacámac', '15828')
        `;
        
        await pool.query(query);
        console.log('¡Registros insertados correctamente!');
        
        process.exit(0);
    } catch (e) {
        console.error('Error insertando registros:', e);
        process.exit(1);
    }
}

seedData();
