# Documento de Requerimientos del Producto - Sitio Web Constructora LASVER SPA

## 1. Descripción General del Proyecto

Sitio web corporativo responsivo para Constructora LASVER SPA, empresa chilena especializada en proyectos de infraestructura y obras civiles con más de 25 años de experiencia. El sitio debe transmitir profesionalismo, confianza y experiencia técnica, facilitando el contacto directo con clientes potenciales.

## 2. Características Principales

### 2.1 Roles de Usuario

| Rol       | Método de Acceso        | Permisos Principales                                                 |
| --------- | ----------------------- | -------------------------------------------------------------------- |
| Visitante | Acceso directo al sitio | Navegar por todas las secciones, contactar vía WhatsApp y formulario |

### 2.2 Módulos de Funcionalidad

Nuestro sitio web corporativo consta de las siguientes páginas principales:

1. **Página de Inicio**: Hero section con mensaje principal, navegación, resumen de servicios, valores empresariales y llamadas a la acción.
2. **Sobre Nosotros**: Historia de la empresa, misión, visión, información del líder Pedro Pablo Lastra Vergara.
3. **Servicios**: Detalle de los 4 servicios principales con enlaces directos de WhatsApp.
4. **Testimonios**: Sección con testimonios de clientes destacados.
5. **Contacto**: Formulario de contacto, información de contacto y mapa de ubicación.

### 2.3 Detalles de Páginas

| Página         | Módulo                   | Descripción de Funcionalidad                                                                   |
| -------------- | ------------------------ | ---------------------------------------------------------------------------------------------- |
| Inicio         | Hero Section             | Mostrar título principal, subtítulo y botón de llamada a la acción con imagen de fondo de obra |
| Inicio         | Navegación               | Menú responsivo con enlaces a todas las secciones principales                                  |
| Inicio         | Resumen de Servicios     | Cards con los 4 servicios principales y enlaces a WhatsApp                                     |
| Inicio         | Valores                  | Sección con los 6 valores empresariales con iconos                                             |
| Sobre Nosotros | Historia                 | Texto descriptivo de la empresa y trayectoria de 25 años                                       |
| Sobre Nosotros | Liderazgo                | Información y foto de Pedro Pablo Lastra Vergara                                               |
| Sobre Nosotros | Misión y Visión          | Declaraciones de misión y visión empresarial                                                   |
| Servicios      | Infraestructura          | Descripción detallada con enlace WhatsApp personalizado                                        |
| Servicios      | Obras Civiles            | Descripción detallada con enlace WhatsApp personalizado                                        |
| Servicios      | Proyectos Personalizados | Descripción detallada con enlace WhatsApp personalizado                                        |
| Servicios      | Consultoría Técnica      | Descripción detallada con enlace WhatsApp personalizado                                        |
| Testimonios    | Testimonios de Clientes  | Mostrar 3 testimonios con nombres y cargos de los clientes                                     |
| Contacto       | Formulario               | Formulario con campos: nombre, email, teléfono, mensaje                                        |
| Contacto       | Información              | Datos de contacto: teléfono, emails, dirección                                                 |

## 3. Proceso Principal

Flujo de navegación del usuario:

1. El visitante accede a la página de inicio
2. Navega por las secciones usando el menú principal
3. Revisa los servicios y puede contactar directamente vía WhatsApp
4. Accede a información detallada en "Sobre Nosotros"
5. Lee testimonios de clientes para generar confianza
6. Utiliza el formulario de contacto o información de contacto directo

```mermaid
graph TD
    A[Página de Inicio] --> B[Sobre Nosotros]
    A --> C[Servicios]
    A --> D[Testimonios]
    A --> E[Contacto]
    C --> F[WhatsApp - Infraestructura]
    C --> G[WhatsApp - Obras Civiles]
    C --> H[WhatsApp - Proyectos Personalizados]
    C --> I[WhatsApp - Consultoría]
    E --> J[Formulario de Contacto]
    E --> K[Información de Contacto]
```

## 4. Diseño de Interfaz de Usuario

### 4.1 Estilo de Diseño

* **Colores Principales**: Azul marino (#1B365D) basado en el logo, blanco (#FFFFFF), gris claro (#F8F9FA)

* **Colores Secundarios**: Azul claro (#4A90E2), gris oscuro (#343A40)

* **Estilo de Botones**: Botones redondeados con efecto hover, estilo moderno

* **Tipografía**: Fuente sans-serif moderna, tamaños jerárquicos (H1: 2.5rem, H2: 2rem, H3: 1.5rem, texto: 1rem)

* **Estilo de Layout**: Diseño limpio y profesional, uso de cards, navegación superior fija

* **Iconos**: Iconos minimalistas para servicios y valores, estilo outline

### 4.2 Resumen de Diseño por Página

| Página         | Módulo               | Elementos de UI                                                                   |
| -------------- | -------------------- | --------------------------------------------------------------------------------- |
| Inicio         | Hero Section         | Imagen de fondo de obra, overlay oscuro, texto centrado en blanco, botón CTA azul |
| Inicio         | Navegación           | Barra superior azul marino, logo a la izquierda, menú hamburguesa en móvil        |
| Inicio         | Servicios            | Grid de 4 cards con iconos, títulos y botones de WhatsApp verdes                  |
| Inicio         | Valores              | Grid de 6 items con iconos azules y texto descriptivo                             |
| Sobre Nosotros | Historia             | Texto en columnas con imagen lateral de la empresa                                |
| Sobre Nosotros | Liderazgo            | Foto profesional circular, texto descriptivo, credenciales                        |
| Servicios      | Detalle de Servicios | Cards expandidas con imágenes, descripciones y botones de acción                  |
| Testimonios    | Cards de Testimonios | Cards con comillas, texto del testimonio, nombre y cargo                          |
| Contacto       | Formulario           | Campos con bordes redondeados, labels flotantes, botón de envío azul              |
| Contacto       | Información          | Lista con iconos de contacto, mapa integrado                                      |

### 4.3 Responsividad

El sitio web está diseñado con enfoque mobile-first y es completamente adaptativo:

* **Móvil** (320px - 767px): Navegación hamburguesa, contenido en una columna

* **Tablet** (768px - 1023px): Navegación expandida, contenido en 2 columnas

* **Laptop** (1024px -

