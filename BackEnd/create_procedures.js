const mysql = require('mysql2/promise');

async function createProcedures() {
    try {
        const pool = mysql.createPool({
            host: '127.0.0.1',
            user: 'root',
            password: '',
            database: 'ventas_db',
            multipleStatements: true
        });
        
        console.log('Creando Procedimientos Almacenados (Rutinas)...');
        
        const queries = [
            `DROP PROCEDURE IF EXISTS sp_insertarDistrito;`,
            `CREATE PROCEDURE sp_insertarDistrito(
                IN p_nom_dis VARCHAR(100), 
                IN p_cod_postal VARCHAR(20), 
                IN p_supervisor VARCHAR(255),
                IN p_secret_key VARCHAR(255)
            )
            BEGIN
                INSERT INTO distritos (nom_dis, cod_postal, supervisor) 
                VALUES (p_nom_dis, p_cod_postal, HEX(AES_ENCRYPT(p_supervisor, p_secret_key)));
            END;`,

            `DROP PROCEDURE IF EXISTS sp_actualizarDistrito;`,
            `CREATE PROCEDURE sp_actualizarDistrito(
                IN p_id_dis INT,
                IN p_nom_dis VARCHAR(100), 
                IN p_cod_postal VARCHAR(20), 
                IN p_supervisor VARCHAR(255),
                IN p_secret_key VARCHAR(255)
            )
            BEGIN
                UPDATE distritos 
                SET nom_dis = p_nom_dis, 
                    cod_postal = p_cod_postal, 
                    supervisor = HEX(AES_ENCRYPT(p_supervisor, p_secret_key))
                WHERE id_dis = p_id_dis;
            END;`,

            `DROP PROCEDURE IF EXISTS sp_eliminarDistrito;`,
            `CREATE PROCEDURE sp_eliminarDistrito(IN p_id_dis INT)
            BEGIN
                DELETE FROM distritos WHERE id_dis = p_id_dis;
            END;`,

            `DROP PROCEDURE IF EXISTS sp_insertarVendedor;`,
            `CREATE PROCEDURE sp_insertarVendedor(
                IN p_nom_ven VARCHAR(30), 
                IN p_ape_ven VARCHAR(30), 
                IN p_correo VARCHAR(35),
                IN p_id_dis INT
            )
            BEGIN
                INSERT INTO vendedores (nom_ven, ape_ven, correo, id_dis) 
                VALUES (p_nom_ven, p_ape_ven, p_correo, p_id_dis);
            END;`,

            `DROP PROCEDURE IF EXISTS sp_actualizarVendedor;`,
            `CREATE PROCEDURE sp_actualizarVendedor(
                IN p_id_ven INT,
                IN p_nom_ven VARCHAR(30), 
                IN p_ape_ven VARCHAR(30), 
                IN p_correo VARCHAR(35),
                IN p_id_dis INT
            )
            BEGIN
                UPDATE vendedores 
                SET nom_ven = p_nom_ven, 
                    ape_ven = p_ape_ven, 
                    correo = p_correo, 
                    id_dis = p_id_dis 
                WHERE id_ven = p_id_ven;
            END;`,

            `DROP PROCEDURE IF EXISTS sp_eliminarVendedor;`,
            `CREATE PROCEDURE sp_eliminarVendedor(IN p_id_ven INT)
            BEGIN
                DELETE FROM vendedores WHERE id_ven = p_id_ven;
            END;`
        ];

        for (let q of queries) {
            await pool.query(q);
        }
        
        console.log('¡Procedimientos creados correctamente!');
        process.exit(0);
    } catch (e) {
        console.error('Error creando procedimientos:', e);
        process.exit(1);
    }
}

createProcedures();
