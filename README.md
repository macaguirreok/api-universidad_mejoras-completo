# API REST – Sistema de Gestión Universitaria

API REST desarrollada con **Node.js, Express y MySQL** para gestionar la información académica de una universidad.

El proyecto permite realizar operaciones CRUD (Create, Read, Update, Delete) sobre las entidades principales del sistema: alumnos, profesores, materias, notas e inscripciones.

La API se conecta a una base de datos relacional MySQL diseñada específicamente para este sistema.

## Tecnologías utilizadas

- Node.js
- Express 5
- MySQL
- mysql2
- JavaScript (ES Modules)
- Thunder Client para pruebas de endpoints

## Proyecto relacionado: Base de datos

Este proyecto utiliza la base de datos `universidad_mejoras`, cuyo diseño y desarrollo se encuentran en un repositorio independiente.

**Repositorio SQL:**  
[proyecto-base-de-datos](https://github.com/macaguirreok/proyecto-base-de-datos)

La base de datos incluye:

- Modelado relacional y relaciones entre tablas.
- Claves primarias y foráneas.
- Restricciones de integridad (`CHECK`, `UNIQUE`).
- Consultas SQL con `JOIN`, `LEFT JOIN` y funciones de agregación.
- Vistas (`VIEW`).
- Transacciones (`COMMIT` y `ROLLBACK`).
- Triggers para validaciones y auditoría de operaciones.

## Funcionalidades de la API

La API cuenta con endpoints para gestionar las siguientes entidades:

| Recurso | Ruta base | Operaciones |
|---|---|---|
| Alumnos | `/alumnos` | GET, POST, PUT, DELETE |
| Profesores | `/profesores` | GET, POST, PUT, DELETE |
| Materias | `/materias` | GET, POST, PUT, DELETE |
| Notas | `/notas` | GET, POST, PUT, DELETE |
| Inscripciones | `/inscripciones` | GET, POST, PUT, DELETE |

### Operaciones disponibles

- **GET:** obtener todos los registros de un recurso.
- **GET por ID:** consultar un registro específico.
- **POST:** crear un nuevo registro.
- **PUT:** modificar un registro existente.
- **DELETE:** eliminar un registro.

### Consultas relacionadas

En el recurso de inscripciones se utilizan consultas SQL con `INNER JOIN` para recuperar información relacionada de alumnos y materias, evitando mostrar únicamente sus identificadores.

## Estructura del proyecto

```text
crud-fs-express/
│
├── controllers/
│   ├── alumnosControllers.js
│   ├── profesoresControllers.js
│   ├── materiasControllers.js
│   ├── notasControllers.js
│   └── inscripcionesControllers.js
│
├── routes/
│   ├── alumnosRoutes.js
│   ├── profesoresRoutes.js
│   ├── materiasRoutes.js
│   ├── notasRoutes.js
│   └── inscripcionesRoutes.js
│
├── database.js
├── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Organización del código

El proyecto utiliza una estructura basada en la separación de responsabilidades:

- **Routes:** definen los endpoints y vinculan cada ruta con su controlador.
- **Controllers:** contienen la lógica de las operaciones y las respuestas HTTP.
- **Database:** establece la conexión con MySQL.
- **Index:** configura Express, el middleware para procesar JSON y registra las rutas principales.

## Manejo de errores y validaciones

Los controladores utilizan bloques `try/catch` para gestionar errores durante las consultas a la base de datos.

También se implementan:

- Validaciones de datos recibidos mediante `req.body`.
- Validación de identificadores recibidos mediante `req.params`.
- Consultas parametrizadas con `?` para evitar concatenar directamente los datos recibidos en las sentencias SQL.
- Respuestas HTTP según el resultado de cada operación.

Entre los códigos de estado utilizados se encuentran:

| Código | Descripción |
|---|---|
| 200 | Operación realizada correctamente. |
| 201 | Registro creado correctamente. |
| 400 | Datos o parámetros inválidos. |
| 404 | Registro no encontrado. |
| 500 | Error interno del servidor. |

## Instalación y ejecución

### Requisitos previos

- Node.js.
- MySQL.
- Base de datos `universidad_mejoras` creada y configurada.
- Un cliente para realizar peticiones HTTP, como Thunder Client.

### 1. Clonar el repositorio

```bash
git clone https://github.com/macaguirreok/CRUD-fs-express.git
```

### 2. Ingresar al proyecto

```bash
cd CRUD-fs-express
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar la conexión a la base de datos

Editar el archivo `database.js` con los datos correspondientes a la instalación local de MySQL:

```js
import mysql from "mysql2/promise";

const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "universidad_mejoras"
});

export default connection;
```

**Importante:** los datos de conexión mostrados corresponden a una configuración local de desarrollo. Se deben reemplazar por las credenciales propias. No se recomienda publicar contraseñas ni credenciales reales en el repositorio.

### 5. Iniciar el servidor

```bash
node index.js
```

El servidor se ejecuta en el puerto `3000`.

## Pruebas

Los endpoints fueron probados utilizando **Thunder Client**, realizando peticiones HTTP y verificando las respuestas de la API.

Se probaron operaciones de consulta, creación, modificación y eliminación de registros, incluyendo el manejo de identificadores inexistentes y datos inválidos en los recursos que cuentan con esas validaciones.

## Objetivo del proyecto

Este desarrollo busca aplicar conocimientos de backend mediante la construcción de una API REST conectada a una base de datos relacional.

Permite trabajar con el diseño de endpoints, separación de responsabilidades, operaciones CRUD, consultas SQL, manejo de errores, validaciones y comunicación entre una aplicación backend y MySQL.
