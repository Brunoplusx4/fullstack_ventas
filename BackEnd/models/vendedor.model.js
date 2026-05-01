const db = require('../config/db');

const obtenerVendedores = async (search = '') => {
    const [rows] = await db.query(
        `SELECT v.id_ven, v.nom_ven, v.ape_ven, v.correo, d.nom_dis 
         FROM vendedores v 
         LEFT JOIN distritos d ON v.id_dis = d.id_dis
         WHERE v.nom_ven LIKE ? 
         OR v.ape_ven LIKE ? 
         OR v.correo LIKE ? 
         OR v.id_ven LIKE ?
         ORDER BY v.id_ven DESC`,
         [`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`]
    );
    return rows;
};

const insertarVendedor = async (nom_ven, ape_ven, correo, id_dis) => {
    const [result] = await db.query(
        `CALL sp_insertarVendedor(?, ?, ?, ?)`,
        [nom_ven, ape_ven, correo, id_dis]
    );
    return result;
};

const actualizarVendedor = async (id, nom_ven, ape_ven, correo, id_dis) => {
    const [result] = await db.query(
        `CALL sp_actualizarVendedor(?, ?, ?, ?, ?)`,
        [id, nom_ven, ape_ven, correo, id_dis]
    );
    return result;
};

const eliminarVendedor = async (id) => {
    const [result] = await db.query(
        `CALL sp_eliminarVendedor(?)`,
        [id]
    );
    return result;
};

module.exports = {
    obtenerVendedores,
    insertarVendedor,
    actualizarVendedor,
    eliminarVendedor
};
