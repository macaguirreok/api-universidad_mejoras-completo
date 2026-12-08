import connection from "../database.js";

export const getAllInscripciones = async (req, res) => {
    try {
        const [inscripciones] = await connection.query(`
            SELECT
                i.id_inscripcion,
                a.nombre AS alumno,
                m.nombre AS materia,
                i.fecha,
                i.anio_cursada
            FROM inscripciones i
            INNER JOIN alumnos a
                ON i.id_alumno = a.id_alumno
            INNER JOIN materias m
                ON i.id_materia = m.id_materia
        `);

        res.status(200).json(inscripciones);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener las inscripciones",
            error: error.message
        });
    }
};


export const getOneInscripcion = async (req, res) => {
    try {
        const { id } = req.params;

        const [inscripciones] = await connection.query(`
            SELECT
                i.id_inscripcion,
                a.nombre AS alumno,
                m.nombre AS materia,
                i.fecha,
                i.anio_cursada
            FROM inscripciones i
            INNER JOIN alumnos a
                ON i.id_alumno = a.id_alumno
            INNER JOIN materias m
                ON i.id_materia = m.id_materia
            WHERE i.id_inscripcion = ?
        `, [id]);

        if (inscripciones.length === 0) {
            return res.status(404).json({
                mensaje: "Inscripción no encontrada"
            });
        }

        res.status(200).json(inscripciones[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener la inscripción",
            error: error.message
        });
    }
};