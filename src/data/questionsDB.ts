export interface Question {
  id: string;
  title: string;
  text: string;
  solution: string;
}

export type ListType = 'L1' | 'L2' | 'L3' | 'L4';

export const questionsDB: Record<ListType, Question[]> = {
  L1: [
    {
      id: 'l1q1',
      title: '1. Verdadeiro ou Falso (Conjuntos)',
      text: `Qual das alternativas são falsas?<br>
        (a) \\(\\{\\emptyset\\}\\) é um conjunto unitário.<br>
        (b) \\(\\{\\}\\) é o conjunto vazio.<br>
        (c) Se \\(A=\\{1,2,3\\}\\) então \\(\\{3\\} \\in A\\).<br>
        (d) \\(\\{x \\in \\mathbb{N}; x=2n, \\, n\\in\\mathbb{N}\\}\\) é o conjunto dos números naturais ímpares.<br>
        (e) \\(B \\cap A \\subset A \\cup B\\).<br>
        (f) \\(\\mathbb{Q} \\subset \\mathbb{R} - \\mathbb{Z}\\).`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong> As alternativas <strong>(c), (d) e (f)</strong> são falsas.
        </div>
        <div class="passo-box">
          <span class="step-title">Passo a Passo Direto ao Ponto:</span>
          <strong>(a) Verdadeira.</strong> Tem um elemento dentro das chaves.<br>
          <strong>(b) Verdadeira.</strong> Chaves vazias indicam conjunto vazio.<br>
          <strong>(c) Falsa.</strong> \\(\\{3\\}\\) é um conjunto. Não usamos \\(\\in\\) para conjuntos.<br>
          <strong>(d) Falsa.</strong> \\(2n\\) gera pares. Para ímpares, a fórmula deveria ser \\(2n+1\\).<br>
          <strong>(e) Verdadeira.</strong> A interseção é sempre menor ou igual na união.<br>
          <strong>(f) Falsa.</strong> \\(\\mathbb{R} - \\mathbb{Z}\\) exclui os inteiros. Mas \\(\\mathbb{Q}\\) contém inteiros.
        </div>
        <div class="regra-box">
          <strong>📐 Regra de Ouro da Notação:</strong><br>
          • <strong>Pertence (\\(\\in\\)):</strong> Liga NÚMERO a CONJUNTO.<br>
          • <strong>Está contido (\\(\\subset\\)):</strong> Liga CONJUNTO a CONJUNTO.
        </div>`
    },
    {
      id: 'l1q2',
      title: '2. Operações com Intervalos na Reta',
      text: `Se \\(A=\\{x\\in\\mathbb{R} \\mid 2 < x < 5\\}\\) e \\(B=\\{x\\in\\mathbb{R} \\mid 3 \\le x < 8\\}\\), determine:<br>
        (a) \\(A \\cap B\\)<br>(b) \\(A-B\\)<br>(c) \\(B-A\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          (a) \\([3, 5[\\)<br>
          (b) \\(]2, 3[\\)<br>
          (c) \\([5, 8[\\)
        </div>
        <div class="passo-box">
          <span class="step-title">Entendendo Passo a Passo:</span>
          <strong>(a) Interseção:</strong> Do 3 fechado até bater no 5 aberto. Fica \\([3, 5[\\).<br>
          <strong>(b) A menos B:</strong> Reta de A (2,5) menos a reta de B [3,8). Fica (2,3). Aberto no 3 pois foi subtraído.
        </div>
        <div class="alerta-box">
          <strong>🚨 A Regra do Corte na Diferença:</strong><br>
          Sempre que subtrair um conjunto de outro, a "bolinha" que corta inverte.
        </div>`
    },
    {
      id: 'l1q3',
      title: '3. Diferença Composta de Conjuntos',
      text: `Sejam \\(M=[2,10[\\), \\(N=]3,8[\\) e \\(P=[2,9[\\). Determinar o conjunto \\(P-(M-N)\\).`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong> \\(P - (M - N) = \\{x \\in \\mathbb{R}; 3 < x < 8\\} = N\\)
        </div>
        <div class="passo-box">
          <span class="step-title">Resolução em 2 etapas:</span>
          <strong>Etapa 1: Encontrar \\((M - N)\\)</strong><br>
          Sobra: \\([2, 3] \\cup [8, 10[\\).<br>
          <strong>Etapa 2: Fazer \\(P - (M - N)\\)</strong><br>
          Tirando as extremidades da reta P, resta apenas o miolo, que coincidentemente resulta em N \\(]3,8[\\).
        </div>`
    },
    {
      id: 'l1q4',
      title: '4. e 5. A Escadinha dos Conjuntos Numéricos',
      text: `Identifique a quais conjuntos (\\(\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{I}, \\mathbb{R}\\)) pertencem:<br>
        \\(-8\\), \\(0,8\\), \\(\\frac{8}{0}\\), \\(\\sqrt{-8}\\), \\(\\sqrt{625}\\) e \\(\\pi\\).`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          • \\(-8 \\in \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}\\)<br>
          • \\(0,8 \\in \\mathbb{Q}, \\mathbb{R}\\)<br>
          • \\(8/0\\): <strong>Não é número!</strong><br>
          • \\(\\sqrt{-8}\\): <strong>Não pertence aos Reais.</strong><br>
          • \\(\\sqrt{625}\\): \\(\\in \\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}\\)<br>
          • \\(\\pi \\in \\mathbb{I}, \\mathbb{R}\\)
        </div>
        <div class="passo-box">
          <span class="step-title">Por que cada coisa é o que é?</span>
          1. <strong>-8</strong>: Inteiro.<br>
          2. <strong>0,8</strong>: Decimal (8/10), Racional.<br>
          3. <strong>\\(\\sqrt{625}\\)</strong>: Raiz exata é 25 (Natural).<br>
          4. <strong>\\(\\pi\\)</strong>: Irracional.
        </div>
        <div class="alerta-box">
          <strong>🚨 As Grandes Armadilhas da Prova:</strong><br>
          1. <strong>O Buraco Negro:</strong> \\(8/0\\). É impossível dividir por zero.<br>
          2. <strong>A Raiz Zumbi:</strong> \\(\\sqrt{-8}\\). Raiz com índice PAR de negativo não afeta Reais.
        </div>`
    },
    {
      id: 'l1q6',
      title: '6. e 7. Desigualdades ↔ Intervalos',
      text: `Converta as notações de intervalos usando colchetes ou desigualdades. (Ex: \\(-2 \\le x < 5\\) ou \\(x > -3\\)).`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Resumido:</strong><br>
          • \\(x \\le 2 \\implies ]-\\infty, 2]\\)<br>
          • \\(-2 \\le x < 5 \\implies [-2, 5[\\)<br>
          • \\(x > -3 \\implies ]-3, +\\infty[\\)<br>
          • \\(-5 < x \\le 7 \\implies ]-5, 7]\\)
        </div>
        <div class="macete-box">
          <strong>💡 Macete Visual dos Colchetes:</strong><br>
          • <strong>Colchete que ABRAÇA \\([3]\\):</strong> O número está incluso.<br>
          • <strong>Colchete de COSTAS \\(]3[\\):</strong> O número não entra na resposta.<br>
          • O <strong>Infinito (\\(\\pm\\infty\\)):</strong> O infinito nunca acaba,  <strong>NUNCA FECHA</strong> o colchete!
        </div>`
    }
  ],
  L2: [
    {
      id: 'l2q1',
      title: '1. Simplificação de Potências',
      text: `Simplifique as expressões:<br>
        (a) \\(\\frac{x^4y^3}{x^2y^5}\\)<br>
        (e) \\(\\frac{(4x^5y^3)^2}{2(xy^4)^2}\\)<br>
        (h) \\(\\left(\\frac{t^3u^4}{4t^5u^3}\\right)^{-3}\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito:</strong><br>
          (a) \\(x^2y^{-2}\\)<br>
          (e) \\(8x^8y^{-2}\\)<br>
          (h) \\(64t^6u^{-3}\\)
        </div>
        <div class="passo-box">
          <span class="step-title">Resoluções:</span>
          <strong>(e):</strong> Distribui ao quadrado $\\to \\frac{16x^{10}y^6}{2x^2y^8} = 8x^8y^{-2}$.<br>
          <strong>(h):</strong> Expoente -3 inverte a fração. $\\left(\\frac{4t^2}{u}\\right)^3 = 64t^6u^{-3}$.
        </div>`
    },
    {
      id: 'l2q2',
      title: '2. Notação Científica',
      text: `Simplifique: \\(\\frac{(1,35 \\times 10^{-7})(2,41 \\times 10^8)}{1,25 \\times 10^9}\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito:</strong> \\(\\approx 2,60 \\times 10^{-8}\\)
        </div>
        <div class="macete-box">
          <strong>💡 Regra da Vírgula:</strong><br>
          Vírgula pra esquerda: expoente += 1. Vírgula pra direita: expoente -= 1. Multiplica/divide os normais, soma/subtrai os expoentes.
        </div>`
    },
    {
      id: 'l2q8',
      title: '8. e 9. Raízes e Radicais',
      text: `Simplifique:<br>
        (8e) \\(\\left(\\frac{-8x^6}{y^{-3}}\\right)^{\\frac{2}{3}}\\)<br>
        (9b) \\(\\sqrt{16y^8z^{-2}}\\)<br>
        (9e) \\(\\sqrt[3]{\\frac{4x^2}{y^2}} \\cdot \\sqrt[3]{\\frac{2x^2}{y}}\\)<br>`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito:</strong><br>
          (8e) \\(4x^4y^2\\)<br>
          (9b) \\(4y^4z^{-1}\\)<br>
          (9e) \\(\\frac{2x\\sqrt[3]{x}}{y}\\)
        </div>
        <div class="passo-box">
           Letra (9e): Multiplicando tudo que tem índice igual: $\\sqrt[3]{\\frac{8x^4}{y^3}}$. O $8 \to 2$, $x^4 \to x^3\\cdot x$ (sai apenas x), $y^3 \to y$.
        </div>`
    },
    {
      id: 'l2q5',
      title: '5. Racionalização',
      text: `Racionalize: (b) \\(\\frac{1}{\\sqrt{5}}\\), (m) \\(\\frac{2}{\\sqrt{5}+\\sqrt{3}}\\)<br>`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito:</strong><br>
          (b) \\(\\frac{\\sqrt{5}}{5}\\)<br>
          (m) \\(\\sqrt{5}-\\sqrt{3}\\)
        </div>
        <div class="passo-box">
          <strong>Letra m:</strong> Multiplica em cima e embaixo pelo conjugado $(\\sqrt{5} - \\sqrt{3})$. Diferença de quadrados limpa a raiz de baixo.
        </div>`
    }
  ],
  L3: [
    {
      id: 'l3q1',
      title: '1. Equações com Frações (MMC)',
      text: `Resolva as equações:<br>
        (e) \\(\\frac{23}{4} + \\frac{1}{x} = \\frac{35}{6}\\)<br>
        (f) \\(\\frac{2x}{x-3} = \\frac{3}{x} + 2\\)<br>
        (h) \\(\\frac{x}{x-1} + \\frac{x}{x+1} = \\frac{2x^2-x+3}{x^2-1}\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          (e) \\(S = \\{12\\}\\)<br>
          (f) \\(S = \\{-3\\}\\)<br>
          (h) \\(S = \\{3\\}\\)
        </div>
        <div class="passo-box">
           <strong>Letra (h):</strong> O MMC é $(x-1)(x+1)$. Multiplique eq. inteira por ele! Vira reta instantaneamente: $(x^2+x) + (x^2-x) = 2x^2-x+3 \\to x = 3$. Valide a Condição de Existência ($1$ e $-1$ seriam banidos).
        </div>`
    },
    {
      id: 'l3q11',
      title: '11. e 12. Inequações (As pegadinhas clássicas)',
      text: `Resolva as inequações:<br>
        11(b) \\(2 - 3x \\ge x + 14\\)<br>
        12(b) \\(6x^2 - 13x + 6 \\ge 0\\)<br>
        12(f) \\(21 + 4x - x^2 > 0\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          11(b) \\(x \\le -3\\)<br>
          12(b) \\(x \\le 2/3\\) ou \\(x \\ge 3/2\\)<br>
          12(f) \\(-3 < x < 7\\)
        </div>
        <div class="alerta-box">
          <strong>🚨 ERRO DO 1º GRAU:</strong><br>
          Na 11(b), passamos os "X": \\(-4x \\ge 12\\).<br>
          <strong>QUANDO VOCÊ PASSA DIVIDINDO UM NÚMERO NEGATIVO EM INEQUAÇÃO, É OBRIGATÓRIO VIRAR A BOCA DO JACARÉ!</strong> \\(x \\le -3\\).
        </div>
        <div class="regra-box">
          <strong>📐 Inequações do 2º Grau (Método do Sorriso):</strong><br>
          Encontre as raízes de 12(f) por Bhaskara (-3 e 7). O sinal $x^2$ é negativo, entao a 'boca' é pra baixo. O trecho MAIOR que zero está na barriga: $-3 < x < 7$.
        </div>`
    },
    {
      id: 'l3q13',
      title: '13. e 14. O Segredo Supremo do Módulo',
      text: `Resolva as modulares:<br>
        13(a) \\(|5x - 3| = 12\\)<br>
        14(a) \\(|7x - 2| < 4\\)<br>
        14(d) \\(|5 - 6x| \\ge 9\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          13(a) \\(\\{-9/5, 3\\}\\)<br>
          14(a) \\(-2/7 < x < 6/7\\)<br>
          14(d) \\(x \\le -2/3\\) ou \\(x \\ge 7/3\\)
        </div>
        <div class="passo-box">
           <strong>Menor = Sanduíche:</strong> \\(-4 < 7x-2 < 4\\). Resolve isolando o x no meio.<br>
           <strong>Maior = Separe:</strong> \\(5-6x \\ge 9\\) <strong>ou</strong> \\(5-6x \\le -9\\). Duas contas avulsas.
        </div>`
    }
  ],
  L4: [
    {
      id: 'l4q1',
      title: '1. Grau do Polinômio e "Quem manda"',
      text: `Determine \\(m\\) para que \\(p(x) = (m^2-1)x^3 + (m+1)x^2 - x + 4\\) seja do 1º, 2º ou 3º grau.`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito:</strong><br>
          (a) 1º grau: \\(m = -1\\)<br>
          (b) 2º grau: \\(m = 1\\)<br>
          (c) 3º grau: \\(m \\neq -1\\) e \\(m \\neq 1\\)
        </div>`
    },
    {
      id: 'l4q4',
      title: '4. Produtos Notáveis',
      text: `Desenvolva os produtos: <br>
        (c) \\((3 - 5x)^2\\)<br>
        (g) \\((\\sqrt{u} + \\sqrt{v})(\\sqrt{u} - \\sqrt{v})\\)<br>
        (p) \\((x^2 + x - 3)(x^2 + x + 1)\\).`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          (c) \\(25x^2 - 30x + 9\\)<br>
          (g) \\(u - v\\)<br>
          (p) \\(x^4 + 2x^3 - x^2 - 2x - 3\\)
        </div>
        <div class="alerta-box">
          <strong>🚨 O Erro Mais Bobo:</strong><br>
           \\((x + 3)^2\\) NUNCA FOI \\(x^2 + 9\\)! Lembre: Quadrado do primeiro. + Duas vezes o 1 pelo 2. + Quadrado do segundo.
        </div>`
    },
    {
      id: 'l4q13',
      title: '13. A Batalha Final: Fatoração de Polinômios',
      text: `Fatore completamente as expressões: <br>
        (d) \\(x^2-49\\)<br>
        (f) \\(4y^3-20y^2+25y\\)<br>
        (h) \\(2x^3-16x^2+14x\\)<br>
        (q) \\(x^4 - 4x^3 - x^2 + 4x\\)`,
      solution: `
        <div class="gabarito-box">
          <strong>Gabarito Oficial:</strong><br>
          (d) \\((x+7)(x-7)\\)<br>
          (f) \\(y(2y-5)^2\\)<br>
          (h) \\(2x(x-1)(x-7)\\)<br>
          (q) \\(x(x-1)(x+1)(x-4)\\)
        </div>
        <div class="regra-box">
          <strong>📐 O Checklist Mental de Fatoração:</strong><br>
          <strong>1º Passo:</strong> Fator Comum (Arrastão). Todo termo tem algum em comum? Joga pra fora.<br>
          <strong>2º Passo:</strong> Diferença de quadrados (2 termos) ou Trinômio Perfeito/Bhaskara (3 termos) ou Agrupamento (4 termos).
        </div>`
    }
  ]
};
