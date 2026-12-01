import { apiFetch, lerErro, conteudoDaPagina } from "./api";

export async function listarCategorias() {
    const resposta = await apiFetch("/categorias?size=1000");

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Erro ao carregar as categorias."));
    }

    return conteudoDaPagina(await resposta.json());
}

export async function cadastrarCategoria(categoria) {
    const resposta = await apiFetch("/categorias", {
        method: "POST",
        body: JSON.stringify({
            nome: categoria.nome.trim(),
            descricao: categoria.descricao.trim(),
        }),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível cadastrar a categoria."));
    }

    return resposta.json();
}

export async function atualizarCategoria(id, dados) {
    const resposta = await apiFetch(`/categorias/${id}`, {
        method: "PUT",
        body: JSON.stringify({
            nome: dados.nome.trim(),
            descricao: dados.descricao.trim(),
        }),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível atualizar a categoria."));
    }

    return resposta.json();
}

export async function excluirCategoria(id) {
    const resposta = await apiFetch(`/categorias/${id}`, { method: "DELETE" });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível excluir a categoria."));
    }
}
