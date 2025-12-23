# Frontend - Gestión de Solicitudes

Aplicación frontend desarrollada con Angular para la gestión de solicitudes de servicio. By AndresMedina

## Requisitos Previos

- Node.js 18.x o superior
- npm 9.x o superior
- Angular CLI 17.x

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Desarrollo

Ejecutar el servidor de desarrollo:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Construcción

Para construir la aplicación para producción:

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── request-list/       # Lista de solicitudes con filtros
│   │   ├── request-create/     # Crear nueva solicitud
│   │   └── request-detail/     # Detalle editable de solicitud
│   ├── models/
│   │   └── request.model.ts    # Modelos de solicitudes
│   ├── services/
│   │   └── request.service.ts  # Servicio de solicitudes
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss                  # Estilos globales
└── index.html
```

## Características

- **Lista de Solicitudes**: Vista con filtros y paginación
- **Crear Solicitud**: Formulario para crear nuevas solicitudes
- **Detalle Editable**: Vista y edición de solicitudes existentes
- **Filtros**: Por título, categoría, estado y fechas
- **Paginación**: Navegación entre páginas de resultados
- **Validaciones**: Validación de formularios reactivos
- **Diseño Responsivo**: Interfaz adaptativa

## Configuración de API

La URL del backend está configurada en el servicio. Por defecto apunta a:
- `http://localhost:8089/api/requests`

Para cambiar la URL, modificar la constante `apiUrl` en:
- `src/app/services/request.service.ts`

## Tecnologías Utilizadas

- Angular 17
- TypeScript
- RxJS
- Angular Forms (Reactive Forms)
- Angular Router
- HTTP Client
- Bootstrap 5.3.2
- Bootstrap Icons

## Uso de IA Generativa

### Prompt Utilizado

```
Necesito mejorar el diseño del frontend Angular. El diseño actual se ve escencial y necesito:
- Mejorar el login con animaciones y efectos visuales
```

### Razón de Uso

Se utilizó IA generativa para acelerar la implementación del diseño y estilos del frontend. La IA ayudó a:
- Crear animaciones y efectos visuales para el login

### Resultado Obtenido

La IA generó:
- Diseño mejorado del login con animaciones y efectos de fondo

