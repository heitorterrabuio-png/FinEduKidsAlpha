let perguntaAtual = 0;
let xp = 0;
let vidas = 3;
let acertos = 0;
let totalRespondidas = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const xpEl = document.getElementById("xp");
const progressEl = document.getElementById("progress");
const nivelEl = document.getElementById("nivel");

const MAX_VIDAS = 3;

// -----------------------------
// Função de embaralhar arrays
function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// -----------------------------
// Embaralhar perguntas no início
embaralharArray(perguntas);

// -----------------------------
// Atualizar nível baseado no XP
function atualizarNivel(xp) {
    let nivelTexto = '🐣 Iniciante';
    if (xp >= 150) nivelTexto = '🏆 Mestre do Dinheiro';
    else if (xp >= 50) nivelTexto = '🚀 Explorador';
    nivelEl.textContent = nivelTexto;
}

// -----------------------------
// Atualizar status: XP, vidas e acertos
function atualizarStatus() {
    xpEl.innerText = xp;
    atualizarNivel(xp);

    // Mostrar vidas em corações
    let vidasEl = document.getElementById("vidas");
    if (!vidasEl) {
        const vidasSpan = document.createElement("span");
        vidasSpan.id = "vidas";
        vidasSpan.style.marginLeft = "15px";
        xpEl.parentNode.appendChild(vidasSpan);
    }
    document.getElementById("vidas").innerText = "❤️".repeat(vidas);

    // Percentual de acertos
    let porcentagemEl = document.getElementById("porcentagem");
    if (!porcentagemEl) {
        const pEl = document.createElement("span");
        pEl.id = "porcentagem";
        pEl.style.marginLeft = "15px";
        xpEl.parentNode.appendChild(pEl);
    }
    let porcentagem = totalRespondidas > 0 ? Math.round((acertos / totalRespondidas) * 100) : 0;
    document.getElementById("porcentagem").innerText = `Acertos: ${porcentagem}%`;
}

// -----------------------------
// Carregar pergunta
function carregarPergunta() {
    if (vidas <= 0) {
        alert("💀 Fim de jogo! Você perdeu todas as vidas.");
        reiniciarJogo();
        return;
    }

    const atual = perguntas[perguntaAtual];
    perguntaEl.innerText = atual.pergunta;
    opcoesEl.innerHTML = "";

    // Embaralhar opções da pergunta atual
    const opcoesEmbaralhadas = [...atual.opcoes];
    embaralharArray(opcoesEmbaralhadas);

    opcoesEmbaralhadas.forEach(opcao => {
        const botao = document.createElement("button");
        botao.innerText = opcao.texto;
        botao.classList.add("opcao");

        botao.onclick = () => {
            const botoes = document.querySelectorAll("#opcoes button");
            botoes.forEach(b => b.disabled = true);

            totalRespondidas++;

            if (opcao.correta) {
                xp += 11;
                acertos++;
                botao.classList.add("correta");
                atualizarStatus();

                setTimeout(() => {
                    proximaPergunta();
                }, 1000);

            } else {
                vidas--;
                botao.classList.add("errada");
                atualizarStatus();

                setTimeout(() => {
                    botao.classList.remove("errada");
                    botoes.forEach(b => b.disabled = false);
                }, 800);
            }
        };
        opcoesEl.appendChild(botao);
    });

    atualizarProgresso();
}

// -----------------------------
// Próxima pergunta
function proximaPergunta() {
    perguntaAtual++;
    if (perguntaAtual >= perguntas.length) {
        alert(`🎉 Fase concluída! Você subiu de nível!`);
        perguntaAtual = 0;
        xp += 100; // bônus de fase concluída
        vidas = MAX_VIDAS;
        acertos = 0;
        totalRespondidas = 0;

        // Reembaralhar perguntas para nova rodada
        embaralharArray(perguntas);
    }
    carregarPergunta();
}

// -----------------------------
// Reiniciar jogo quando perde todas as vidas
function reiniciarJogo() {
    perguntaAtual = 0;
    xp = 0;
    vidas = MAX_VIDAS;
    acertos = 0;
    totalRespondidas = 0;
    atualizarStatus();

    // Reembaralhar perguntas para nova tentativa
    embaralharArray(perguntas);
    carregarPergunta();
}

// -----------------------------
// Atualizar barra de progresso
function atualizarProgresso() {
    let progresso = (perguntaAtual / perguntas.length) * 100;
    progressEl.style.width = progresso + "%";
}

// -----------------------------
// Início do jogo
atualizarStatus();
carregarPergunta();
