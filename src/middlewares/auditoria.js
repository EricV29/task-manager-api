const auditarPeticion = (req, res, next) => {
  const fecha = new Date().toLocaleString();
  const metodo = req.method;
  const url = req.originalUrl;

  console.log(`[${fecha}] ACCIÓN: ${metodo} en ${url}`);

  next(); // Importante para que la petición no se quede "colgada"
};

module.exports = { auditarPeticion };
