import { useEffect, useState } from "react";
import "./Solicitacoes.css";

import {
    listarSolicitacoesEnviadas,
    listarSolicitacoesRecebidas,
    aprovarSolicitacao,
    recusarSolicitacao,
    cancelarSolicitacao,
} from "../services/solicitacaoAdocaoService";

export default function Solicitacoes() {
    const [tipo, setTipo] = useState("enviadas");
    const [solicitacoes, setSolicitacoes] = useState([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");

    async function carregarSolicitacoes() {
        setCarregando(true);
        setErro("");
        setMensagem("");

        try {
            const dados =
                tipo === "enviadas"
                    ? await listarSolicitacoesEnviadas()
                    : await listarSolicitacoesRecebidas();

            setSolicitacoes(dados);
        } catch (error) {
            setErro(error.message);
            setSolicitacoes([]);
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarSolicitacoes();
    }, [tipo]);

    async function executarAcao(id, acao) {
        setErro("");
        setMensagem("");

        try {
            let resultado;

            if (acao === "aprovar") {
                resultado = await aprovarSolicitacao(id);
            } else if (acao === "recusar") {
                resultado = await recusarSolicitacao(id);
            } else {
                resultado = await cancelarSolicitacao(id);
            }

            setSolicitacoes((listaAtual) =>
                listaAtual.map((solicitacao) =>
                    solicitacao.id === id ? resultado : solicitacao
                )
            );

            setMensagem("Operação realizada com sucesso.");

            await carregarSolicitacoes();
        } catch (error) {
            setErro(error.message);
        }
    }

    function formatarData(data) {
        if (!data) return "Data não informada";

        return new Date(data).toLocaleString("pt-BR");
    }

    function traduzirStatus(status) {
        const statusTraduzidos = {
            PENDENTE: "Pendente",
            APROVADA: "Aprovada",
            RECUSADA: "Recusada",
            CANCELADA: "Cancelada",
        };

        return statusTraduzidos[status] || status;
    }

    return (
        <main className="solicitacoes-container">
            <header className="solicitacoes-header">
                <div>
                    <span className="solicitacoes-identidade">
                        Conexão Pet
                    </span>

                    <h1>Solicitações de Adoção</h1>

                    <p>
                        Acompanhe suas solicitações e gerencie os interessados
                        nos seus anúncios.
                    </p>
                </div>

                <a href="/" className="solicitacoes-voltar">
                    Voltar ao painel
                </a>
            </header>

            <section className="solicitacoes-conteudo">
                <div className="solicitacoes-abas">
                    <button
                        type="button"
                        className={tipo === "enviadas" ? "aba ativa" : "aba"}
                        onClick={() => setTipo("enviadas")}
                    >
                        Solicitações enviadas
                    </button>

                    <button
                        type="button"
                        className={tipo === "recebidas" ? "aba ativa" : "aba"}
                        onClick={() => setTipo("recebidas")}
                    >
                        Solicitações recebidas
                    </button>
                </div>

                <div className="solicitacoes-lista-header">
                    <h2>
                        {tipo === "enviadas"
                            ? "Minhas solicitações"
                            : "Solicitações nos meus anúncios"}
                    </h2>

                    <button
                        type="button"
                        className="solicitacoes-atualizar"
                        onClick={carregarSolicitacoes}
                        disabled={carregando}
                    >
                        Atualizar
                    </button>
                </div>

                {erro && (
                    <div className="solicitacoes-alerta erro">
                        {erro}
                    </div>
                )}

                {mensagem && (
                    <div className="solicitacoes-alerta sucesso">
                        {mensagem}
                    </div>
                )}

                {carregando ? (
                    <p className="solicitacoes-vazio">
                        Carregando solicitações...
                    </p>
                ) : solicitacoes.length === 0 ? (
                    <div className="solicitacoes-vazio">
                        <h3>Nenhuma solicitação encontrada</h3>
                        <p>
                            {tipo === "enviadas"
                                ? "Você ainda não enviou solicitações de adoção."
                                : "Seus anúncios ainda não receberam solicitações."}
                        </p>
                    </div>
                ) : (
                    <div className="solicitacoes-grid">
                        {solicitacoes.map((solicitacao) => (
                            <article
                                className="solicitacao-card"
                                key={solicitacao.id}
                            >
                                <div className="solicitacao-card-topo">
                                    <span className="solicitacao-id">
                                        Solicitação #{solicitacao.id}
                                    </span>

                                    <span
                                        className={`solicitacao-status ${solicitacao.status?.toLowerCase()}`}
                                    >
                                        {traduzirStatus(solicitacao.status)}
                                    </span>
                                </div>

                                <h3>{solicitacao.anuncioTitulo}</h3>

                                <p className="solicitacao-informacao">
                                    {tipo === "enviadas"
                                        ? "Anúncio para o qual você demonstrou interesse."
                                        : `Interessado: ${solicitacao.interessadoNome}`}
                                </p>

                                <div className="solicitacao-mensagem">
                                    <strong>Mensagem:</strong>
                                    <p>{solicitacao.mensagem}</p>
                                </div>

                                <p className="solicitacao-data">
                                    Enviada em:{" "}
                                    {formatarData(solicitacao.dataSolicitacao)}
                                </p>

                                {solicitacao.status === "PENDENTE" && (
                                    <div className="solicitacao-acoes">
                                        {tipo === "recebidas" ? (
                                            <>
                                                <button
                                                    type="button"
                                                    className="btn-aprovar"
                                                    onClick={() =>
                                                        executarAcao(
                                                            solicitacao.id,
                                                            "aprovar"
                                                        )
                                                    }
                                                >
                                                    Aprovar
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn-recusar"
                                                    onClick={() =>
                                                        executarAcao(
                                                            solicitacao.id,
                                                            "recusar"
                                                        )
                                                    }
                                                >
                                                    Recusar
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                type="button"
                                                className="btn-cancelar"
                                                onClick={() =>
                                                    executarAcao(
                                                        solicitacao.id,
                                                        "cancelar"
                                                    )
                                                }
                                            >
                                                Cancelar solicitação
                                            </button>
                                        )}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
