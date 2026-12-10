import connection from "../database.js";

export const getNotas = async (req, res) => {

    try {

        const [notas] = await connection.query(
    `SELECT
        notas.id_nota,
        notas.id_inscripcion,
        inscripciones.id_alumno,
        inscripciones.id_materia,
        inscripciones.anio_cursada,
        alumnos.nombre AS alumno,
        materias.nombre AS materia,
        notas.nota,
        notas.fecha
    FROM notas
    INNER JOIN inscripciones
        ON notas.id_inscripcion = inscripciones.id_inscripcion
    INNER JOIN alumnos
        ON inscripciones.id_alumno = alumnos.id_alumno
    INNER JOIN materias
        ON inscripciones.id_materia = materias.id_materia`
);

        res.status(200).json(notas);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
};




export const getUnaNota = async (req, res) => {

    const idNota = req.params.id;

    //* Validación id numérico
    if (isNaN(idNota)) {
        return res.status(400).json({
            mensaje: "El id debe ser numérico"
        });
    }

    //* Validación id mayor a cero
    if (idNota < 1) {
        return res.status(400).json({
            mensaje: "El id debe ser mayor a cero"
        });
    }

    try {

        const [nota] = await connection.query(
    `SELECT
        notas.id_nota,
        notas.id_inscripcion,
        inscripciones.id_alumno,
        inscripciones.id_materia,
        inscripciones.anio_cursada,
        alumnos.nombre AS alumno,
        materias.nombre AS materia,
        notas.nota,
        notas.fecha
    FROM notas
    INNER JOIN inscripciones
        ON notas.id_inscripcion = inscripciones.id_inscripcion
    INNER JOIN alumnos
        ON inscripciones.id_alumno = alumnos.id_alumno
    INNER JOIN materias
        ON inscripciones.id_materia = materias.id_materia
    WHERE notas.id_nota = ?`,
    [idNota]
);

        if (nota.length === 0) {
            return res.status(404).json({
                mensaje: "No se encontró la nota"
            });
        }

        res.status(200).json(nota[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
};





export const postNota = async (req, res) => {
    const {
        id_alumno,
        id_materia,
        anio_cursada,
        nota,
        fecha
    } = req.body;

    // Validar los datos recibidos
    if (
        !Number.isInteger(Number(id_alumno)) ||
        Number(id_alumno) < 1 ||
        !Number.isInteger(Number(id_materia)) ||
        Number(id_materia) < 1 ||
        !Number.isInteger(Number(anio_cursada)) ||
        Number(anio_cursada) < 1 ||
        nota === undefined ||
        nota === null ||
        nota === "" ||
        !Number.isFinite(Number(nota)) ||
        Number(nota) < 1 ||
        Number(nota) > 10 ||
        !fecha
    ) {
        return res.status(400).json({
            mensaje: "Datos inválidos"
        });
    }

    try {
        // Buscar la inscripción correspondiente
        const [inscripciones] = await connection.query(
            `SELECT id_inscripcion
             FROM inscripciones
             WHERE id_alumno = ?
             AND id_materia = ?
             AND anio_cursada = ?`,
            [id_alumno, id_materia, anio_cursada]
        );

        // Comprobar si existe la inscripción
        if (inscripciones.length === 0) {
            return res.status(404).json({
                mensaje: "No existe una inscripción para ese alumno, materia y año."
            });
        }

        // Comprobar si hay inscripciones duplicadas
        //Igual.. en teoría esto lo resuelve la bd, no puede haber inscripciones duplicadas
        if (inscripciones.length > 1) {
            return res.status(409).json({
                mensaje: "Se encontraron varias inscripciones coincidentes."
            });
        }

        // Obtener el ID de la inscripción
        const id_inscripcion = inscripciones[0].id_inscripcion;

        // Crear la nota
        const [resultado] = await connection.query(
            `INSERT INTO notas (id_inscripcion, nota, fecha)
             VALUES (?, ?, ?)`,
            [id_inscripcion, nota, fecha]
        );

        res.status(201).json({
            mensaje: "Nota creada correctamente",
            id_nota: resultado.insertId,
            id_inscripcion,
            nota,
            fecha
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
};


export const putNota = async (req, res) => {

    const idNota = req.params.id;

    const {
        id_alumno,
        id_materia,
        anio_cursada,
        nota,
        fecha
    } = req.body;

    // Validar los datos recibidos
    if (
        !Number.isInteger(Number(idNota)) ||
        idNota === "" ||
        Number(idNota) < 1 ||
        !Number.isInteger(Number(id_alumno)) ||
        Number(id_alumno) < 1 ||
        !Number.isInteger(Number(id_materia)) ||
        Number(id_materia) < 1 ||
        !Number.isInteger(Number(anio_cursada)) ||
        Number(anio_cursada) < 1 ||
        nota === undefined ||
        nota === null ||
        nota === "" ||
        !Number.isFinite(Number(nota)) ||
        Number(nota) < 1 ||
        Number(nota) > 10 ||
        !fecha
    ) {
        return res.status(400).json({
            mensaje: "Datos inválidos"
        });
    }

    try {

        // Buscar la inscripción correspondiente
        const [inscripciones] = await connection.query(
            `SELECT id_inscripcion
             FROM inscripciones
             WHERE id_alumno = ?
             AND id_materia = ?
             AND anio_cursada = ?`,
            [id_alumno, id_materia, anio_cursada]
        );

        // Comprobar si existe la inscripción
        if (inscripciones.length === 0) {
            return res.status(404).json({
                mensaje: "No existe una inscripción para ese alumno, materia y año."
            });
        }


        // Comprobar si existe la nota
        const [notas] = await connection.query(
            `SELECT id_nota
             FROM notas
             WHERE id_nota = ?`,
            [idNota]
        );

        if (notas.length === 0) {
            return res.status(404).json({
                mensaje: "No se encontró la nota."
            });
        }

        // Actualizar la nota
        await connection.query(
            `UPDATE notas
             SET nota = ?, fecha = ?
             WHERE id_nota = ?`,
            [nota, fecha, idNota]
        );

        res.status(200).json({
            mensaje: "Nota actualizada correctamente",
            id_nota: Number(idNota),
            nota,
            fecha
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
};




export const deleteNota = async (req, res) => {

    const idNota = req.params.id;

    //* Validar id numérico
    if (
        !Number.isInteger(Number(idNota)) ||
        idNota === ""
    ) {
        return res.status(400).json({
            mensaje: "El id debe ser numérico"
        });
    }

    //* Validar id mayor a cero
    if (Number(idNota) < 1) {
        return res.status(400).json({
            mensaje: "El id debe ser mayor a cero"
        });
    }

    try {

        // Comprobar si existe la nota
        const [notas] = await connection.query(
            `SELECT id_nota
             FROM notas
             WHERE id_nota = ?`,
            [idNota]
        );

        if (notas.length === 0) {
            return res.status(404).json({
                mensaje: "No se encontró la nota"
            });
        }

        // Eliminar la nota
        await connection.query(
            `DELETE FROM notas
             WHERE id_nota = ?`,
            [idNota]
        );

        res.status(200).json({
            mensaje: "Nota eliminada correctamente",
            id_nota: Number(idNota)
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
};
