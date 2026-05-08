// middlewares/validador.js
const validarId = (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: "El ID debe ser un número válido" });
  }

  req.idProcesado = id;
  next();
};

module.exports = { validarId };
