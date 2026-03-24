import Empresa from "./EmpresaModel.js";
import Rota from "./RotaModel.js";
import Ponto from "./PontoModel.js";
import RotaPonto from "./RotaPontoModel.js";
import Plano from "./PlanoModel.js";
import Aluno from "./AlunoModel.js";
import Corrida from "./CorridaModel.js";
import PassageiroLog from "./PassageiroLogModel.js";
import Pagamento from "./PagamentoModel.js";
import EmpresaAluno from "./EmpresaAlunoModel.js";
import TokenAcesso from "./TokenAcessoModel.js";
import SolicitacaoVinculo from "./SolicitacaoVinculoModel.js";
import RotaPassageiro from "./RotaPassageiroModel.js";

const shouldForceSync = process.env.DB_SYNC_FORCE === "true";
const shouldAlterSync = process.env.DB_SYNC_ALTER !== "false";

const syncOptions = {
  force: shouldForceSync,
  alter: !shouldForceSync && shouldAlterSync,
};

Rota.hasMany(RotaPonto, {
  as: "pontos",
  foreignKey: "idRota",
});

RotaPonto.belongsTo(Rota, {
  as: "rota",
  foreignKey: "idRota",
});

RotaPonto.belongsTo(Ponto, {
  as: "ponto",
  foreignKey: "idPonto",
});

Ponto.hasMany(RotaPonto, {
  as: "rotaPontos",
  foreignKey: "idPonto",
});

(async () => {
  await Empresa.sync(syncOptions);
  await Plano.sync(syncOptions);
  await Rota.sync(syncOptions);
  await Ponto.sync(syncOptions);
  await RotaPonto.sync(syncOptions);
  await Aluno.sync(syncOptions);
  await EmpresaAluno.sync(syncOptions);
  await TokenAcesso.sync(syncOptions);
  await SolicitacaoVinculo.sync(syncOptions);
  await Corrida.sync(syncOptions);
  await PassageiroLog.sync(syncOptions);
  await Pagamento.sync(syncOptions);
  await RotaPassageiro.sync(syncOptions);
})();
