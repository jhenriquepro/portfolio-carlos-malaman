# Briefing de Redesign — Portfólio Carlos Malaman (mobile first)

> **Para o agente:** use **somente a skill `impeccable`** (`.agent/skills/impeccable/`). Não use outras skills de design.
> Leia este arquivo inteiro antes de começar. As imagens citadas estão em `briefing-redesign/`.
> Trabalhe **uma fase por vez** e pare ao fim de cada fase para eu revisar.

---

## 1. Contexto do projeto

- Site estático em HTML + CSS + JavaScript puro (ES Modules), sem framework. **Não adicione frameworks, bundlers nem Tailwind.**
- Raiz publicada na Vercel: `WebsiteIA/`. Página pública: `WebsiteIA/index.html`. Estilos: `WebsiteIA/css/style.css`.
- Conteúdo dos vídeos vem do Firebase (Firestore) via `js/videos.repository.js`, com fallback local em `js/videos.data.js`.
- Textos bilíngues EN/PT via atributos `data-i18n` e `js/i18n.js`. **Todo texto novo precisa de chave em EN e PT.**
- Painel `/admin` (`WebsiteIA/admin/`) **fora do escopo** deste redesign. Não altere o visual dele, e garanta que mudanças em CSS compartilhado não o quebrem.
- Briefing de negócio original: `WebsiteIA/docs/requisitos.txt` (leia). Resumo: o objetivo principal é **construir autoridade**; o público é **criador de conteúdo / YouTuber gringo** (pagamento em moeda forte) com canal consolidado ou em ascensão; o site **não pode parecer genérico**.

## 2. Como usar o impeccable neste trabalho

Isto é um **redesign** (não um refinamento): mantenha conteúdo real, funções, i18n, integração com Firebase e acessibilidade, mas trate o visual atual como ponto de partida a ser substituído, não preservado.

Modo do surface: **Experience** (portfólio — o trabalho do editor é o protagonista), com o hero e a seção de contato em **Persuade** (o visitante precisa agir: ver portfólio ou chamar no Discord).

Ordem das fases (uma por vez):

| Fase | Comando impeccable | Entrega esperada |
|---|---|---|
| 1 | `init` | `PRODUCT.md` a partir de `WebsiteIA/docs/requisitos.txt` + este briefing. **Não refaça a entrevista**: só pergunte o que estiver faltando de fato. |
| 2 | `critique` | Diagnóstico do site atual **no mobile (390×844)** e no desktop (1440×900), com nota. |
| 3 | `shape` | Brief de design confirmado comigo antes de codar (mundo visual, tipografia, textura, logo, layout mobile). |
| 4 | redesign (new-work) | Implementação. |
| 5 | `adapt` | Revisão mobile first + desktop. |
| 6 | `audit` + `harden` | Acessibilidade, performance, casos-limite, i18n. |
| 7 | `polish` | Acabamento final. |

Use `.agent/skills/impeccable/scripts/impeccable.cmd shot <página>` (Windows) para conferir o resultado renderizado em cada fase.

## 3. Requisitos obrigatórios (não negociáveis)

### 3.1 Mobile first de verdade
- Escreva o CSS **mobile first** (estilos base para celular, `min-width` para telas maiores).
- Viewports de verificação: **360×800, 390×844, 768×1024, 1440×900**.
- O desktop precisa continuar bonito e funcional, mas a decisão de layout parte do celular.
- Alvos de toque ≥ 44×44 px; nada de rolagem horizontal; respeitar `safe-area-inset` em iPhone.

### 3.2 Hierarquia: portfólio e contato primeiro
O site é um portfólio. **Ver o portfólio e entrar em contato são as duas ações prioritárias.** Hoje, no celular, a foto ocupa a primeira tela inteira e os botões ficam escondidos lá embaixo.

**a) Card da foto do hero** (`.hero__perfil` / `.hero__frame`) — ver `briefing-redesign/01_hero_card_foto.png`
- Ele **não pode abrir a página no celular**. Mude a posição (vai para depois do título + CTAs, ou vira um elemento menor/integrado — decisão sua) e **mude a borda** do card para combinar com o novo mundo visual.

**b) CTAs do hero** (`.hero__acoes`: "Ver Portfólio" e "Chamar no Discord") — ver `briefing-redesign/02_hero_ctas.png`
- Devem aparecer **logo depois do nome/título, antes** do subtítulo e das pílulas de serviço.
- No celular, os dois CTAs precisam estar **visíveis na primeira tela (390×844) sem rolar**.
- Considere fazer "Chamar no Discord" abrir o convite do Discord direto (`EXTERNAL_LINKS.discord`), em vez de rolar até `#contatos`.
- A fileira duplicada de redes (`.hero__redes`: Discord / X) pode ser removida ou simplificada se competir com os CTAs.

**c) Card "Fale comigo no Discord"** (`.contatos__card`) — ver `briefing-redesign/03_contato_discord.png`
- Na seção de contato, ele deve vir **primeiro**, acima dos cartões de e-mail e X/Twitter, no celular. No desktop, ele deve continuar sendo o destaque visual da seção.

### 3.3 Vídeo de fundo no hero
- Eu tenho um vídeo de **50 segundos**. Ele deve rodar como fundo **somente na seção inicial (hero, `#apresentacao`)** — não pode ser `position: fixed` nem acompanhar a rolagem pelo resto do site.
- Já existe infraestrutura: `js/showreel.js` + `SHOWREEL_CONFIG` em `js/config.js` (hoje `enabled: false`). Reaproveite.
- Arquivos esperados (eu coloco o original em `WebsiteIA/assets/videos/source/`; gere as versões otimizadas):
  - `assets/videos/showreel.webm` (VP9) e `assets/videos/showreel.mp4` (H.264), **sem áudio**, ~720p, alvo **≤ 6 MB cada**.
  - Opcional: versão vertical/recortada para celular usando `<source media="(max-width: 767px)">`.
  - `assets/images/showreel-poster.webp` (primeiro quadro) para carregar antes do vídeo.
  - Exemplo com ffmpeg:
    ```bash
    ffmpeg -i source/showreel.mp4 -an -vf "scale=-2:720" -c:v libx264 -preset veryfast -crf 28 -movflags +faststart showreel.mp4
    ffmpeg -i source/showreel.mp4 -an -vf "scale=-2:720" -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 showreel.webm
    ffmpeg -i source/showreel.mp4 -vf "scale=-2:720" -frames:v 1 ../images/showreel-poster.webp
    ```
- Regras: `muted`, `autoplay`, `loop`, `playsinline`; `object-fit: cover`; camada escura/gradiente por cima para o texto passar em contraste **WCAG AA**.
- **Pausar** quando o hero sair da tela (IntersectionObserver) e quando a aba ficar oculta; retomar ao voltar.
- Manter o comportamento atual: com `prefers-reduced-motion`, economia de dados ou conexão 2G, mostrar só o pôster.
- O vídeo **não pode ser o LCP** nem atrasar a primeira pintura: o texto do hero carrega primeiro.
- **Bug a corrigir:** em `showreel.js` o listener de `error` está no `<video>`, mas falhas de `<source>` não disparam nele. Escute o `error` do último `<source>` (ou verifique `networkState`) para o fallback funcionar.

### 3.4 Tipografia com textura
- Referência: `briefing-redesign/04_ref_textura_logo.png` (o nome "MATHEUS CARVALHO").
- O estilo é: fonte **display condensada, pesada, caixa alta**, cor creme/off-white, com **textura de linhas horizontais** (efeito scanline/VHS/impressão) dentro das letras.
- Aplique essa textura ao **nome "Carlos Malaman" no hero** (ele passa a ser um elemento grande e protagonista, como na referência) e aos **títulos e frases grandes** do site (títulos de seção, destaques). **Não** aplique em texto corrido, botões pequenos ou labels — legibilidade primeiro.
- Fonte: escolha a que funcionar melhor para esse estilo (candidatas para avaliar: Anton, Bebas Neue, Big Shoulders Display, Barlow Condensed 800/900, Oswald 700). A fonte de corpo pode mudar se combinar melhor. Carregue com `display=swap` e pré-carregue só os pesos usados.
- Implementação sugerida: `background-clip: text` com `repeating-linear-gradient` (ou máscara SVG) — **sem transformar texto em imagem**, para manter SEO, i18n e acessibilidade. Teste contraste e nitidez em telas de baixa densidade.
- Na referência há também um detalhe manuscrito/marcador ("Video Editor") e botões com corte inclinado: pode usar como inspiração, não é obrigatório.

### 3.5 Logo do Carlos Malaman
- Referência: o monograma no canto direito de `briefing-redesign/04_ref_textura_logo.png`.
- Crie um monograma **"CM"** no mesmo espírito: letras entrelaçadas, aparência de **adesivo** (contorno claro + sombra/contorno escuro), leve rotação, detalhes de **cinema/edição** (perfurações de película, triângulo de play), cor principal **roxa/violeta**.
- Deve ser **original** (não copiar o "MC" da referência) e entregue como **SVG inline** (sem imagem raster), legível em 32 px.
- Use no cabeçalho (substituindo o quadrado "CM" atual), no favicon e onde mais fizer sentido.

### 3.6 Restrições técnicas
- Preserve: `data-i18n` (com textos EN e PT), IDs usados pelo JS (`#portfolio`, `#shorts`, `#contatos`, `#hero-showreel-host`, `#menu`, `#timeline-nav`, `#cta-ytjobs` etc.), carregamento do Firebase e players sob demanda.
- Não invente clientes, números, depoimentos nem resultados. Para afirmações novas, pergunte antes.
- Ao final de cada fase de código, rode `cd WebsiteIA && node tests/smoke-test.mjs` e corrija o que quebrar.
- Metas mobile (4G): LCP < 2,5 s, CLS < 0,1, sem erros no console.

## 4. Onde você tem liberdade

Dentro dos requisitos acima, você decide e deve buscar o resultado mais refinado possível:
- Paleta (o violeta continua como âncora de marca por causa da logo; âmbar e os demais acentos podem mudar).
- Layout e ritmo de cada seção, cards do portfólio e dos Shorts, movimento e micro-interações (sempre respeitando `prefers-reduced-motion`).
- Remover ou fundir elementos redundantes (ex.: pílulas de serviço, barra de ferramentas, redes duplicadas) se isso reforçar a hierarquia.
- Textos de interface (microcopy), desde que o sentido se mantenha e haja versão EN e PT.

Se uma decisão sua contrariar algo deste briefing, **pare e me pergunte** em vez de seguir.

## 5. Fase de segurança (separada, depois do redesign)

Faça em um prompt próprio, sem misturar com o visual:
1. Mover `WebsiteIA/docs/` e `WebsiteIA/tests/` para fora da pasta publicada (ex.: `/docs` e `/tests` na raiz do repositório), ajustando caminhos e o README. Hoje qualquer pessoa abre `site/docs/requisitos.txt`.
2. Em `WebsiteIA/vercel.json`, adicionar `Content-Security-Policy` (liberando apenas os domínios realmente usados: gstatic/Firebase, Google Fonts, YouTube/ytimg, Instagram, TikTok), `Strict-Transport-Security` e `Permissions-Policy`. Testar que players, fontes e Firebase continuam funcionando.
3. No `.gitignore`, adicionar `.claude/settings.local.json`, `.agent/`, `.agents/`, `.claude/`, `.gemini/`, `.opencode/`, `.impeccable/` e `briefing-redesign/*.png` se eu preferir não versionar.
4. **Não** tente esconder a `apiKey` do Firebase: ela é pública por design. A proteção real fica nas regras e nos consoles (eu faço essa parte manualmente).

## 6. Como vou avaliar cada fase (sistema de pontos)

Ao final de cada fase, entregue um resumo com sua autoavaliação por estes critérios. Eu vou pontuar também.

| Critério | Pontos |
|---|---|
| Portfólio e contato com prioridade clara (CTAs na 1ª tela do celular, Discord primeiro no contato, card da foto reposicionado) | 25 |
| Experiência mobile (360/390 px): leitura, toque, ritmo, sem rolagem horizontal | 20 |
| Tipografia com textura fiel à referência e legível | 15 |
| Vídeo de fundo: restrito ao hero, leve, com fallback e pausa fora da tela | 15 |
| Logo "CM" original no estilo da referência | 10 |
| Desktop continua bonito e funcional | 10 |
| Acessibilidade, i18n EN/PT e smoke tests passando | 5 |
| **Total** | **100** |

Abaixo de 80 pontos em qualquer fase, proponha os ajustes antes de seguir para a próxima.
