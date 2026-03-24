import alunoController from "../controllers/alunoController.js";

export default (app) => {
  app.get("/aluno", alunoController.get);
  app.get("/alunos", alunoController.get);
  app.get("/aluno/:id/reservas-assento", alunoController.getReservasAssento);
  app.get("/alunos/:id/reservas-assento", alunoController.getReservasAssento);
  app.get("/aluno/:id", alunoController.get);
  app.post("/aluno", alunoController.persist);
  app.post("/alunos", alunoController.persist);
  app.patch("/aluno/:id", alunoController.persist);
  app.patch("/alunos/:id", alunoController.persist);
  app.delete("/aluno/:id", alunoController.destroy);
  app.delete("/alunos/:id", alunoController.destroy);
  app.post("/aluno/login", alunoController.login);
  app.post("/auth/login", alunoController.login);
  app.post("/aluno/forgot-password", alunoController.forgotPassword);
  app.post("/auth/forgot-password", alunoController.forgotPassword);
  app.post("/aluno/reset-password", alunoController.resetPassword);
  app.post("/auth/reset-password", alunoController.resetPassword);
  app.post("/aluno/escolher-pontos", alunoController.salvarEscolhasPontos);
};
