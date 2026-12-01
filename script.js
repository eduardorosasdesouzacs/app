



function mostrarPagina(paginaSelecionada) {

    const paginas = [
        "treinos",
        "alimentacao",
        "saude"
    ];

    paginas.forEach(function(pagina) {

        document.getElementById(pagina)
            .classList.add("escondido");

    });

    document.getElementById(paginaSelecionada)
        .classList.remove("escondido");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
function salvarPerfil() {

    const objetivo = document.getElementById("objetivo").value;
    const nivel = document.getElementById("nivel").value;
    const dias = Number(document.getElementById("dias").value);
    const condicao = document.getElementById("condicao").value;
    const mensagem = document.getElementById("mensagemPerfil");

    if (condicao === "") {
        mensagem.textContent = "Informe sua condição de saúde.";
        return;
    }

    if (condicao !== "nao") {
        mensagem.textContent =
            "Procure orientação profissional antes de iniciar um plano personalizado.";
        return;
    }

    gerarTreino(objetivo, nivel, dias);

    document.getElementById("perfil").classList.add("escondido");

    mostrarPagina("treinos");
}
function gerarTreino(objetivo, nivel, dias) {

    const container = document.getElementById("treinoPersonalizado");
const exerciciosPorNivel = {

    iniciante: {
        pernas: ["Sentar e levantar da cadeira",
                 "Agachamento com apoio"],
        bracos: ["Flexão na parede"],
        abdomen: ["Prancha com joelhos apoiados"],
        gluteos: ["Ponte de glúteos"],
        cardio: ["Caminhada", "Marcha no lugar"],
        mobilidade: ["Alongamentos suaves"]
    },

    intermediario: {
        pernas: ["Agachamento livre",
                 "Afundo com apoio"],
        bracos: ["Flexão com joelhos apoiados"],
        abdomen: ["Prancha tradicional"],
        gluteos: ["Ponte de glúteos"],
        cardio: ["Dança", "Caminhada acelerada"],
        mobilidade: ["Mobilidade do quadril"]
    },

    avancado: {
        pernas: ["Agachamento controlado",
                 "Afundo alternado"],
        bracos: ["Flexão tradicional"],
        abdomen: ["Prancha lateral"],
        gluteos: ["Ponte de glúteos com marcha"],
        cardio: ["Circuito de movimentos"],
        mobilidade: ["Mobilidade combinada"]
    }

};
    const exercicios = exerciciosPorNivel[nivel] 
    || exerciciosPorNivel.iniciante;

const modelos = {
    atletico: [
        ...exercicios.cardio,
        ...exercicios.pernas,
        ...exercicios.abdomen
    ],

    massa: [
        ...exercicios.pernas,
        ...exercicios.bracos,
        ...exercicios.gluteos
    ],

    forca: [
        ...exercicios.bracos,
        ...exercicios.pernas,
        ...exercicios.abdomen
    ],

    resistencia: [
        ...exercicios.cardio,
        ...exercicios.pernas
    ],

    mobilidade: [
        ...exercicios.mobilidade
    ]
};

    const semana = [
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
        "Domingo"
    ];

    const distribuicao = {
        2: [0, 3],
        3: [0, 2, 4],
        4: [0, 1, 3, 5],
        5: [0, 1, 2, 4, 5]
    };

    let atividades = [...modelos[objetivo]];

if (nivel === "intermediario") {
    atividades.push(
        "Exercícios de coordenação",
        "Movimentos de equilíbrio dinâmico",
        "Atividades de mobilidade"
    );
}

if (nivel === "avancado") {
    atividades.push(
        "Variações de exercícios funcionais",
        "Circuito de coordenação",
        "Prática de técnicas de movimento"
    );
}

document.getElementById("nivelAtual").textContent =
    "Nível atual: " + nivel;
    const diasAtivos = distribuicao[dias];

    container.innerHTML = "";

    let contador = 0;

    semana.forEach(function(dia, indice) {

        if (diasAtivos.includes(indice)) {

            const atividade =
                atividades[contador % atividades.length];

            contador++;

            container.innerHTML += `
                <div class="card">
                    <h3>${dia}</h3>
                    <p>${atividade}</p>
                    <p>Nível informado: ${nivel}</p>
                    <p>Respeite seus limites e faça pausas.</p>
                </div>
            `;

        } else {

            container.innerHTML += `
                <div class="card">
                    <h3>${dia}</h3>
                    <p>Descanso e recuperação.</p>
                </div>
            `;

        }

    });

}
function evoluirNivel() {

    const nivel = document.getElementById("nivel");
    const mensagem = document.getElementById("mensagemEvolucao");

    if (nivel.value === "iniciante") {

        nivel.value = "intermediario";

    } else if (nivel.value === "intermediario") {

        nivel.value = "avancado";

    } else {

        mensagem.textContent =
            "Você já está no nível máximo!";
        return;
    }

    atualizarNivel();
}

function reduzirNivel() {

    const nivel = document.getElementById("nivel");

    if (nivel.value === "avancado") {

        nivel.value = "intermediario";

    } else {

        nivel.value = "iniciante";
    }

    atualizarNivel();
}

function atualizarNivel() {

    const objetivo = document.getElementById("objetivo").value;
    const nivel = document.getElementById("nivel").value;
    const dias = Number(document.getElementById("dias").value);

    document.getElementById("nivelAtual").textContent =
        "Nível atual: " + nivel;

    document.getElementById("mensagemEvolucao").textContent =
        "Nível atualizado com sucesso!";

    salvarPerfil();
}