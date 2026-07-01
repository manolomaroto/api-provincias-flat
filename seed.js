const sequelize = require('./config/database');
const Provincia = require('./models/provincia');

const provinciasData = [
    {id: 1, nombre: 'Álava', capital: 'Vitoria-Gasteiz', comunidad_autonoma: 'País Vasco' , poblacion: 331549, superficie: 3214 , idiomas: ['Español', 'Vasco'], limites: ['Burgos', 'La Rioja', 'Navarra']},
    {id: 2, nombre: 'Albacete', capital: 'Albacete', comunidad_autonoma: 'Castilla-La Mancha' , poblacion: 388167, superficie: 14915, idiomas: ['Español'], limites: ['Cuenca', 'Ciudad Real', 'Jaén', 'Murcia', 'Valencia']  },
    {id: 3, nombre: 'Alicante', capital: 'Alicante', comunidad_autonoma: 'Comunidad Valenciana' , poblacion: 1836456, superficie: 5816, idiomas: ['Español', 'Valenciano'], limites: ['Valencia', 'Murcia']  },
    {id: 4, nombre: 'Almería', capital: 'Almería', comunidad_autonoma: 'Andalucía' , poblacion: 727945, superficie: 8775, idiomas: ['Español'], limites: ['Granada', 'Murcia']  },
    {id: 5, nombre: 'Asturias', capital: 'Oviedo', comunidad_autonoma: 'Principado de Asturias' , poblacion: 1022800, superficie: 10604, idiomas: ['Español', 'Asturiano'], limites: ['León', 'Cantabria', 'Lugo'] },
    {id: 6, nombre: 'Ávila', capital: 'Ávila', comunidad_autonoma: 'Castilla y León' , poblacion: 158265, superficie: 8042, idiomas: ['Español'], limites: ['Salamanca', 'Valladolid', 'Segovia', 'Madrid', 'Toledo', 'Cáceres'] },
    {id: 7, nombre: 'Badajoz', capital: 'Badajoz', comunidad_autonoma: 'Extremadura' , poblacion: 672137, superficie: 21058, idiomas: ['Español'], limites: ['Cáceres', 'Huelva', 'Sevilla', 'Badajoz'] },
    {id: 8, nombre: 'Barcelona', capital: 'Barcelona', comunidad_autonoma: 'Cataluña' , poblacion: 5574873, superficie: 7728, idiomas: ['Español', 'Catalán'], limites: ['Girona', 'Lleida', 'Tarragona'] },
    {id: 9, nombre: 'Burgos', capital: 'Burgos', comunidad_autonoma: 'Castilla y León' , poblacion: 356958, superficie: 14122, idiomas: ['Español'], limites: ['Álava', 'La Rioja', 'Soria', 'Palencia', 'Valladolid', 'Segovia', 'Cantabria'] },
    {id: 10, nombre: 'Cáceres', capital: 'Cáceres', comunidad_autonoma: 'Extremadura' , poblacion: 394151, superficie: 19853, idiomas: ['Español'], limites: ['Badajoz', 'Salamanca', 'Ávila', 'Toledo'] },
    {id: 11, nombre: 'Cádiz', capital: 'Cádiz', comunidad_autonoma: 'Andalucía' , poblacion: 1240144, superficie: 7447, idiomas: ['Español'], limites: ['Sevilla', 'Málaga'] },
    {id: 12, nombre: 'Cantabria', capital: 'Santander', comunidad_autonoma: 'Cantabria' , poblacion: 581078, superficie: 5321, idiomas: ['Español'], limites: ['Asturias', 'Burgos', 'Vizcaya'] },
    {id: 13, nombre: 'Castellón', capital: 'Castellón de la Plana', comunidad_autonoma: 'Comunidad Valenciana' , poblacion: 579962, superficie: 6616, idiomas: ['Español', 'Valenciano'], limites: ['Valencia', 'Teruel'] },
    {id: 14, nombre: 'Ciudad Real', capital: 'Ciudad Real', comunidad_autonoma: 'Castilla-La Mancha' , poblacion: 495045, superficie: 19531, idiomas: ['Español'], limites: ['Toledo', 'Cuenca', 'Albacete', 'Jaén', 'Córdoba', 'Badajoz'] },
    {id: 15, nombre: 'Córdoba', capital: 'Córdoba', comunidad_autonoma: 'Andalucía' , poblacion: 781451, superficie: 13886, idiomas: ['Español'], limites: ['Jaén', 'Ciudad Real', 'Sevilla', 'Málaga', 'Granada'] },
    {id: 16, nombre: 'Cuenca', capital: 'Cuenca', comunidad_autonoma: 'Castilla-La Mancha' , poblacion: 196139, superficie: 17144, idiomas: ['Español'], limites: ['Guadalajara', 'Toledo', 'Ciudad Real', 'Albacete', 'Valencia', 'Teruel'] },
    {id: 17, nombre: 'Girona', capital: 'Girona', comunidad_autonoma: 'Cataluña' , poblacion: 771044, superficie: 5908, idiomas: ['Español', 'Catalán'], limites: ['Barcelona', 'Lleida'] },
    {id: 18, nombre: 'Granada', capital: 'Granada', comunidad_autonoma: 'Andalucía' , poblacion: 914678, superficie: 12648, idiomas: ['Español'], limites: ['Almería', 'Jaén', 'Málaga', 'Córdoba'] },
    {id: 19, nombre: 'Guadalajara', capital: 'Guadalajara', comunidad_autonoma: 'Castilla-La Mancha' , poblacion: 257723, superficie: 12249, idiomas: ['Español'], limites: ['Madrid', 'Cuenca', 'Teruel', 'Soria', 'Segovia'] },
    {id: 20, nombre: 'Guipúzcoa', capital: 'San Sebastián', comunidad_autonoma: 'País Vasco' , poblacion: 720592, superficie: 1981, idiomas: ['Español', 'Vasco'], limites: ['Vizcaya', 'Navarra'] },
    {id: 21, nombre: 'Huelva', capital: 'Huelva', comunidad_autonoma: 'Andalucía' , poblacion: 521870, superficie: 10558, idiomas: ['Español'], limites: ['Sevilla', 'Badajoz'] },
    {id: 22, nombre: 'Huesca', capital: 'Huesca', comunidad_autonoma: 'Aragón' , poblacion: 220461, superficie: 15623, idiomas: ['Español'], limites: ['Zaragoza', 'Lleida', 'Teruel'] },
    {id: 23, nombre: 'Islas Baleares', capital: 'Palma de Mallorca', comunidad_autonoma: 'Islas Baleares' , poblacion: 1180540, superficie: 4992, idiomas: ['Español', 'Catalán'], limites: [] },
    {id: 24, nombre: 'Jaén', capital: 'Jaén', comunidad_autonoma: 'Andalucía' , poblacion: 631381, superficie: 13819, idiomas: ['Español'], limites: ['Granada', 'Córdoba', 'Ciudad Real', 'Albacete'] },
    {id: 25, nombre: 'La Coruña', capital: 'La Coruña', comunidad_autonoma: 'Galicia' , poblacion: 1143229, superficie: 7985, idiomas: ['Español', 'Gallego'], limites: ['Lugo', 'Pontevedra'] },
    {id: 26, nombre: 'La Rioja', capital: 'Logroño', comunidad_autonoma: 'La Rioja' , poblacion: 316798, superficie: 5045, idiomas: ['Español'], limites: ['Álava', 'Navarra', 'Burgos'] },
    {id: 27, nombre: 'Las Palmas', capital: 'Las Palmas de Gran Canaria', comunidad_autonoma: 'Islas Canarias' , poblacion: 1097817, superficie: 4014, idiomas: ['Español'], limites: [] },
    {id: 28, nombre: 'León', capital: 'León', comunidad_autonoma: 'Castilla y León' , poblacion: 463746, superficie: 15581, idiomas: ['Español'], limites: ['Asturias', 'Palencia', 'Burgos', 'Zamora', 'Orense'] },
    {id: 29, nombre: 'Lleida', capital: 'Lleida', comunidad_autonoma: 'Cataluña' , poblacion: 438517, superficie: 12450, idiomas: ['Español', 'Catalán'], limites: ['Huesca', 'Girona', 'Barcelona', 'Tarragona'] },
    {id: 30, nombre: 'Lugo', capital: 'Lugo', comunidad_autonoma: 'Galicia' , poblacion: 329587, superficie: 9820, idiomas: ['Español', 'Gallego'], limites: ['La Coruña', 'Orense', 'Asturias'] },
    {id: 31, nombre: 'Madrid', capital: 'Madrid', comunidad_autonoma: 'Comunidad de Madrid' , poblacion: 6663394, superficie: 8028, idiomas: ['Español'], limites: ['Segovia', 'Guadalajara', 'Toledo', 'Ávila', 'Cuenca'] },
    {id: 32, nombre: 'Málaga', capital: 'Málaga', comunidad_autonoma: 'Andalucía' , poblacion: 1683055, superficie: 7308, idiomas: ['Español'], limites: ['Sevilla', 'Córdoba', 'Granada'] },
    {id: 33, nombre: 'Murcia', capital: 'Murcia', comunidad_autonoma: 'Región de Murcia' , poblacion: 1493057, superficie: 11314, idiomas: ['Español'], limites: ['Alicante', 'Albacete', 'Granada', 'Almería'] },
    {id: 34, nombre: 'Navarra', capital: 'Pamplona', comunidad_autonoma: 'Comunidad Foral de Navarra' , poblacion: 661197, superficie: 10391, idiomas: ['Español', 'Vasco'], limites: ['La Rioja', 'Guipúzcoa', 'Huesca'] },
    {id: 35, nombre: 'Orense', capital: 'Orense', comunidad_autonoma: 'Galicia' , poblacion: 315634, superficie: 7205, idiomas: ['Español', 'Gallego'], limites: ['Lugo', 'León', 'Pontevedra'] },
    {id: 36, nombre: 'Palencia', capital: 'Palencia', comunidad_autonoma: 'Castilla y León' , poblacion: 160321, superficie: 8059, idiomas: ['Español'], limites: ['León', 'Valladolid', 'Burgos'] },
    {id: 37, nombre: 'Pontevedra', capital: 'Pontevedra', comunidad_autonoma: 'Galicia' , poblacion: 943223, superficie: 4496, idiomas: ['Español', 'Gallego'], limites: ['La Coruña', 'Orense'] },
    {id: 38, nombre: 'Salamanca', capital: 'Salamanca', comunidad_autonoma: 'Castilla y León' , poblacion: 331473, superficie: 12349, idiomas: ['Español'], limites: ['Zamora', 'Valladolid', 'Ávila', 'Cáceres'] },
    {id: 39, nombre: 'Santa Cruz de Tenerife', capital: 'Santa Cruz de Tenerife', comunidad_autonoma: 'Islas Canarias' , poblacion: 1049297, superficie: 3384, idiomas: ['Español'], limites: [] },
    {id: 40, nombre: 'Segovia', capital: 'Segovia', comunidad_autonoma: 'Castilla y León' , poblacion: 153758, superficie: 6920, idiomas: ['Español'], limites: ['Madrid', 'Ávila', 'Burgos'] },
    {id: 41, nombre: 'Sevilla', capital: 'Sevilla', comunidad_autonoma: 'Andalucía' , poblacion: 1945156, superficie: 14036, idiomas: ['Español'], limites: ['Huelva', 'Córdoba', 'Málaga', 'Cádiz'] },
    {id: 42, nombre: 'Soria', capital: 'Soria', comunidad_autonoma: 'Castilla y León' , poblacion: 88835, superficie: 10628, idiomas: ['Español'], limites: ['Burgos', 'La Rioja', 'Zaragoza', 'Guadalajara', 'Segovia'] },
    {id: 43, nombre: 'Tarragona', capital: 'Tarragona', comunidad_autonoma: 'Cataluña' , poblacion: 804291, superficie: 6308, idiomas: ['Español', 'Catalán'], limites: ['Lleida', 'Barcelona'] },
    {id: 44, nombre: 'Teruel', capital: 'Teruel', comunidad_autonoma: 'Aragón' , poblacion: 134572, superficie: 14953, idiomas: ['Español'], limites: ['Zaragoza', 'Guadalajara', 'Cuenca', 'Castellón', 'Valencia', 'Tarragona', 'Huesca'] },
    {id: 45, nombre: 'Toledo', capital: 'Toledo', comunidad_autonoma: 'Castilla-La Mancha' , poblacion: 705516, superficie: 15371, idiomas: ['Español'], limites: ['Madrid', 'Guadalajara', 'Cuenca', 'Ciudad Real', 'Badajoz', 'Cáceres'] },
    {id: 46, nombre: 'Valencia', capital: 'Valencia', comunidad_autonoma: 'Comunidad Valenciana' , poblacion: 2548505, superficie: 7914, idiomas: ['Español', 'Valenciano'], limites: ['Castellón', 'Teruel', 'Cuenca', 'Alicante'] },
    {id: 47, nombre: 'Valladolid', capital: 'Valladolid', comunidad_autonoma: 'Castilla y León' , poblacion: 521661, superficie: 8116, idiomas: ['Español'], limites: ['Palencia', 'León', 'Salamanca', 'Ávila', 'Segovia', 'Burgos'] },
    {id: 48, nombre: 'Vizcaya', capital: 'Bilbao', comunidad_autonoma: 'País Vasco' , poblacion: 1154051, superficie: 2228, idiomas: ['Español', 'Vasco'], limites: ['Álava', 'Guipúzcoa'] },
    {id: 49, nombre: 'Zamora', capital: 'Zamora', comunidad_autonoma: 'Castilla y León' , poblacion: 172870, superficie: 10556, idiomas: ['Español'], limites: ['León', 'Salamanca', 'Valladolid', 'Ourense'] },
    {id: 50, nombre: 'Zaragoza', capital: 'Zaragoza', comunidad_autonoma: 'Aragón' , poblacion: 972528, superficie: 17280, idiomas: ['Español'], limites: ['Huesca', 'Teruel', 'Guadalajara', 'Soria', 'La Rioja', 'Navarra'] }
];

async function seed() {
    try {
        await sequelize.sync({ force: true }); // Esto eliminará y recreará las tablas
        await Provincia.bulkCreate(provinciasData);
        console.log('Datos de provincias insertados correctamente.');
        process.exit(0); // Salir del proceso después de insertar los datos


    } catch (error) {
        console.error('Error al insertar los datos de provincias:', error);
        process.exit(1); // Salir con un código de error
    }
}

seed();