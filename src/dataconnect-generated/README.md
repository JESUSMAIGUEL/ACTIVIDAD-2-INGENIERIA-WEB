// Importamos las funciones necesarias de Firestore
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";

// Importamos la conexión a la base de datos
import { db } from "./firebase";


// ===============================
// CREAR una solicitud de crédito
// ===============================

// Creamos una referencia a la colección "solicitudes"
const solicitudesRef = collection(db, "solicitudes");

// Agregamos un nuevo documento a la colección
const crearSolicitud = async () => {
  const ref = await addDoc(solicitudesRef, {
    nombreCliente: "Juan Pérez",
    monto: 4000000,
    plazo: 18,
    estado: "En estudio"
  });

  // Mostramos el ID del documento creado
  console.log("Solicitud creada con ID:", ref.id);
};


// ===============================
// CONSULTAR solicitudes
// ===============================

// Obtenemos todos los documentos de la colección
const consultarSolicitudes = async () => {
  const querySnapshot = await getDocs(solicitudesRef);

  // Recorremos cada documento obtenido
  querySnapshot.forEach((doc) => {
    console.log(doc.id, doc.data());
  });
};


// ===============================
// ACTUALIZAR una solicitud
// ===============================

// Recibimos el id del documento a actualizar
const actualizarSolicitud = async (id) => {
  // Creamos la referencia al documento específico
  const solicitudRef = doc(db, "solicitudes", id);

  // Actualizamos el campo estado
  await updateDoc(solicitudRef, {
    estado: "Aprobado"
  });

  console.log("Solicitud actualizada");
};


// ===============================
// ELIMINAR una solicitud
// ===============================

// Recibimos el id del documento a eliminar
const eliminarSolicitud = async (id) => {
  // Creamos la referencia al documento
  const solicitudRef = doc(db, "solicitudes", id);

  // Eliminamos el documento
  await deleteDoc(solicitudRef);

  console.log("Solicitud eliminada");
};

