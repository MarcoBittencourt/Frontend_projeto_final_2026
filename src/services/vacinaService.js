import { apiFetch, lerErro, conteudoDaPagina } from "./api";

// Listar vacinas
export async function listarVacinas() {
    const resposta = await apiFetch("/vacinas?size=1000");

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Erro ao carregar as vacinas."));
    }

    return conteudoDaPagina(await resposta.json());
}

// Cadastrar vacina
export async function cadastrarVacina(vacina) {
    const resposta = await apiFetch("/vacinas", {
        method: "POST",
        body: JSON.stringify({
            nome: vacina.nome.trim(),
            descricao: vacina.descricao.trim(),
        }),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível cadastrar a vacina."));
    }

    return resposta.json();
}

// Atualizar vacina
export async function atualizarVacina(id, dados) {
    const resposta = await apiFetch(`/vacinas/${id}`, {
        method: "PUT",
        body: JSON.stringify({
            nome: dados.nome.trim(),
            descricao: dados.descricao.trim(),
        }),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível atualizar a vacina."));
    }

    return resposta.json();
}

// Excluir vacina
export async function excluirVacina(id) {
    const resposta = await apiFetch(`/vacinas/${id}`, { method: "DELETE" });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível excluir a vacina."));
    }
}
