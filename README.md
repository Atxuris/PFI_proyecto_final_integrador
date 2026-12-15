# API REST de productos

Proyecto final del curso de Node.js de Talento Tech. API REST con autenticación JWT y almacenamiento de productos en Cloud Firestore.

## Despliegue

- API en producción: [https://pfiproyectofinalintegrador.vercel.app/](https://pfiproyectofinalintegrador.vercel.app/)
- Repositorio: [https://github.com/Atxuris/PFI_proyecto_final_integrador](https://github.com/Atxuris/PFI_proyecto_final_integrador)

## Tecnologías

- Node.js 24.24.0
- Express
- Firebase Admin SDK y Cloud Firestore
- JSON Web Tokens
- CORS y body-parser

## Instalación local

Requiere Node.js 24 o posterior.

Instala las dependencias:

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto. Puedes guiarte por este ejemplo y completar los valores en tu archivo local:

```env
PORT=3000
FIREBASE_PROJECT_ID=tu_project_id
GOOGLE_APPLICATION_CREDENTIALS=ruta/a/tu-archivo-de-cuenta-de-servicio.json
JWT_SECRET=reemplazar_por_un_secreto_aleatorio
ADMIN_EMAIL=admin@ejemplo.com
ADMIN_PASSWORD=reemplazar_por_una_contrasena_segura
```

La clave JSON de la cuenta de servicio y el archivo `.env` contienen información privada. No los subas a GitHub.

Inicia el servidor en desarrollo:

```bash
npm run dev
```

La API estará disponible localmente en `http://localhost:3000`.

## Autenticación

`POST /auth/login` recibe las credenciales configuradas en `ADMIN_EMAIL` y `ADMIN_PASSWORD`. Si son válidas, devuelve un token JWT con duración de una hora.

Las rutas de productos requieren este encabezado:

```text
Authorization: Bearer <token>
```

En Vercel, configura las variables desde **Project Settings → Environment Variables**. Para Firebase, agrega `FIREBASE_PROJECT_ID` y `FIREBASE_SERVICE_ACCOUNT`. Esta última variable contiene el JSON de la cuenta de servicio.

## Endpoints

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/auth/login` | Público | Inicia sesión y devuelve un JWT |
| GET | `/api/products` | Bearer token | Lista los productos |
| GET | `/api/products/:id` | Bearer token | Obtiene un producto |
| POST | `/api/products/create` | Bearer token | Crea un producto |
| PUT | `/api/products/:id` | Bearer token | Reemplaza los datos de un producto |
| DELETE | `/api/products/:id` | Bearer token | Elimina un producto |

### Formato de producto

El cuerpo de las solicitudes de creación y actualización debe ser JSON:

```json
{
  "title": "Taza",
  "price": 15.5,
  "category": "hogar"
}
```

`title` y `category` deben ser textos no vacíos. `price` debe ser un número positivo.

## Respuestas de error

- `400`: JSON inválido o datos de producto incorrectos.
- `401`: falta el Bearer token.
- `403`: token inválido o vencido.
- `404`: ruta o producto inexistente.
- `500`: error interno o fallo al acceder al servicio de datos.