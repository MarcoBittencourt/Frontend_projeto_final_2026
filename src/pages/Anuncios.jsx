
import { useEffect, useState } from "react";
import "./Anuncios.css";

import {
    listarTodosAnuncios,
} from "../services/anuncioService";

import {
    enviarSolicitacao,
} from "../services/solicitacaoAdocaoService";

export default function Anuncios() {
    const [anuncios, setAnuncios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");

    async function carregarAnuncios() {
        try {
            setCarregando(true);
            setErro("");

            const dados = await listarTodosAnuncios();
            setAnuncios(dados);
        } catch (error) {
            setErro(error.message || "Erro ao carregar anúncios.");
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarAnuncios();
    }, []);

    async function solicitarAdocao(anuncio) {
        const mensagemSolicitacao = window.prompt(
            `Escreva uma mensagem para o anunciante de "${anuncio.nomeAnimal}":`
        );

        if (mensagemSolicitacao === null) return;

        if (!mensagemSolicitacao.trim()) {
            alert("Digite uma mensagem antes de enviar.");
            return;
        }

        try {
            await enviarSolicitacao(
                anuncio.id,
                mensagemSolicitacao.trim()
            );

            alert("Solicitação de adoção enviada com sucesso!");
        } catch (error) {
            alert(error.message || "Não foi possível enviar a solicitação.");
        }
    }

    function formatarData(data) {
        if (!data) return "Data não informada";

        return new Date(data).toLocaleString("pt-BR");
    }

    const totalDisponiveis = anuncios.filter(
        (anuncio) => anuncio.status === "DISPONIVEL"
    ).length;

    return (
        <main className="anuncios-container">
            <div className="anuncios-decor decor-top"></div>
            <div className="anuncios-decor decor-bottom"></div>

            <div className="anuncios-wrapper">
                <header className="anuncios-hero">
                    <div className="anuncios-brand-row">
                        <div className="anuncios-logo">
                            <svg viewBox="0 0 100 100" fill="none">
                                <path
                                    d="M20 45V77C20 80 23 82 26 81L50 72L74 81C77 82 80 80 80 77V45"
                                    stroke="currentColor"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M12 46L50 13L88 46"
                                    stroke="currentColor"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <circle cx="50" cy="43" r="7" fill="currentColor" />
                                <circle cx="38" cy="34" r="5" fill="currentColor" />
                                <circle cx="62" cy="34" r="5" fill="currentColor" />
                                <circle cx="33" cy="46" r="5" fill="currentColor" />
                                <circle cx="67" cy="46" r="5" fill="currentColor" />
                            </svg>
                        </div>

                        <div>
                            <span className="hero-badge">Conexão Pet</span>
                            <h1>Anúncios de Adoção</h1>
                            <p>
                                Adote. Cuide. Faça a diferença. Encontre
                                animais disponíveis para um novo lar.
                            </p>
                        </div>
                    </div>

                    <div className="hero-actions">
                        <div className="hero-stats">
                            <div>
                                <strong>{anuncios.length}</strong>
                                <span>Total</span>
                            </div>
                            <div>
                                <strong>{totalDisponiveis}</strong>
                                <span>Disponíveis</span>
                            </div>
                        </div>

                        <a href="/" className="btn-voltar">
                            ← Voltar ao Painel
                        </a>
                    </div>
                </header>

                <section className="anuncios-main-card">
                    <aside className="anuncios-side-brand">
                        <div>
                            <div className="side-animals">
                                <span className="animal-dog">🐶</span>
                                <span className="animal-cat">🐱</span>
                                <span className="animal-heart">♡</span>
                            </div>

                            <h2>
                                Adoção
                                <span>Responsável</span>
                            </h2>

                            <p className="side-text">
                                Todo animal merece um lar cheio de amor.
                                Encontre seu novo companheiro.
                            </p>
                        </div>
                    </aside>

                    <div className="anuncios-form-panel">
                        <div className="form-header">
                            <h2>Encontre seu novo amigo</h2>
                            <p>
                                Escolha um anúncio disponível e envie
                                uma solicitação de adoção.
                            </p>
                        </div>

                        <p>
                            Para solicitar a adoção, utilize o botão
                            disponível em cada anúncio.
                        </p>
                    </div>
                </section>

                <section className="anuncios-toolbar-card">
                    <div className="toolbar-top">
                        <div className="tabs-group">
                            <button
                                type="button"
                                className="tab-btn ativo"
                            >
                                Todos os Anúncios
                            </button>
                        </div>

                        <button
                            type="button"
                            className="btn-outline"
                            onClick={carregarAnuncios}
                            disabled={carregando}
                        >
                            ↻ Atualizar Lista
                        </button>
                    </div>
                </section>

                {erro && (
                    <p role="alert" className="mensagem-erro">
                        {erro}
                    </p>
                )}

                {carregando && (
                    <p>Carregando anúncios...</p>
                )}

                {!carregando && !erro && anuncios.length === 0 && (
                    <p>Nenhum anúncio encontrado.</p>
                )}

                {!carregando && anuncios.length > 0 && (
                    <section className="anuncios-grid">
                        {anuncios.map((anuncio) => {
                            const disponivel =
                                anuncio.status === "DISPONIVEL";

                            return (
                                <article
                                    className="anuncio-card"
                                    key={anuncio.id}
                                >
                                    <div className="card-top">
                                        <span
                                            className={`status-pill ${
                                                disponivel
                                                    ? "disponivel"
                                                    : "indisponivel"
                                            }`}
                                        >
                                            {anuncio.status}
                                        </span>

                                        <span className="card-id">
                                            #{anuncio.id}
                                        </span>
                                    </div>

                                    <h3>{anuncio.titulo}</h3>

                                    <p className="card-descricao">
                                        {anuncio.descricao}
                                    </p>

                                    <div className="card-tags">
                                        <span>
                                            🐾 {anuncio.nomeAnimal}
                                        </span>
                                        <span>
                                            📂 {anuncio.especie}
                                        </span>
                                        <span>
                                            📏 {anuncio.porte}
                                        </span>
                                    </div>

                                    <div className="card-meta">
                                        <span>
                                            📍 {anuncio.bairroAnunciante}
                                        </span>
                                        <span>
                                            📞 {anuncio.contatoAnunciante}
                                        </span>
                                        <span>
                                            🗓️ {formatarData(anuncio.dataPublicacao)}
                                        </span>
                                    </div>

                                    <div className="card-actions">
                                        {disponivel && (
                                            <button
                                                type="button"
                                                className="btn-acao chat"
                                                onClick={() =>
                                                    solicitarAdocao(anuncio)
                                                }
                                            >
                                                Solicitar Adoção
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}
            </div>
        </main>
    );
}
