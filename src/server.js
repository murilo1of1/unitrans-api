import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import morgan from "morgan";
import cors from "cors";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import "./models/index.js";
import fileupload from "express-fileupload";
import swaggerSetup from "./swagger.js";

import Routes from "./routes/index.js";
import { sequelize } from "./config/postgres.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();

const logStream = fs.createWriteStream(path.join(__dirname, "../access.log"), {
  flags: "a",
});

const corsOptions = {
  origin(origin, callback) {
    callback(null, true);
  },
  methods: "GET,PUT,PATCH,DELETE,POST",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(morgan("combined", { stream: logStream }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(
  fileupload({
    createParentPath: true,
  })
);
swaggerSetup(app);

app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.status(200).send({
    message: "UniTrans API ativa",
    docs: "/api-docs",
  });
});

Routes(app);
app.use((req, res) => {
  res.status(404).send("404 - página não encontrada");
});

sequelize.authenticate().then(() => {
  console.log("deu boa");
});

app.listen(process.env.API_PORT, (e) => {
  if (e) {
    return console.log(e);
  }
  console.log(`Rodando na url http://localhost:${process.env.API_PORT}`);
});
