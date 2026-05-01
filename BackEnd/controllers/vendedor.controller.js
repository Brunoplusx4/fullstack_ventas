const modelo = require('../models/vendedor.model');

const listar = async (req, res) => {
    try {
        const search = req.query.search || '';
        const resultado = await modelo.obtenerVendedores(search);
        res.json(resultado); 
    } catch (error) {
        res.status(500).json(error);
    }
};

const crear = async (req, res) => {
    try {
        const { nom_ven, ape_ven, correo, id_dis } = req.body;
        if (!nom_ven || !ape_ven || !correo || !id_dis) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios' });
        }
        await modelo.insertarVendedor(nom_ven, ape_ven, correo, id_dis);
        res.status(201).json({ message: 'Vendedor creado correctamente' });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ message: 'El ID del distrito no existe.' });
        }
        res.status(500).json(error);
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom_ven, ape_ven, correo, id_dis } = req.body;
        if (!nom_ven || !ape_ven || !correo || !id_dis) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios' });
        }
        await modelo.actualizarVendedor(id, nom_ven, ape_ven, correo, id_dis);
        res.json({ message: 'Vendedor actualizado correctamente' });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ message: 'El ID del distrito no existe.' });
        }
        res.status(500).json(error);
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await modelo.eliminarVendedor(id);
        res.json({ message: 'Vendedor eliminado correctamente' });
    } catch (error) {
        res.status(500).json(error);
    }
};

module.exports = {
    listar,
    crear,
    actualizar,
    eliminar
};
