import { apiFetch, lerErro, conteudoDaPagina } from "./api";

function validarDatas(dados) {
    if (dados.dataValidade < dados.dataAplicacao) {
        throw new Error(
            "A data de validade não pode ser anterior à data de aplicação."
        );
    }
}

function montarCorpo(dados) {
    return JSON.stringify({
        vacinaId: Number(dados.vacinaId),
        dataAplicacao: dados.dataAplicacao,
        dataValidade: dados.dataValidade,
    });
}

// Histórico de vacinação de UM animal
export async function listarHistorico(animalId) {
    const resposta = await apiFetch(`/animais/${animalId}/vacinas?size=1000`);

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Erro ao carregar o histórico de vacinação."));
    }

    return conteudoDaPagina(await resposta.json());
}

// Cadastrar aplicação de vacina (dados.animalId diz de qual animal é)
export async function cadastrarAplicacao(dados) {
    validarDatas(dados);

    const resposta = await apiFetch(`/animais/${dados.animalId}/vacinas`, {
        method: "POST",
        body: montarCorpo(dados),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível registrar a vacinação."));
    }

    return resposta.json();
}

// Atualizar aplicação
export async function atualizarAplicacao(id, dados) {
    validarDatas(dados);

    const resposta = await apiFetch(`/animais/${dados.animalId}/vacinas/${id}`, {
        method: "PUT",
        body: montarCorpo(dados),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível atualizar a vacinação."));
    }

    return resposta.json();
}

// Excluir aplicação
export async function excluirAplicacao(animalId, id) {
    const resposta = await apiFetch(`/animais/${animalId}/vacinas/${id}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível excluir a vacinação."));
    }
}
