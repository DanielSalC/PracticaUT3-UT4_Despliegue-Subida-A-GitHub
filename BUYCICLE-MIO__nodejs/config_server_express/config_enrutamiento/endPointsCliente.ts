import express, { Request, Response, NextFunction } from 'express';
import Cliente from '../../modelos/modelos_mongoose_ORM/Cliente';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import JwtService from '../../servicios/JwtService';

const routerCliente = express.Router();

routerCliente.post('/Login',  async (req:Request, res:Response, next:NextFunction) => {
    // Lógica para manejar el login del cliente
    try {
        const { email, password } = req.body;
        console.log(`Datos recibidos en login del cliente: email: ${email}, password: ${password}`);

        await mongoose.connect(process.env.URL_MONGODB!);
        const cliente = await Cliente.findOne({ 'cuenta.email': email }).exec();
        const passwordMatch = cliente ? await bcrypt.compare(password, cliente.cuenta.password) : false;
        if (! cliente || ! passwordMatch || ! cliente.cuenta.cuentaActivada ) throw new Error('Cliente no encontrado con ese email o password o la cuenta no esta activada');

        cliente.cuenta.password = ''; //eliminamos el password de la respuesta
        //generar tokens JWT de acceso y refresh
        const tokens = JwtService.generarJWT({ email: cliente.cuenta.email, idCliente: cliente._id }, '1h', true);
        console.log('datos a mandar...', { cliente, accessToken: tokens[0], refreshToken: tokens[1] });
        
        res.send({ codigo: 0, mensaje: 'Login ok...', datos: { cliente, accessToken: tokens[0], refreshToken: tokens[1] } });
    
    } catch (error) {
        console.error('Error en login del cliente:', error);
    }
    
});

// Registro de cliente
routerCliente.post('/Registro', async (req:Request, res:Response, next:NextFunction) => {
    try {
        console.log('Datos recibidos en el servidor para registro de cliente:', req.body);
        const { nombre, apellidos, email, password, planAmigo, genero } = req.body;
        const nuevoCliente = new Cliente({
            nombre,
            apellidos,
            genero,
            cuenta: {
                email,
                password: bcrypt.hashSync(password, 10), // Hashear la contraseña antes de guardarla
                cuentaActiva: false,
                fechaCreacionCuenta: Date.now(),
                telefonoContacto: '',
                imagenAvatar: '',
            },
            nifcif: '',
            fechaNacmiento: null,
            direcciones: [],
            misAnuncios: [],
            pedidosYVentas: []
        });
        await mongoose.connect(process.env.URL_MONGODB || 'mongodb://127.0.0.1:27017/BuyCycle');

        const resInsert=await nuevoCliente.save();
        console.log('Nuevo cliente registrado en la base de datos:', resInsert);
        res.status(200).send({ codigo: 0, mensaje: 'Cliente registrado con exito.', datos: resInsert });

    } catch (error) {
        console.error('Error al registrar nuevo cliente:', error);
        res.status(200).send({ codigo: 1, mensaje: 'Error al registrar cliente.', datos: error });
    } finally {
        await mongoose.disconnect();
    }
});
routerCliente.post('/misAnuncios', async (req: Request, res: Response) => {
  try {
    const { clienteId, anuncio } = req.body;

    if (!clienteId || !anuncio) {
      return res.status(400).json({ codigo: 1, mensaje: 'Faltan datos: clienteId o anuncio' });
    }

    // Conectar a MongoDB
    await mongoose.connect(process.env.URL_MONGODB || 'mongodb://127.0.0.1:27017/BuyCycle');

    // Validación: que no exista un anuncio con la misma marca+modelo del mismo cliente
    const clienteExistente = await Cliente.findById(clienteId).exec();
    if (!clienteExistente) return res.status(404).json({ codigo: 2, mensaje: 'Cliente no encontrado' });

    const duplicado = clienteExistente.misAnuncios.find(a =>
      a.marca === anuncio.marca && a.modelo === anuncio.modelo
    );
    if (duplicado) return res.status(409).json({ codigo: 3, mensaje: 'Ya existe un anuncio con esa marca y modelo' });

    // Agregar anuncio al array misAnuncios
    const clienteActualizado = await Cliente.findByIdAndUpdate(
      clienteId,
      { $push: { misAnuncios: anuncio } },
      { new: true }
    ).exec();

    res.json({ codigo: 0, mensaje: 'Anuncio agregado correctamente', datos: clienteActualizado });

  } catch (error) {
    console.error('Error al agregar anuncio:', error);
    res.status(500).json({ codigo: 4, mensaje: 'Error interno del servidor', error });
  } finally {
    await mongoose.disconnect();
  }
});
export default routerCliente;