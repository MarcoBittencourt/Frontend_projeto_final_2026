
import { useEffect, useState } from "react";
import "./Anuncios.css";

import {
    listarTodosAnuncios,
    listarMeusAnuncios,
    cadastrarAnuncio,
    atualizarAnuncio,
    removerAnuncio,
} from "../services/anuncioService";

import { listarAnimais } from "../services/animalService";

import {
    enviarSolicitacao,
} from "../services/solicitacaoAdocaoService";

const formularioInicial = {
    titulo: "",
    descricao: "",
    idAnimal: "",
    bairroAnunciante: "",
    contatoAnunciante: "",
    status: "DISPONIVEL",
};

export default function Anuncios() {
    const [todosAnuncios, setTodosAnuncios] = useState([]);
    const [meusAnuncios, setMeusAnuncios] = useState([]);
    const [aba, setAba] = useState("todos");
    const [animais, setAnimais] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [editandoId, setEditandoId] = useState(null);
    const [salvando, setSalvando] = useState(false);
    const [erroForm, setErroForm] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");

    async function carregarAnuncios() {
        try {
            setCarregando(true);
            setErro("");

            const [todos, meus] = await Promise.all([
                listarTodosAnuncios(),
                listarMeusAnuncios(),
            ]);

            setTodosAnuncios(todos);
            setMeusAnuncios(meus);
        } catch (error) {
            setErro(error.message || "Erro ao carregar anúncios.");
        } finally {
            setCarregando(false);
        }
    }

    async function carregarAnimais() {
        try {
            setAnimais(await listarAnimais());
        } catch {
            setAnimais([]);
        }
    }

    useEffect(() => {
        carregarAnuncios();
        carregarAnimais();
    }, []);

    function alterarCampo(e) {
        const { name, value } = e.target;

        setFormulario((anterior) => ({ ...anterior, [name]: value }));
    }

    function limparFormulario() {
        setFormulario(formularioInicial);
        setEditandoId(null);
        setErroForm("");
    }

    async function salvarAnuncio(e) {
        e.preventDefault();
        setErroForm("");

        if (!formulario.idAnimal) {
            setErroForm("Selecione o animal do anúncio.");
            return;
        }

        try {
            setSalvando(true);

            if (editandoId !== null) {
                await atualizarAnuncio(editandoId, formulario);
            } else {
                await cadastrarAnuncio(formulario);
            }

            limparFormulario();
            await carregarAnuncios();
            setAba("meus");
        } catch (error) {
            setErroForm(error.message || "Não foi possível salvar o anúncio.");
        } finally {
            setSalvando(false);
        }
    }

    function editarAnuncio(anuncio) {
        setEditandoId(anuncio.id);
        setErroForm("");
        setFormulario({
            titulo: anuncio.titulo || "",
            descricao: anuncio.descricao || "",
            idAnimal: String(anuncio.idAnimal ?? ""),
            bairroAnunciante: anuncio.bairroAnunciante || "",
            contatoAnunciante: anuncio.contatoAnunciante || "",
            status: anuncio.status || "DISPONIVEL",
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function excluirAnuncio(anuncio) {
        if (!window.confirm(`Excluir o anúncio "${anuncio.titulo}"?`)) return;

        try {
            await removerAnuncio(anuncio.id);

            if (editandoId === anuncio.id) limparFormulario();

            await carregarAnuncios();
        } catch (error) {
            alert(error.message || "Não foi possível excluir o anúncio.");
        }
    }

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

    const anuncios =
    aba === "meus"
        ? meusAnuncios
        : todosAnuncios.filter(
              (anuncio) => anuncio.status === "DISPONIVEL"
          );

    const totalDisponiveis = todosAnuncios.filter(
        (anuncio) => anuncio.status === "DISPONIVEL"
    ).length;

    // Um animal só pode ter um anúncio
    const idsComAnuncio = new Set(
        todosAnuncios.map((anuncio) => Number(anuncio.idAnimal))
    );

    const animaisDisponiveis = animais.filter(
        (animal) =>
            !idsComAnuncio.has(Number(animal.id)) ||
            Number(animal.id) === Number(formulario.idAnimal)
    );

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
                                <strong>{todosAnuncios.length}</strong>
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
                            <h2>
                                {editandoId !== null
                                    ? "Editar anúncio"
                                    : "Novo anúncio"}
                            </h2>
                            <p>
                                Publique um animal para adoção. Para adotar,
                                use o botão em cada anúncio da lista.
                            </p>
                        </div>

                        <form className="anuncio-form" onSubmit={salvarAnuncio}>
                            <div className="form-field">
                                <label htmlFor="titulo">Título *</label>
                                <div className="anuncio-input-group">
                                    <input
                                        id="titulo"
                                        name="titulo"
                                        value={formulario.titulo}
                                        onChange={alterarCampo}
                                        maxLength={120}
                                        placeholder="Ex.: Thor procura um lar"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-field">
                                <label htmlFor="descricao">Descrição *</label>
                                <textarea
                                    id="descricao"
                                    name="descricao"
                                    className="anuncio-textarea"
                                    value={formulario.descricao}
                                    onChange={alterarCampo}
                                    maxLength={1000}
                                    rows={3}
                                    placeholder="Conte sobre o animal..."
                                    required
                                />
                            </div>

                            <div className="form-grid-2">
                                <div className="form-field">
                                    <label htmlFor="idAnimal">Animal *</label>
                                    <div className="anuncio-input-group">
                                        <select
                                            id="idAnimal"
                                            name="idAnimal"
                                            value={formulario.idAnimal}
                                            onChange={alterarCampo}
                                            required
                                        >
                                            <option value="">
                                                {animaisDisponiveis.length === 0
                                                    ? "Nenhum animal disponível"
                                                    : "Selecione um animal"}
                                            </option>
                                            {animaisDisponiveis.map((animal) => (
                                                <option
                                                    key={animal.id}
                                                    value={animal.id}
                                                >
                                                    {animal.nome}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-field">
                                    <label htmlFor="status">Status</label>
                                    <div className="anuncio-input-group">
                                        <select
                                            id="status"
                                            name="status"
                                            value={formulario.status}
                                            onChange={alterarCampo}
                                        >
                                            <option value="DISPONIVEL">Disponível</option>
                                            <option value="RASCUNHO">Rascunho</option>
                                            <option value="INDISPONIVEL">Indisponível</option>
                                            <option value="ENCERRADO">Encerrado</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-grid-2">
                                <div className="form-field">
                                    <label htmlFor="bairroAnunciante">Bairro *</label>
                                    <div className="anuncio-input-group">
                                        <input
                                            id="bairroAnunciante"
                                            name="bairroAnunciante"
                                            value={formulario.bairroAnunciante}
                                            onChange={alterarCampo}
                                            placeholder="Seu bairro"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-field">
                                    <label htmlFor="contatoAnunciante">Contato *</label>
                                    <div className="anuncio-input-group">
                                        <input
                                            id="contatoAnunciante"
                                            name="contatoAnunciante"
                                            value={formulario.contatoAnunciante}
                                            onChange={alterarCampo}
                                            placeholder="E-mail ou telefone"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {animais.length === 0 && (
                                <p>
                                    Você ainda não tem animais cadastrados.{" "}
                                    <a href="/animais">Cadastre um animal</a>{" "}
                                    para poder anunciar.
                                </p>
                            )}

                            {erroForm && (
                                <p
                                    role="alert"
                                    style={{ color: "#b3261e", fontWeight: 700 }}
                                >
                                    {erroForm}
                                </p>
                            )}

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={salvando}
                                >
                                    {salvando
                                        ? "Salvando..."
                                        : editandoId !== null
                                          ? "Salvar alterações"
                                          : "Publicar anúncio"}
                                </button>

                                {editandoId !== null && (
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={limparFormulario}
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </section>

                <section className="anuncios-toolbar-card">
                    <div className="toolbar-top">
                        <div className="tabs-group">
                            <button
                                type="button"
                                className={`tab-btn ${aba === "todos" ? "ativo" : ""}`}
                                onClick={() => setAba("todos")}
                            >
                                Todos os Anúncios
                            </button>

                            <button
                                type="button"
                                className={`tab-btn ${aba === "meus" ? "ativo" : ""}`}
                                onClick={() => setAba("meus")}
                            >
                                Meus Anúncios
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
                    <p>
                        {aba === "meus"
                            ? "Você ainda não publicou nenhum anúncio."
                            : "Nenhum anúncio encontrado."}
                    </p>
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
                                        {aba === "meus" ? (
                                            <>
                                                <button
                                                    type="button"
                                                    className="btn-acao editar"
                                                    onClick={() =>
                                                        editarAnuncio(anuncio)
                                                    }
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn-acao excluir"
                                                    onClick={() =>
                                                        excluirAnuncio(anuncio)
                                                    }
                                                >
                                                    Excluir
                                                </button>
                                            </>
                                        ) : (
                                            disponivel && (
                                                <button
                                                    type="button"
                                                    className="btn-acao chat"
                                                    onClick={() =>
                                                        solicitarAdocao(anuncio)
                                                    }
                                                >
                                                    Solicitar Adoção
                                                </button>
                                            )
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