==================================================
   👟 PROYECTO: SISTEMA DE CALZADO EXPRÉS 👟
==================================================

Este proyecto es un catálogo interactivo con panel administrativo.
Para ejecutarlo en cualquier computador, sigue estos pasos:

1. PREPARAR LA BASE DE DATOS (MySQL):
   - Abre XAMPP y activa los módulos de Apache y MySQL.
   - Entra a http://localhost/phpmyadmin
   - Crea una base de datos llamada: catalogo_calzado
   - Haz clic en "Importar" y selecciona el archivo 'database.sql' que viene en esta carpeta.

2. CONFIGURAR EL ENTORNO:
   - Verifica que exista el archivo '.env' en la raíz. Si no existe, crea uno con:
     DB_HOST=localhost
     DB_USER=root
     DB_PASS=
     DB_NAME=catalogo_calzado
     PORT=3000

3. INSTALAR Y ARRANCAR (Node.js):
   - Abre una terminal en la carpeta del proyecto.
   - Ejecuta el comando: npm install
     (Esto descargará todas las librerías necesarias como express, mysql2 y dotenv).
   - Ejecuta el comando: npm start

4. ACCESO AL SISTEMA:
   - Catálogo Público: http://localhost:3000/catalogo.html
   - Panel Admin: http://localhost:3000/login.html
     (Usuario: admin / Contraseña: 123)

Desarrollado con: Node.js, Express, MySQL y mucho estilo.