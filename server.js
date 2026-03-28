// =============================
// 🔹 IMPORTAR LIBRERÍAS
// =============================
const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();
const multer = require('multer');

// Conexión DB
const db = require('./config/db');

// =============================
// 🔹 CONFIGURACIONES
// =============================

// Permite JSON
app.use(express.static('public'));
app.use(express.json());
app.use(cors());

// Permite abrir archivos HTML (login, admin, etc)
app.use(express.static(path.join(__dirname, 'public')));

// Permite ver imágenes desde el navegador
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// =============================
// 🔹 CONFIGURAR MULTER (IMÁGENES)
// =============================
const storage = multer.diskStorage({
    destination: 'uploads/',

    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });


// =============================
// 🔹 CREATE → GUARDAR PRODUCTO
// =============================
app.post('/productos', upload.single('imagen'), (req, res) => {

    //  SE AGREGA categoria
    const { nombre, descripcion, referencia, categoria, talla, color, precio } = req.body;

    const imagen = req.file ? req.file.filename : "";

    const sql = `
        INSERT INTO producto 
        (nombre, descripcion, referencia, categoria, talla, color, precio, imagen) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [nombre, descripcion, referencia, categoria, talla, color, precio, imagen], (err, result) => {

        if (err) {
            console.error(err);
            return res.send('Error al guardar producto');
        }

        res.send('Producto guardado correctamente');
    });

});


// =============================
// 🔹 READ → LISTAR PRODUCTOS
// =============================
app.get('/productos', (req, res) => {

    db.query('SELECT * FROM producto', (err, results) => {

        if (err) {
            console.error(err);
            return res.send('Error al obtener productos');
        }

        res.json(results);
    });

});


// =============================
// 🔹 UPDATE → EDITAR PRODUCTO (CON IMAGEN)
// =============================
app.put('/productos/:id', upload.single('imagen'), (req, res) => {

    const id = req.params.id;

    //  SE AGREGA categoria
    const { nombre, descripcion, referencia, categoria, talla, color, precio } = req.body;

    const imagen = req.file ? req.file.filename : null;

    let sql;
    let valores;

    // Si sube nueva imagen
    if (imagen) {
        sql = `
            UPDATE producto SET 
            nombre=?, descripcion=?, referencia=?, categoria=?, talla=?, color=?, precio=?, imagen=? 
            WHERE id_producto=?
        `;
        valores = [nombre, descripcion, referencia, categoria, talla, color, precio, imagen, id];
    }
    // Si NO sube imagen
    else {
        sql = `
            UPDATE producto SET 
            nombre=?, descripcion=?, referencia=?, categoria=?, talla=?, color=?, precio=? 
            WHERE id_producto=?
        `;
        valores = [nombre, descripcion, referencia, categoria, talla, color, precio, id];
    }

    db.query(sql, valores, (err, result) => {

        if (err) {
            console.error(err);
            return res.send('Error al actualizar');
        }

        res.send('Producto actualizado correctamente');
    });

});


// =============================
// 🔹 DELETE → ELIMINAR PRODUCTO
// =============================
app.delete('/productos/:id', (req, res) => {

    const id = req.params.id;

    db.query('DELETE FROM producto WHERE id_producto=?', [id], (err, result) => {

        if (err) {
            console.error(err);
            return res.send('Error al eliminar');
        }

        res.send('Producto eliminado correctamente');
    });

});


// =============================
// 🔹 LOGIN
// =============================
app.post('/login', (req, res) => {

    const { username, password } = req.body;

    const sql = 'SELECT * FROM usuario WHERE username=? AND password=?';

    db.query(sql, [username, password], (err, results) => {

        if (err) {
            console.error(err);
            return res.send('Error en el servidor');
        }

        if (results.length > 0) {
            res.send('Login correcto');
        } else {
            res.send('Usuario o contraseña incorrectos');
        }
    });

});


// =============================
// 🔹 RUTA PRINCIPAL
// =============================

app.get('/', (req, res) => {
    res.redirect('/login.html'); // O el nombre exacto de tu archivo (ej: login.html)
});


// =============================
// 🔹 ENCENDER SERVIDOR
// =============================
app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
