# ☕ API de Cafeterías de Buenos Aires

Este proyecto consiste en una API REST para gestionar cafeterías de CABA y GBA. Permite crear, consultar, modificar y eliminar cafeterías, además de registrar usuarios e iniciar sesión para acceder a las rutas protegidas.

También incluye una página web sencilla para probar las distintas funcionalidades de la API.

Incluye además una página web simple (`index.html`) que consume la API.

## Tecnologías

- Node.js
- Express
- MongoDB con Mongoose
- JSON Web Token (`jsonwebtoken`) y `bcryptjs` para la autenticación
- Zod para validar los datos
- dotenv para las variables de entorno
- cors

## Requisitos previos

- [Node.js](https://nodejs.org) 20 o superior (incluye `npm`)
- MongoDB, de alguna de estas dos formas:
  - Local: [MongoDB Community Server](https://www.mongodb.com/try/download/community)
  - En la nube: una cuenta gratuita en [MongoDB Atlas](https://www.mongodb.com/atlas)
- Git

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/santosgambasa/api-cafeterias.git
cd api-cafeterias
```

2. Instalar las dependencias:

```bash
npm install
```

## Configuración

Crear un archivo `.env` en la raíz del proyecto (al lado del `package.json`). Se puede copiar el archivo de ejemplo y completar los valores:

```bash
cp .env.example .env
```

(En Windows: `copy .env.example .env`)

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto en el que corre el servidor | `3000` |
| `URI_DB` | Dirección de conexión a MongoDB | `mongodb://127.0.0.1:27017/cafeterias` |
| `JWT_SECRET` | Texto secreto con el que se firman los tokens | `una_frase_larga_y_dificil_de_adivinar` |

Si se usa MongoDB Atlas, `URI_DB` es la cadena de conexión que provee Atlas, indicando el nombre de la base de datos antes del `?`.

> El archivo `.env` contiene datos privados y no se sube al repositorio.

## Ejecución

Antes de iniciar, asegurarse de que MongoDB esté corriendo (si se usa la versión local).

Modo desarrollo (se reinicia solo al guardar cambios):

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

Si todo está bien, la consola muestra:

```
Servidor en escucha por el puerto http://localhost:3000
Conectado a MongoDb
```

## Página web

Además de la API, agregué una página web sencilla hecha con HTML y CSS para probar sus funcionalidades desde el navegador.

Desde ahí se puede registrar un usuario, iniciar sesión y realizar operaciones con las cafeterías.

## Autenticación

Para utilizar las rutas de cafeterías primero hay que registrarse e iniciar sesión.

Una vez iniciado sesión, la API devuelve un token JWT que se debe enviar en el encabezado `Authorization` para realizar las operaciones.

El token tiene una duración de una hora. Cuando vence, hay que volver a iniciar sesión.

## Endpoints

### Usuarios

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| POST | `/users/register` | No | Registra un usuario |
| POST | `/users/login` | No | Inicia sesión y devuelve un token |
| GET | `/users/me` | Sí | Devuelve los datos del token |

**Registro** (`POST /users/register`):

```json
{
  "name": "Tu Nombre",
  "email": "tu@correo.com",
  "password": "123456"
}
```

**Login** (`POST /users/login`):

```json
{
  "email": "tu@correo.com",
  "password": "123456"
}
```

### Cafeterías

Todas las rutas requieren el token.

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/cafes` | Lista todas las cafeterías |
| GET | `/cafes/search` | Lista con filtros (ver abajo) |
| GET | `/cafes/:id` | Devuelve una cafetería por su ID |
| POST | `/cafes` | Crea una cafetería |
| PATCH | `/cafes/:id` | Modifica una o más propiedades de una cafetería |
| DELETE | `/cafes/:id` | Borra una cafetería |

**Crear** (`POST /cafes`):

```json
{
  "name": "Café Ejemplo",
  "neighborhood": "Palermo",
  "address": "Honduras 5000",
  "priceRange": 2,
  "rating": 4.5
}
```

**Modificar** (`PATCH /cafes/:id`): se envían solo los campos a cambiar.

```json
{
  "rating": 3.5
}
```

**Filtros** (`GET /cafes/search`), todos opcionales y combinables:

| Parámetro | Descripción | Ejemplo |
|---|---|---|
| `name` | Nombre que contenga el texto | `?name=ejemplo` |
| `neighborhood` | Barrio o partido | `?neighborhood=Palermo` |
| `priceRange` | Rango de precio (1, 2 o 3) | `?priceRange=2` |
| `minRating` | Puntaje mínimo (0 a 5) | `?minRating=4` |
| `results` | Cantidad máxima de resultados | `?results=5` |
| `offset` | Cantidad de resultados a saltear | `?offset=5` |

Ejemplo combinado: `GET /cafes/search?neighborhood=Palermo&priceRange=2&minRating=4`

## Modelo de datos

### Cafetería

| Campo | Tipo | Reglas |
|---|---|---|
| `name` | Texto | Obligatorio, único, hasta 100 caracteres |
| `neighborhood` | Texto | Obligatorio, debe ser uno de los barrios de CABA o partidos del GBA definidos en `src/constants/index.js` |
| `address` | Texto | Obligatorio, de 5 a 150 caracteres |
| `priceRange` | Número | Obligatorio, entero de 1 (económico) a 3 (caro) |
| `rating` | Número | Opcional, de 0 a 5. Por defecto 0 |

### Usuario

| Campo | Tipo | Reglas |
|---|---|---|
| `name` | Texto | Obligatorio, mínimo 3 caracteres |
| `email` | Texto | Obligatorio, único, con formato de correo válido |
| `password` | Texto | Obligatorio, mínimo 6 caracteres. Se guarda encriptada |

## Respuestas

La API devuelve las respuestas siguiendo una misma estructura, tanto cuando una operación se realiza correctamente como cuando ocurre algún error.

Éxito:

```json
{
  "success": true,
  "data": {},
  "message": "Mensaje descriptivo"
}
```

Error:

```json
{
  "success": false,
  "error": null,
  "message": "Mensaje descriptivo"
}
```

Códigos de estado usados:

| Código | Significado |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado |
| 400 | Datos inválidos o ID con formato incorrecto |
| 401 | Token faltante, inválido o vencido, o credenciales incorrectas |
| 404 | Recurso no encontrado |
| 409 | El recurso ya existe (nombre de cafetería o correo duplicado) |
| 500 | Error interno del servidor |

## Estructura del proyecto

```
api-cafeterias/
├── src/
│   ├── config/          # Conexión a MongoDB
│   ├── constants/       # Barrios, partidos y mensajes de error
│   ├── controllers/     # Lógica de cada ruta
│   ├── middleware/      # Autenticación con JWT
│   ├── models/          # Modelos de Mongoose
│   ├── routes/          # Definición de las rutas
│   ├── utils/           # Funciones de respuesta
│   ├── validators/      # Validaciones con Zod
│   └── index.js         # Punto de entrada del servidor
├── index.html           # Página web que consume la API
├── style.css            # Estilos de la página
├── .env.example         # Ejemplo de variables de entorno
└── package.json
```

## Autor

Santos Gambasa - Proyecto final, Node.js, Express y MongoDB.