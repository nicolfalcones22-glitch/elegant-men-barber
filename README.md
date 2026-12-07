# Elegant Men Barber

Sistema web de gestión para una barbería: registro de clientes, catálogo de servicios, atenciones, historial y dashboard. Incluye validación de formularios (frontend y backend) y una tabla de auditoría en la base de datos.

## Tecnologías

- Node.js y Express (backend)
- MySQL (base de datos `elegant_men_barber_final`)
- HTML, CSS y JavaScript (frontend)

## Estructura del repositorio

```
backend/
  server.js              Servidor Express
  conexion.js            Conexión a MySQL
  validaciones.js        Validaciones del lado del servidor
  rutas/                 Rutas de la API (clientes, servicios, atenciones, historial, dashboard)
  frontend/              Pantallas del sistema (HTML, CSS y JS)
  sql/
    01_esquema.sql           Creación de la base de datos y las tablas
    02_datos.sql             Carga inicial (500 clientes, 12 servicios, 1,000 atenciones)
    03_verificacion.sql      Consultas de verificación
    04_auditoria_calidad.sql Auditoría de calidad de datos
package.json
package-lock.json
```

## Requisitos

- Node.js 18 o superior
- MySQL 8 (por ejemplo, con XAMPP y phpMyAdmin)

## Instalación y ejecución

1. Clonar o descargar el repositorio e instalar las dependencias:

   ```
   npm install
   ```

2. Crear la base de datos. En phpMyAdmin, pestaña **SQL**, ejecutar en este orden:

   1. `backend/sql/01_esquema.sql`
   2. `backend/sql/02_datos.sql`

3. Configurar la conexión a MySQL. Crear un archivo `.env` en la raíz del proyecto (no se sube al repositorio) con los datos de su MySQL local:

   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=su_contraseña
   DB_NAME=elegant_men_barber_final
   ```

   Si `backend/conexion.js` define estos datos directamente, ajústelos allí.

4. Iniciar el servidor:

   ```
   node backend/server.js
   ```

5. Abrir en el navegador: <http://localhost:5000>

## Acceso al sistema

- Usuario: `admin`
- Contraseña: `1234`

## Verificación de calidad

Después de cargar los datos, ejecutar `backend/sql/04_auditoria_calidad.sql` en phpMyAdmin para comprobar conteos por tabla, valores nulos, duplicados, integridad referencial y rangos válidos.
