const provincias = require('../models/provincia');

// Servicio para obtener todas las provincias
const obtenerProvincias = async () => {
    return provincias.findAll();
}

const obtenerProvinciaPorId = async (id) => {
    return provincias.findByPk(id);
}

const addProvincia = async (provinciaData) => {
    return provincias.create(provinciaData);
}

const findProvinciaByName = async (nombre) => {
    return provincias.findOne({ where: { nombre } });
}

const updateProvincia = async (id, provinciaData) => {
    const provincia = await provincias.findByPk(id);
    if (provincia) {
        return provincia.update(provinciaData);
    }
    return null;
}

const deleteProvincia = async (id) => {
    const provincia = await provincias.findByPk(id);
    if (provincia) {
        await provincia.destroy();
        return true;
    }
    return false;
}

module.exports = {
    obtenerProvincias,
    obtenerProvinciaPorId,
    addProvincia,
    findProvinciaByName,
    updateProvincia,
    deleteProvincia
};