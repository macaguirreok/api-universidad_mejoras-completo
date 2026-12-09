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


export const postInscripcion = async (req, res) => {
    try {
        const { id_alumno, id_materia, fecha, anio_cursada } = req.body;

        const [resultado] = await connection.query(`
            INSERT INTO inscripciones
            (id_alumno, id_materia, fecha, anio_cursada)
            VALUES (?, ?, ?, ?)
        `, [id_alumno, id_materia, fecha, anio_cursada]);

        res.status(201).json({
            mensaje: "Inscripción creada correctamente",
            id_inscripcion: resultado.insertId
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al crear la inscripción",
            error: error.message
        });
    }
};


export const deleteInscripcion = async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await connection.query(`
            DELETE FROM inscripciones
            WHERE id_inscripcion = ?
        `, [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Inscripción no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Inscripción eliminada correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar la inscripción",
            error: error.message
        });
    }
};


export const putInscripcion = async (req, res) => {
    try {
        const { id } = req.params;
        const { id_alumno, id_materia, fecha, anio_cursada } = req.body;

        const [resultado] = await connection.query(`
            UPDATE inscripciones
            SET
                id_alumno = ?,
                id_materia = ?,
                fecha = ?,
                anio_cursada = ?
            WHERE id_inscripcion = ?
        `, [id_alumno, id_materia, fecha, anio_cursada, id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Inscripción no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Inscripción actualizada correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar la inscripción",
            error: error.message
        });
    }
};