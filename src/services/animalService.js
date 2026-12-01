import { apiFetch, lerErro, conteudoDaPagina, urlFoto } from "./api";

function montarCorpo(animal) {
    return JSON.stringify({
        nome: animal.nome.trim(),
        idade: Number(animal.idade),
        descricao: animal.descricao.trim(),
        sexo: animal.sexo,
        peso: Number(animal.peso),
        porte: animal.porte,
        raca: (animal.raca || "").trim(),
        categoriaId: Number(animal.categoriaId),
    });
}

async function listarFotos(animalId) {
    const resposta = await apiFetch(`/animais/${animalId}/fotos`);

    if (!resposta.ok) return [];

    return resposta.json();
}

// Listar todos os animais (já com a url da primeira foto, se tiver)
export async function listarAnimais() {
    const resposta = await apiFetch("/animais?size=1000");

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Erro ao carregar os animais."));
    }

    const animais = conteudoDaPagina(await resposta.json());

    return Promise.all(
        animais.map(async (animal) => {
            try {
                const fotos = await listarFotos(animal.id);
                const primeira = fotos[0];

                return {
                    ...animal,
                    fotoId: primeira ? primeira.id : null,
                    foto: primeira ? urlFoto(primeira.url) : "",
                };
            } catch {
                return { ...animal, fotoId: null, foto: "" };
            }
        })
    );
}

// Cadastrar um animal (a foto é enviada à parte, com enviarFoto)
export async function cadastrarAnimal(animal) {
    const resposta = await apiFetch("/animais", {
        method: "POST",
        body: montarCorpo(animal),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível cadastrar o animal."));
    }

    return resposta.json();
}

// Atualizar um animal
export async function atualizarAnimal(id, dados) {
    const resposta = await apiFetch(`/animais/${id}`, {
        method: "PUT",
        body: montarCorpo(dados),
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível atualizar o animal."));
    }

    return resposta.json();
}

// Excluir um animal
export async function excluirAnimal(id) {
    const resposta = await apiFetch(`/animais/${id}`, { method: "DELETE" });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível excluir o animal."));
    }
}

// Upload de foto (multipart, campo "arquivo")
export async function enviarFoto(animalId, arquivo) {
    const formulario = new FormData();
    formulario.append("arquivo", arquivo);

    const resposta = await apiFetch(`/animais/${animalId}/fotos`, {
        method: "POST",
        body: formulario,
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível enviar a foto."));
    }

    return resposta.json();
}

export async function removerFoto(animalId, fotoId) {
    const resposta = await apiFetch(`/animais/${animalId}/fotos/${fotoId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        throw new Error(await lerErro(resposta, "Não foi possível remover a foto."));
    }
}
    