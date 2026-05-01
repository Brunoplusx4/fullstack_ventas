const modelo = require('../models/distrito.model');

const listar = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        const resultado = await modelo.obtenerDistritos(page, limit, search);

        const totalPaginas = Math.ceil(resultado.total / limit);

        res.json({
            data: resultado.data,
            total: resultado.total,
            totalPaginas
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

const crear = async (req, res) => {
    try {
        const { nom_dis, cod_postal, supervisor } = req.body;
        if (!nom_dis || !cod_postal) {
            return res.status(400).json({ message: 'Nombre y código postal son requeridos' });
        }
        
        // Si no se envía supervisor, pasamos string vacío para que no falle la encriptación
        const sup = supervisor || ''; 
        
        await modelo.insertarDistrito(nom_dis, cod_postal, sup);
        res.status(201).json({ message: 'Distrito creado correctamente' });
    } catch (error) {
        res.status(500).json(error);
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom_dis, cod_postal, supervisor } = req.body;
        if (!nom_dis || !cod_postal) {
            return res.status(400).json({ message: 'Nombre y código postal son requeridos' });
        }
        const sup = supervisor || ''; 
        await modelo.actualizarDistrito(id, nom_dis, cod_postal, sup);
        res.json({ message: 'Distrito actualizado correctamente' });
    } catch (error) {
        res.status(500).json(error);
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await modelo.eliminarDistrito(id);
        res.json({ message: 'Distrito eliminado correctamente' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ message: 'No se puede eliminar porque este distrito tiene vendedores asignados.' });
        }
        res.status(500).json(error);
    }
};

module.exports = {
    listar,
    crear,
    actualizar,
    eliminar
};