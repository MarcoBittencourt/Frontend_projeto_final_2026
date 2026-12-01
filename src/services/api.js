const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

const MODO_DESENVOLVIMENTO =
    import.meta.env.VITE_MODO_DESENVOLVIMENTO === "true";

// Chaves utilizadas no navegador
const CHAVES = {
    token: "token",
    usuarios: "dev_usuarios",
    animais: "dev_animais",
    categorias: "dev_categorias",
    vacinas: "dev_vacinas",
    vacinacoes: "dev_vacinacoes",
};

// --------------------------------------------------
// ARMAZENAMENTO LOCAL
// --------------------------------------------------

function buscarDados(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || [];
    } catch {
        return [];
    }
}

function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function gerarToken() {
    return "dev-token-" + Date.now() + "-" +
        Math.random().toString(36).substring(2);
}

// --------------------------------------------------
// AUTENTICAÇÃO
// --------------------------------------------------

export function getToken() {
    return localStorage.getItem(CHAVES.token);
}

export function salvarToken(token) {
    localStorage.setItem(CHAVES.token, token);
}

export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("dev_usuario_logado");
}

export function estaLogado() {
    return !!getToken();
}

// --------------------------------------------------
// USUÁRIOS
// --------------------------------------------------

export function listarUsuariosLocais() {
    return buscarDados(CHAVES.usuarios);
}

export function cadastrarUsuarioLocal(usuario) {
    const usuarios = buscarDados(CHAVES.usuarios);

    const emailExiste = usuarios.some(
        (u) => u.email === usuario.email
    );

    if (emailExiste) {
        throw new Error("Este e-mail já está cadastrado.");
    }

    const novoUsuario = {
        ...usuario,
        id: Date.now(),
        perfil: "USER",
    };

    usuarios.push(novoUsuario);
    salvarDados(CHAVES.usuarios, usuarios);

    return novoUsuario;
}

// --------------------------------------------------
// SIMULAÇÃO DAS REQUISIÇÕES
// --------------------------------------------------

function respostaLocal(dados, status = 200) {
    return {
        ok: status >= 200 && status < 300,
        status,
        json: async () => dados,
    };
}

async function apiFetchLocal(caminho, opcoes = {}) {
    const metodo = (opcoes.method || "GET").toUpperCase();

    let dados = {};

    if (opcoes.body) {
        dados = JSON.parse(opcoes.body);
    }

    // Cadastro de usuário
    if (caminho === "/usuarios" && metodo === "POST") {
        try {
            const usuario = cadastrarUsuarioLocal(dados);
            return respostaLocal(usuario, 201);
        } catch (erro) {
            return respostaLocal(
                { mensagem: erro.message },
                409
            );
        }
    }

    // Listagem de usuários
    if (caminho === "/usuarios" && metodo === "GET") {
        return respostaLocal(listarUsuariosLocais());
    }

    // Busca do usuário autenticado
    if (caminho === "/usuarios/me" && metodo === "GET") {
        const id = localStorage.getItem("dev_usuario_logado");

        const usuario = listarUsuariosLocais().find(
            (u) => String(u.id) === String(id)
        );

        if (!usuario) {
            return respostaLocal(
                { mensagem: "Usuário não encontrado." },
                404
            );
        }

        return respostaLocal(usuario);
    }

    // Cadastro e listagem de animais, categorias e vacinas
    const recursos = {
        "/animais": CHAVES.animais,
        "/categorias": CHAVES.categorias,
        "/vacinas": CHAVES.vacinas,
        "/vacinacoes": CHAVES.vacinacoes,
    };

    const chave = recursos[caminho];

    if (chave) {
        const lista = buscarDados(chave);

        if (metodo === "GET") {
            return respostaLocal(lista);
        }

        if (metodo === "POST") {
            const novo = {
                ...dados,
                id: Date.now(),
            };

            lista.push(novo);
            salvarDados(chave, lista);

            return respostaLocal(novo, 201);
        }
    }

    return respostaLocal(
        {
            mensagem: `Rota local não implementada: ${metodo} ${caminho}`,
        },
        404
    );
}

// --------------------------------------------------
// REQUISIÇÕES À API
// --------------------------------------------------

export async function apiFetch(caminho, opcoes = {}) {
    if (MODO_DESENVOLVIMENTO) {
        return apiFetchLocal(caminho, opcoes);
    }

    const token = getToken();

    // Em upload (FormData) o navegador define o Content-Type com o boundary
    const ehFormData = opcoes.body instanceof FormData;

    const resposta = await fetch(`${API_URL}${caminho}`, {
        ...opcoes,
        headers: {
            ...(ehFormData ? {} : { "Content-Type": "application/json" }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...opcoes.headers,
        },
    });

    if (resposta.status === 401) {
        logout();
        window.location.href = "/login";
    }

    return resposta;
}

// O back devolve { mensagem, campos }. Monta um texto pra mostrar na tela.
export async function lerErro(resposta, padrao = "Erro inesperado.") {
    try {
        const corpo = await resposta.json();

        if (corpo.campos && Object.keys(corpo.campos).length > 0) {
            return Object.values(corpo.campos).join(" ");
        }

        return corpo.mensagem || padrao;
    } catch {
        return padrao;
    }
}

// Listagens paginadas do Spring vêm como { content: [...] }
export function conteudoDaPagina(dados) {
    return Array.isArray(dados) ? dados : dados?.content ?? [];
}

// A foto vem com url relativa ("/animais/1/fotos/3")
export function urlFoto(url) {
    return `${API_URL}${url}`;
}

// --------------------------------------------------
// CADASTRO DE USUÁRIO
// --------------------------------------------------

export async function cadastrarUsuario(usuario) {
    if (MODO_DESENVOLVIMENTO) {
        return cadastrarUsuarioLocal(usuario);
    }

    // "preferencias" ainda não existe no back, então não é enviada
    // eslint-disable-next-line no-unused-vars
    const { preferencias, ...corpo } = usuario;

    const resposta = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
    });

    if (!resposta.ok) {
        throw new Error(
            await lerErro(resposta, "Não foi possível realizar o cadastro.")
        );
    }

    return resposta.json();
}

// --------------------------------------------------
// LOGIN
// --------------------------------------------------

export async function login(email, senha) {
    if (MODO_DESENVOLVIMENTO) {
        const usuarios = listarUsuariosLocais();

        const usuario = usuarios.find(
            (u) => u.email === email && u.senha === senha
        );

        if (!usuario) {
            throw new Error("E-mail ou senha inválidos.");
        }

        const token = gerarToken();

        salvarToken(token);

        localStorage.setItem(
            "dev_usuario_logado",
            String(usuario.id)
        );

        return {
            token,
            usuario,
        };
    }

    const resposta = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
    });

    if (resposta.status === 401 || resposta.status === 403) {
        throw new Error("E-mail ou senha inválidos.");
    }

    if (!resposta.ok) {
        throw new Error("Não foi possível entrar. Tente novamente.");
    }

    const dados = await resposta.json();

    if (!dados.token) {
        throw new Error("O servidor não retornou um token válido.");
    }

    salvarToken(dados.token);

    return dados;
}

// --------------------------------------------------
// MODO ATUAL
// --------------------------------------------------

export function modoDesenvolvimentoAtivo() {
    return MODO_DESENVOLVIMENTO;
}