const db = require('../config/db');

// Clave secreta para la encriptación
const SECRET_KEY = 'SenatiSecretKey2026';

// 🔍 Obtener distritos con paginación y búsqueda
const obtenerDistritos = async (page, limit, search) => {

    const offset = (page - 1) * limit;

    const [rows] = await db.query(
        `SELECT id_dis, nom_dis, cod_postal, 
                CAST(AES_DECRYPT(UNHEX(supervisor), ?) AS CHAR) as supervisor 
         FROM distritos
         WHERE nom_dis LIKE ?
         OR cod_postal LIKE ?
         OR id_dis LIKE ?
         ORDER BY id_dis DESC
         LIMIT ? OFFSET ?`,
        [SECRET_KEY, `%${search}%`, `%${search}%`, `%${search}%`, limit, offset]
    );

    const [total] = await db.query(
        `SELECT COUNT(*) as total FROM distritos
         WHERE nom_dis LIKE ?
         OR cod_postal LIKE ?
         OR id_dis LIKE ?`,
        [`%${search}%`, `%${search}%`, `%${search}%`]
    );

    return {
        data: rows,
        total: total[0].total
    };
};

// ➕ Crear un nuevo distrito
const insertarDistrito = async (nom_dis, cod_postal, supervisor) => {
    const [result] = await db.query(
        `CALL sp_insertarDistrito(?, ?, ?, ?)`,
        [nom_dis, cod_postal, supervisor, SECRET_KEY]
    );
    return result;
};

// ✏️ Actualizar un distrito
const actualizarDistrito = async (id, nom_dis, cod_postal, supervisor) => {
    const [result] = await db.query(
        `CALL sp_actualizarDistrito(?, ?, ?, ?, ?)`,
        [id, nom_dis, cod_postal, supervisor, SECRET_KEY]
    );
    return result;
};

// 🗑️ Eliminar un distrito
const eliminarDistrito = async (id) => {
    const [result] = await db.query(
        `CALL sp_eliminarDistrito(?)`,
        [id]
    );
    return result;
};

module.exports = {
    obtenerDistritos,
    insertarDistrito,
    actualizarDistrito,
    eliminarDistrito
};