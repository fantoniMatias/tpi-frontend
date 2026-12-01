# NexusHost – Frontend

Interfaz web de **NexusHost**, una plataforma **simulada** para crear y administrar servidores de Minecraft.
Proyecto individual de la Trayectoria Pedagógica Interdisciplinaria (TPI) – Programación IV.

> Todo es una simulación: no se crean servidores reales y no se cobra nada.

## Tecnologías

- **React** + **Vite**
- **React Router** – navegación entre páginas
- **Axios** – consumo de la API
- **CSS** propio (sin frameworks), con animaciones hechas con `transition` y `@keyframes`

## Instalación

1. Tener el [backend](https://github.com/fantoniMatias/tpi-backend) corriendo en `http://localhost:3000`.
2. Instalar las dependencias e iniciar:
   ```bash
   npm install
   npm run dev
   ```
3. Abrir `http://localhost:5173`.

La dirección del backend se cambia en `src/config.js`.

## Páginas

| Ruta | Página | Acceso |
|---|---|---|
| `/` | Inicio: portada, funciones, planes destacados y secciones informativas | Público |
| `/plans` | Todos los planes, con ventana de detalles | Público |
| `/login` | Iniciar sesión | Público |
| `/registro` | Crear una cuenta | Público |
| `/dashboard` | Mis servidores, con uso de CPU y RAM simulado | Con sesión |
| `/crear-servidor` | Crear un servidor eligiendo un plan, con paso de pago simulado | Con sesión |
| `/servidor-personalizado` | Crear un servidor eligiendo RAM y disco (el precio se calcula solo), con paso de pago simulado | Con sesión |
| `/servidores/:id` | Panel de un servidor: encender, apagar, eliminar y consola simulada | Con sesión |
| `/admin/planes` | Ver, agregar, editar y eliminar planes | Admin |
| `/admin` | Métricas, todos los servidores y gestión de usuarios | Admin |

Al iniciar sesión, un cliente va a `/dashboard` y un admin a `/admin/planes`.

## Estructura

```
public/
  fondos/       Fotos de fondo (capturas propias de Minecraft)
  mobs/         Imágenes de los planes
src/
  components/   Partes reutilizables (Navbar, Footer, PanelLayout, PlanModal, tablas...)
  pages/        Una página por ruta
  styles/       Un archivo CSS por página o componente
  App.jsx       Rutas y sesión del usuario
  config.js     Dirección de la API y header con el token
  index.css     Colores, botones, tarjetas y animaciones compartidas
```

## Sesión

Al iniciar sesión se guardan el usuario y el token en `localStorage`. Las rutas protegidas del
backend reciben el token en el header `Authorization: Bearer <token>`. Las páginas privadas
redirigen al login si no hay sesión, y las de admin si el usuario no es admin.

## Repositorio del backend

[tpi-backend](https://github.com/fantoniMatias/tpi-backend)
