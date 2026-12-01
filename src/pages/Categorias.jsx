import { useEffect, useState } from "react";
import {
    listarCategorias,
    cadastrarCategoria,
    atualizarCategoria,
    excluirCategoria,
} from "../services/CategoriaService";
import "./Categorias.css";

export default function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [editando, setEditando] = useState(null);
    const [erro, setErro] = useState("");

    async function carregar() {
        try {
            setCategorias(await listarCategorias());
        } catch (error) {
            setErro(error.message);
        }
    }

    useEffect(() => {
        carregar();
    }, []);

    function limparFormulario() {
        setNome("");
        setDescricao("");
        setEditando(null);
        setErro("");
    }

    async function salvar(e) {
        e.preventDefault();
        setErro("");

        try {
            const dados = { nome, descricao };

            if (editando !== null) {
                await atualizarCategoria(editando, dados);
            } else {
                await cadastrarCategoria(dados);
            }

            await carregar();
            limparFormulario();
        } catch (error) {
            setErro(error.message);
        }
    }

    function editar(categoria) {
        setEditando(categoria.id);
        setNome(categoria.nome);
        setDescricao(categoria.descricao);
        setErro("");
    }

    async function excluir(id) {
        const confirmar = window.confirm(
            "Deseja realmente excluir esta categoria?"
        );

        if (!confirmar) return;

        try {
            await excluirCategoria(id);
            await carregar();
        } catch (error) {
            setErro(error.message);
            return;
        }

        if (editando === id) {
            limparFormulario();
        }
    }

    return (
        <main className="categorias-container">
            <header className="categorias-header">
                <div>
                    <h1>Categorias de animais</h1>
                    <p>Cadastre e organize as categorias dos animais.</p>
                </div>
            </header>

            <section className="categoria-formulario">
                <h2>
                    {editando !== null ? "Editar categoria" : "Nova categoria"}
                </h2>

                <form onSubmit={salvar}>
                    <label htmlFor="nome">Nome *</label>
                    <input
                        id="nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        maxLength={50}
                        required
                        placeholder="Ex.: Cachorro"
                    />

                    <label htmlFor="descricao">Descrição</label>
                    <textarea
                        id="descricao"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        maxLength={100}
                        placeholder="Descreva a categoria"
                    />

                    {erro && <p className="categoria-erro">{erro}</p>}

                    <div className="categoria-acoes">
                        <button type="submit">
                            {editando !== null ? "Salvar alterações" : "Cadastrar"}
                        </button>

                        {editando !== null && (
                            <button
                                type="button"
                                className="botao-cancelar"
                                onClick={limparFormulario}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className="categoria-lista">
                <h2>Categorias cadastradas ({categorias.length})</h2>

                {categorias.length === 0 ? (
                    <p className="categoria-vazia">
                        Nenhuma categoria cadastrada ainda.
                    </p>
                ) : (
                    <div className="categoria-grid">
                        {categorias.map((categoria) => (
                            <article
                                className="categoria-card"
                                key={categoria.id}
                            >
                                <h3>{categoria.nome}</h3>
                                <p>
                                    {categoria.descricao ||
                                        "Sem descrição cadastrada."}
                                </p>

                                <div className="categoria-acoes">
                                    <button onClick={() => editar(categoria)}>
                                        Editar
                                    </button>

                                    <button
                                        className="botao-excluir"
                                        onClick={() => excluir(categoria.id)}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
