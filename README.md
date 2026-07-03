# Challenge Express Server

Servidor backend desarrollado con Node.js, Express y TypeScript. Este servicio expone un endpoint REST para proveer datos mock de héroes/elementos, habilitando la comunicación CORS específicamente para una aplicación frontend en Angular 19.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
- [npm](https://www.npmjs.com/)

## Instalación de Dependencias

Para instalar todas las dependencias necesarias, ejecuta el siguiente comando en la raíz del proyecto:

```bash
npm install
```

## Ejecución del Proyecto

### Modo Desarrollo
Para levantar el servidor en modo desarrollo con recarga automática en caliente (hot reload) gracias a `tsx watch`:

```bash
npm run dev
```

El servidor estará disponible en [http://localhost:3000](http://localhost:3000).

### Modo Producción
Para compilar el proyecto TypeScript a JavaScript y luego iniciar el servidor compilado:

```bash
# Compilar el proyecto (los archivos resultantes se guardan en dist/)
npm run build

# Levantar el servidor en producción
npm run start
```

## Estructura General del Proyecto

La estructura de directorios sigue una arquitectura por capas y buenas prácticas para proyectos de Node.js con TypeScript:

```text
challenge-express/
├── docs/                     # Documentación original del reto
├── src/                      # Código fuente del servidor
│   ├── controllers/          # Controladores (manejo de peticiones HTTP/respuestas)
│   │   └── element.controller.ts
│   ├── services/             # Servicios (lógica de negocio / acceso a datos)
│   │   └── element.service.ts
│   ├── routes/               # Enrutamiento de Express
│   │   └── element.routes.ts
│   ├── middleware/           # Middlewares (manejo de errores y 404)
│   │   └── error.middleware.ts
│   ├── types/                # Tipos y definiciones de TypeScript
│   │   └── element.types.ts
│   ├── data/                 # Archivos de datos estáticos/mock
│   │   └── elements.json
│   └── index.ts              # Punto de entrada de la aplicación
├── tsconfig.json             # Configuración del compilador TypeScript
├── package.json              # Definición del proyecto, scripts y dependencias
└── README.md                 # Este archivo de documentación
```

## API Endpoint

### GET `/api/v1/elements`

Obtiene la lista completa de elementos (héroes) mockeados.

- **URL:** `http://localhost:3000/api/v1/elements`
- **Método HTTP:** `GET`
- **Formato de Respuesta:** JSON Array
- **Estructura del Objeto:**
  ```json
  [
    {
      "id": 1,
      "name": "Tony Stark",
      "alias": "Iron Man",
      "description": "Genius billionaire who built a powered armor suit to fight evil.",
      "category": "hero"
    }
  ]
  ```

### Manejo de CORS
El servidor está configurado para permitir peticiones únicamente desde el origen del cliente frontend de Angular:
- **Origen Permitido:** `http://localhost:4200`
- **Métodos Soportados:** `GET`
- **Credenciales:** Habilitadas

### Manejo de Errores
- **404 Not Found:** Para cualquier ruta inexistente en el servidor, se retornará un código de estado `404` con el siguiente formato JSON:
  ```json
  {
    "status": "error",
    "message": "Route not found: GET /ruta-inexistente"
  }
  ```
- **500 Internal Server Error:** Para cualquier fallo interno del servidor, se capturará a través del Middleware de Error Global retornando un código de estado `500`.
