// Lista inicial com 3 eventos cadastrados para demonstração (Requisito 7)
let eventos = [
    {
        id: 1,
        nome: "Workshop de HTML e CSS na Prática",
        categoria: "Workshop",
        data: "2026-12-10",
        descricao: "Construção de layouts responsivos utilizando Flexbox e boas práticas semânticas.",
        realizado: false
    },
    {
        id: 2,
        nome: "Palestra: Carreira em Desenvolvimento Web",
        categoria: "Palestra",
        data: "2026-12-2",
        descricao: "Bate-papo com profissionais da área sobre o mercado de tecnologia e portfólio.",
        realizado: true
    },
    {
        id: 3,
        nome: "Curso Intensivo de JavaScript e DOM",
        categoria: "Curso",
        data: "2026-12-15",
        descricao: "Manipulação dinâmica de elementos, eventos e lógica de programação para web.",
        realizado: false
    }
];

// Aqui seleciona os elementos do DOM
const formEvento = document.querySelector("#form-evento");
const inputNome = document.querySelector("#nome-evento");
const selectCategoria = document.querySelector("#categoria-evento");
const inputData = document.querySelector("#data-evento");
const inputDescricao = document.querySelector("#descricao-evento");
const mensagemErro = document.querySelector("#mensagem-erro");

const listaEventos = document.querySelector("#lista-eventos");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroSituacao = document.querySelector("#filtro-situacao");

const totalEventosEl = document.querySelector("#total-eventos");
const realizadosEl = document.querySelector("#eventos-realizados");
const pendentesEl = document.querySelector("#eventos-pendentes");

// Função para atualizar os indicadores do painel
function atualizarIndicadores() {
    const total = eventos.length;
    const realizados = eventos.filter(evento => evento.realizado === true).length;
    const pendentes = total - realizados;

    totalEventosEl.textContent = total;
    realizadosEl.textContent = realizados;
    pendentesEl.textContent = pendentes;
}

// Função para formatar data (AAAA-MM-DD para DD/MM/AAAA)
function formatarData(dataISO) {
    const partes = dataISO.split("-");
    if (partes.length !== 3) return dataISO;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Função para renderizar os cards na tela considerando os filtros
function renderizarEventos() {
    listaEventos.innerHTML = "";

    const catSelecionada = filtroCategoria.value;
    const sitSelecionada = filtroSituacao.value;

    const eventosFiltrados = eventos.filter(evento => {
        const passaCategoria = catSelecionada === "Todas" || evento.categoria === catSelecionada;
        
        let passaSituacao = true;
        if (sitSelecionada === "Pendente") {
            passaSituacao = evento.realizado === false;
        } else if (sitSelecionada === "Realizado") {
            passaSituacao = evento.realizado === true;
        }

        return passaCategoria && passaSituacao;
    });

    if (eventosFiltrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "Nenhum evento encontrado para os filtros selecionados.";
        listaEventos.appendChild(aviso);
        return;
    }

    eventosFiltrados.forEach(evento => {
        // Criação do card principal
        const card = document.createElement("article");
        card.classList.add("evento-card");
        if (evento.realizado) {
            card.classList.add("concluido");
        }

        // Topo do card (Categoria e Situação)
        const topo = document.createElement("div");
        topo.classList.add("card-topo");

        const badgeCat = document.createElement("span");
        badgeCat.classList.add("badge-categoria");
        badgeCat.textContent = evento.categoria;

        const badgeSit = document.createElement("span");
        badgeSit.classList.add("badge-situacao");
        badgeSit.textContent = evento.realizado ? "Evento realizado" : "Pendente";

        topo.appendChild(badgeCat);
        topo.appendChild(badgeSit);

        // Informações do evento
        const titulo = document.createElement("h3");
        titulo.textContent = evento.nome;

        const dataEl = document.createElement("p");
        dataEl.textContent = `Data: ${formatarData(evento.data)}`;

        const descEl = document.createElement("p");
        descEl.textContent = evento.descricao;

        // Botões de ação
        const acoes = document.createElement("div");
        acoes.classList.add("card-acoes");

        const btnConcluir = document.createElement("button");
        btnConcluir.classList.add("btn-concluir");
        btnConcluir.textContent = evento.realizado ? "Concluído" : "Concluir";
        btnConcluir.disabled = evento.realizado;
        btnConcluir.addEventListener("click", () => concluirEvento(evento.id));

        const btnExcluir = document.createElement("button");
        btnExcluir.classList.add("btn-excluir");
        btnExcluir.textContent = "Excluir";
        btnExcluir.addEventListener("click", () => excluirEvento(evento.id));

        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnExcluir);

        
        card.appendChild(topo);
        card.appendChild(titulo);
        card.appendChild(dataEl);
        card.appendChild(descEl);
        card.appendChild(acoes);

        listaEventos.appendChild(card);
    });
}

// Função para cadastrar novo evento com validação
function cadastrarEvento(event) {
    event.preventDefault();

    const nome = inputNome.value.trim();
    const categoria = selectCategoria.value;
    const data = inputData.value;
    const descricao = inputDescricao.value.trim();

    if (nome === "" || categoria === "" || data === "" || descricao === "") {
        mensagemErro.textContent = "Por favor, preencha todos os campos obrigatórios antes de cadastrar.";
        mensagemErro.className = "erro-visivel";
        return;
    }

    mensagemErro.className = "erro-oculto";

    const novoEvento = {
        id: Date.now(),
        nome: nome,
        categoria: categoria,
        data: data,
        descricao: descricao,
        realizado: false
    };

    eventos.push(novoEvento);
    formEvento.reset();

    atualizarIndicadores();
    renderizarEventos();
}

// Função para concluir um evento
function concluirEvento(id) {
    const eventoEncontrado = eventos.find(evento => evento.id === id);
    if (eventoEncontrado) {
        eventoEncontrado.realizado = true;
        atualizarIndicadores();
        renderizarEventos();
    }
}

// Função para excluir um evento
function excluirEvento(id) {
    eventos = eventos.filter(evento => evento.id !== id);
    atualizarIndicadores();
    renderizarEventos();
}

formEvento.addEventListener("submit", cadastrarEvento);
filtroCategoria.addEventListener("change", renderizarEventos);
filtroSituacao.addEventListener("change", renderizarEventos);

// Inicialização da página
atualizarIndicadores();
renderizarEventos();