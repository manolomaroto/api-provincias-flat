const { obtenerProvincias, obtenerProvinciaPorId, findProvinciaByName, addProvincia, updateProvincia, deleteProvincia } = require('../services/provinciaService');

// Controlador para obtener todas las provincias
const obtenerDatos = async (req, res) => {
  try {
    const provincias = await obtenerProvincias();
    res.json(provincias);
  } catch (error) {
    console.error('Error al obtener las provincias:', error);
    res.status(500).json({ error: 'Error al obtener las provincias' });
  }
};

const obtenerDatoPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const provincia = await obtenerProvinciaPorId(id);
    if (provincia) {
      res.json(provincia);
    } else {
      res.status(404).json({ error: 'Provincia no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener la provincia:', error);
    res.status(500).json({ error: 'Error al obtener la provincia' });
  }
};

const addData = async (req, res) => {
  try {
        const { nombre } = req.body;
        const existente = await findProvinciaByName(nombre);

        if (existente) {
            return res.status(409).json({
                error: 'Ya existe una provincia con ese nombre'
            });
        }
    const { comunidad_autonoma, capital, poblacion, superficie } = req.body;
    const nuevaProvincia = await addProvincia({
      nombre,
      comunidad_autonoma,
      capital,
      poblacion,
      superficie
    });
    res.status(201).json(nuevaProvincia);
  } catch (error) {
    console.error('Error al agregar la provincia:', error);
    res.status(500).json({ error: 'Error al agregar la provincia' });
  }
};

  const updateData = async (req, res) => {
    const { id } = req.params;
    const { nombre, comunidad_autonoma, capital, poblacion, superficie } = req.body;

    try {
        const provinciaExistente = await obtenerProvinciaPorId(id);
        if (!provinciaExistente) {
            return res.status(404).json({ error: 'Provincia no encontrada' });
        }

        const provinciaActualizada = await updateProvincia(id, {
            nombre,
            comunidad_autonoma,
            capital,
            poblacion,
            superficie
        });

        res.json(provinciaActualizada);
    } catch (error) {
        console.error('Error al actualizar la provincia:', error);
        res.status(500).json({ error: 'Error al actualizar la provincia' });
    }
};

const deleteData = async (req, res) => {
    const { id } = req.params;
    try {
        const eliminado = await deleteProvincia(id);
        if (eliminado) {
            res.json({ message: 'Provincia eliminada correctamente' });
        } else {
            res.status(404).json({ error: 'Provincia no encontrada' });
        }
    } catch (error) {
        console.error('Error al eliminar la provincia:', error);
        res.status(500).json({ error: 'Error al eliminar la provincia' });
    }
};

module.exports = {
    obtenerDatos,
    obtenerDatoPorId,
    addData,
    updateData,
    deleteData
};