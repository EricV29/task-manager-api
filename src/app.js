const express = require("express");
const app = express();
const tareasRouter = require("./routes/tareasRoutes.js");
const { auditarPeticion } = require("./middlewares/auditoria.js");

app.use(express.json());
app.use(auditarPeticion);

// Aquí vinculas el router a un prefijo de URL
app.use("/tareas", tareasRouter);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
