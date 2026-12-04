const visor = document.getElementById("visor");
const limpar = document.getElementById("limpar");
const numeros = document.querySelectorAll(".numero");
const apagar = document.getElementById("apagar");
const operacoes = document.querySelectorAll(".operacao");
const igual = document.getElementById("igual");

// localizar a expressão
const expressao = document.getElementById("expressao");

let primeiroNumero = null;
let operacao = null;
let aguardandoNumero = false;

// função para atualizar a expressão
function atualizarExpressao() {
    if (primeiroNumero !== null && operacao !== null) {
        if (aguardandoNumero) {
            expressao.textContent = primeiroNumero + " " + operacao;
        } else {
            expressao.textContent = primeiroNumero + " " + operacao + " " + visor.textContent;
        }
    } else {
        expressao.textContent = "";
    }
}

// Botão C
limpar.addEventListener("click", function () {
    visor.textContent = "0";
    primeiroNumero = null;
    operacao = null;
    aguardandoNumero = false;

    atualizarExpressao();
});

// Botões numéricos
numeros.forEach(function (botao) {
    botao.addEventListener("click", function () {

        if (aguardandoNumero === true) {
            visor.textContent = "0";
            aguardandoNumero = false;
        }

        if (botao.textContent === ",") {
            if (!visor.textContent.includes(",")) {
                visor.textContent = visor.textContent + ",";
            }
        } else if (visor.textContent === "0") {
            visor.textContent = botao.textContent;
        } else {
            visor.textContent = visor.textContent + botao.textContent;
        }

        atualizarExpressao();
    });
});

// Botão de apagar
apagar.addEventListener("click", function () {
    if (aguardandoNumero) {
        return;
    }

    visor.textContent = visor.textContent.slice(0, -1);

    if (visor.textContent === "" || visor.textContent === "-") {
        visor.textContent = "0";
    }

    atualizarExpressao();
});

// Botões de operações matemáticas
operacoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        primeiroNumero = visor.textContent;
        operacao = botao.textContent;
        aguardandoNumero = true;

        atualizarExpressao();
    });
});

// Botão de igual
igual.addEventListener("click", async function () {

    if (primeiroNumero === null || operacao === null || aguardandoNumero) {
        return;
    }

    let numero1 = Number(primeiroNumero.replace(",", "."));
    let numero2 = Number(visor.textContent.replace(",", "."));

    // preservar a expressão completa
    let expressaoFinal = expressao.textContent + " =";

    try {
        const resposta = await fetch("/api/calcular", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                numero1: numero1,
                numero2: numero2,
                operacao: operacao
            })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            visor.textContent = String(dados.resultado).replace(".", ",");

            // exibir a expressão final
            expressao.textContent = expressaoFinal;

        } else {
            alert(dados.erro || "Não foi possível calcular.");
            visor.textContent = "0";
            expressao.textContent = "";
        }

    } catch (erro) {
        alert("Erro na comunicação com a API.");
        visor.textContent = "0";
        expressao.textContent = "";
    }

    primeiroNumero = null;
    operacao = null;
    aguardandoNumero = true;
});