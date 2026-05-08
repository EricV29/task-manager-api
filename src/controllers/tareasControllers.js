// controllers/tareasController.js
let tareas = [
  { id: 1, titulo: "Aprender modularización", fechalimite: "2026-05-07" },
];

// Función auxiliar para generar enlaces (Helper)
const generarEnlaces = (req, tareaId, metodoActual) => {
  const host = `${req.protocol}://${req.get("host")}`;
  const baseUri = `${host}/tareas/${tareaId}`;
  const collectionUri = `${host}/tareas`;

  const todosLosEnlaces = [
    { rel: "self", method: "GET", href: collectionUri },
    { rel: "update", method: "PUT", href: baseUri },
    { rel: "delete", method: "DELETE", href: baseUri },
  ];

  return todosLosEnlaces.filter(
    (enlace) => enlace.method !== metodoActual.toUpperCase(),
  );
};

// Verificar fecha
const verificarFecha = (req) => {
  const { fechalimite } = req.body;
  const fechaTarea = new Date(fechalimite);
  const hoy = new Date();

  hoy.setHours(0, 0, 0, 0);
  fechaTarea.setHours(0, 0, 0, 0);

  return fechaTarea < hoy;
};

//* GET: Obtener todas la tareas
const obtenerTareas = (req, res) => {
  const { buscar } = req.query;

  let listaTareas = tareas;

  if (buscar) {
    listaTareas = tareas.filter((t) =>
      t.titulo.toLocaleLowerCase().includes(buscar.toLocaleLowerCase()),
    );
  }

  const dataConHateoas = listaTareas.map((t) => ({
    ...t,
    _links: generarEnlaces(req, t.id, "GET"),
  }));

  res.json({
    count: dataConHateoas.length,
    data: dataConHateoas,
  });
};

//* POST: Crear una tarea existente
const crearTarea = (req, res) => {
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: req.body.titulo,
  };

  if (verificarFecha(req)) {
    res.status(400).send("No puedes crear tareas en el pasado");
    return;
  }

  if (
    tareas.find(
      (t) => t.titulo.toUpperCase() === nuevaTarea.titulo.toUpperCase(),
    )
  ) {
    res.status(409).send("La tarea ya existe");
    return;
  }

  tareas.push(nuevaTarea);

  res.status(201).json({
    mensaje: "Tarea creada exitosamente",
    data: nuevaTarea,
    _links: generarEnlaces(req, nuevaTarea.id, "POST"),
  });
};

//* PUT: Editar una tarea existente
const actualizarTarea =
  ("/:id",
  (req, res) => {
    const id = req.idProcesado;
    const tarea = tareas.find((t) => t.id === id);

    if (tarea) {
      if (verificarFecha(req)) {
        res.status(400).send("No puedes cambiar la fecha al pasado");
        return;
      }

      tarea.titulo = req.body.titulo || tarea.titulo;
      tarea.fechalimite = req.body.fechalimite || tarea.fechalimite;
      res.status(200).json({
        mensaje: "Tarea actualizada",
        data: tarea,
        _links: generarEnlaces(req, tarea.id, "PUT"),
      });
    } else {
      res.status(404).send("Tarea no encontrada");
    }
  });

//* DELETE: Eliminar una tarea
const eliminarTarea =
  ("/:id",
  (req, res) => {
    const id = req.idProcesado;
    if (!tareas.find((t) => t.id === id))
      res.status(404).send("Tarea no encontrada");

    tareas = tareas.filter((t) => t.id !== id);
    res.status(204).send();
  });

module.exports = {
  obtenerTareas,
  crearTarea,
  actualizarTarea,
  eliminarTarea,
};
