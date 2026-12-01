import { apiFetch } from "./api";

async function lerErro(resposta, padrao) {
    const corpo = await resposta.json().catch(() => ({}));

    if (corpo.mensagem) {
        return corpo.mensagem;
    }

    if (resposta.status === 403) {
        return "Você não tem permissão para realizar esta ação.";
    }

    if (resposta.status === 404) {
        return "Solicitação não encontrada.";
    }

    if (resposta.status === 409) {
        return "Não foi possível realizar esta operação devido a uma regra de negócio.";
    }

    return padrao;
}

export async function enviarSolicitacao(anuncioId, mensagem) {
    const resposta = await apiFetch(`/solicitacoes/anuncios/${anuncioId}`, {
        method: "POST",
        body: JSON.stringify({ mensagem }),
    });

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Não foi possível enviar a solicitação.")
        );
    }

    return resposta.json();
}

export async function listarSolicitacoesEnviadas() {
    const resposta = await apiFetch("/solicitacoes/enviadas");

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Erro ao carregar suas solicitações.")
        );
    }

    return resposta.json();
}

export async function listarSolicitacoesRecebidas() {
    const resposta = await apiFetch("/solicitacoes/recebidas");

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Erro ao carregar solicitações recebidas.")
        );
    }

    return resposta.json();
}

export async function aprovarSolicitacao(id) {
    const resposta = await apiFetch(`/solicitacoes/${id}/aprovar`, {
        method: "PATCH",
    });

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Não foi possível aprovar a solicitação.")
        );
    }

    return resposta.json();
}

export async function recusarSolicitacao(id) {
    const resposta = await apiFetch(`/solicitacoes/${id}/recusar`, {
        method: "PATCH",
    });

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Não foi possível recusar a solicitação.")
        );
    }

    return resposta.json();
}

export async function cancelarSolicitacao(id) {
    const resposta = await apiFetch(`/solicitacoes/${id}/cancelar`, {
        method: "PATCH",
    });

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Não foi possível cancelar a solicitação.")
        );
    }

    return resposta.json();
}
