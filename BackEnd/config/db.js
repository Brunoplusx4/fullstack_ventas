const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password:'',
    database:'ventas_db',

});

module.exports = pool;