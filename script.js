const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Após o sorteio da fase de grupos, você descobre que seu time terá um novo reforço: uma tecnologia que consegue analisar o estilo de jogo de todos os adversários, prever suas táticas e até simular partidas inteiras com 100% de precisão. Qual o seu primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso vai estragar a magia do futebol!",
                afirmacao: "Você acredita que a imprevisibilidade e a paixão são o que tornam a Libertadores tão especial. Uma tecnologia assim tiraria a graça do esporte."
            },
            {
                texto: "Isso vai nos dar a 'Glória Eterna'!",
                afirmacao: "Você enxerga a tecnologia como a ferramenta perfeita para conquistar o título inédito e levantar a taça da Libertadores."
            }
        ]
    },
    {
        enunciado: "Com a nova tecnologia em mãos, o treinador decide fazer uma sequência de treinos usando a simulação. No fim de um treino, ele pede que você, como parte da comissão técnica, escreva um relatório sobre o uso da IA para análise tática. Qual atitude você toma?",
        alternativas: [
            {
                texto: "Usa a própria IA para buscar dados e análises de jogos anteriores, a fim de criar um relatório detalhado e com projeções de sucesso para o time.",
                afirmacao: "Conseguiu usar a IA para buscar informações úteis e estratégicas."
            },
            {
                texto: "Escreve o relatório com base nas suas próprias observações, nas conversas com outros membros da comissão técnica e nos seus conhecimentos sobre o time.",
                afirmacao: "Sentiu mais facilidade em usar seus próprios recursos para escrever o relatório, confiando na experiência humana."
            }
        ]
    },
    {
        enunciado: "Após o relatório, a comissão técnica realiza um debate sobre o impacto da tecnologia no futuro do futebol. Um ponto importante é levantado: como a IA pode afetar a importância dos 'olheiros' e analistas de desempenho. Nesse debate, como você se posiciona?",
        alternativas: [
            {
                texto: "Defende a ideia de que a IA pode criar novas oportunidades, como aprimorar a identificação de talentos e melhorar a análise de desempenho humano.",
                afirmacao: "Vem impulsionando a inovação na área de análise de desempenho e luta para abrir novos caminhos profissionais com o uso de tecnologia no futebol."
            },
            {
                texto: "Se preocupa com os profissionais que perderão seus empregos para as máquinas e defende a importância de proteger o valor do trabalho humano no futebol.",
                afirmacao: "Sua preocupação com os profissionais motivou a criar um grupo de estudos para discutir meios de utilização da IA de forma ética e complementar, e não substitutiva."
            }
        ]
    },
    {
        enunciado: "O time avança para a final da Libertadores! Para celebrar, a torcida pede que você crie um pôster que represente a jornada até a final. E agora?",
        alternativas: [
            {
                texto: "Cria um pôster desenhando à mão, com as cores do time, representando os momentos mais marcantes da campanha.",
                afirmacao: "Notou que muitos torcedores gostaram da arte manual e decidiu compartilhar seus conhecimentos de design, mostrando que a paixão humana ainda tem um grande espaço no futebol."
            },
            {
                texto: "Cria um pôster usando um gerador de imagens de IA, com um design moderno e futurista, unindo o passado e o futuro do clube.",
                afirmacao: "Acelerou o processo de criação de artes para a torcida usando geradores de imagem e agora consegue criar pôsteres em tempo recorde, aumentando o engajamento do clube nas redes sociais."
            }
        ]
    },
    {
        enunciado: "Na final, o jogo está equilibrado. Um dos jogadores do seu time está com a atuação abaixo do esperado e a comissão técnica decide usar a tecnologia para dar uma orientação rápida. O problema é que a IA sugere uma tática arriscada que pode levar a um gol adversário. O que você faz?",
        alternativas: [
            {
                texto: "Confia na máquina. A IA analisou milhões de cenários e a chance de dar errado é mínima, mesmo que seja contra o 'senso comum' do futebol.",
                afirmacao: "Infelizmente, a aposta na IA foi arriscada e o time sofreu um gol, mas a comissão técnica percebeu que a tecnologia deve ser apenas um auxílio e não uma decisão final. "
            },
            {
                texto: "O jogo é dinâmico e imprevisível. Você sugere que o treinador confie em sua própria leitura do jogo, usando a IA como mais uma informação, mas não a única.",
                afirmacao: "Percebeu que toda IA reproduz orientações baseadas em dados e que a 'mística' e a imprevisibilidade do futebol ainda são essenciais. A decisão humana no calor do momento foi crucial para a vitória. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "2049, na final da Libertadores...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();