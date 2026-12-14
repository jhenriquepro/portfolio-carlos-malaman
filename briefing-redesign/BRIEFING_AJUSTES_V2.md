# Briefing de Ajustes V2 — Portfólio Carlos Malaman

> **Para o agente:** use **somente a skill `impeccable`**. Antes de qualquer alteração, leia `PRODUCT.md`, `DESIGN.md` e `briefing-redesign/BRIEFING_REDESIGN_IMPECCABLE.md`.
> Referência visual da nova frase do hero: `briefing-redesign/05_ref_frase_hero.png`.
> Trabalhe na branch atual `feature/portfolio-v2-final`. Faça **um commit por bloco** (A, B, C…) e pare no fim para eu revisar.

## Regra principal: REFINAMENTO, não redesign
**O design atual deve permanecer igual.** Altere **somente** o que está listado abaixo. Não mude paleta, tipografia, textura, layout geral nem componentes que não foram citados. Use o impeccable em modo de **refinamento** (preserva identidade, copy e tudo fora do escopo). Ao final de cada bloco, rode `cd WebsiteIA && node ../tests/smoke-test.mjs` (os testes agora ficam em `/tests`) e confira em 360, 390, 768 e 1440 px.
Todo texto novo precisa de chave **EN e PT** (`data-i18n`).

---

## Bloco A — Hero

**A1. Vídeo mais escuro.** Aumentar a escuridão do fundo do hero em **30% a 50% em relação ao valor atual** (leia a opacidade do overlay/gradiente e do vídeo em `style.css` e escolha o ponto dessa faixa que mantém o vídeo ainda perceptível). Contraste WCAG AA do texto e dos CTAs deve continuar passando.

**A2. Frase de impacto.** Trocar o texto de apoio do hero (o subtítulo atual) por algo mais impactante, no espírito da referência ("Professional video production for gaming content… We bring your vision to life"). Requisitos:
- Fatos reais permitidos: **edição profissional** e **mais de 6 milhões de views gerados**. Não invente nenhum outro número, cliente ou resultado.
- Incluir um gancho de impacto, por exemplo "dando vida aos seus vídeos" / "trazendo suas ideias para a realidade" (ou variação melhor).
- **Remover** frases como "Geek & Narrative YouTube Editor" (hero, legenda do card da foto e qualquer outro lugar onde apareça).
- Apresente 2 a 3 opções de copy (EN e PT) e use a melhor; mantenha curta (máx. 2 linhas no celular).

**A3. Workflow Stack.** Remover o **Frame.io** (HTML, i18n e o arquivo `assets/images/tools/frame-io.png`, se não for usado em mais nenhum lugar). Manter os demais ícones **na mesma fileira** (uma linha só, também no celular) e aumentá-los **10% a 15% no máximo**.

---

## Bloco B — Portfólio, Shorts e Contato

**B1. Views dos vídeos do portfólio.** Mostrar a quantidade de views em cada card.
- **Caminho recomendado (manual, sem chave de API exposta):** adicionar campo opcional `viewCount` (inteiro) ao formulário do `/admin` (`video-form.js`, `admin.js`), ao `videos.repository.js` e ao fallback `videos.data.js`. Exibir formatado e localizado (ex.: "1,2 mi" / "1.2M"); se o campo estiver vazio, **não mostrar nada** (nunca "0").
- **Atenção às regras do Firestore:** `firestore.rules` usa `data.keys().hasOnly([...])`. É obrigatório incluir `viewCount` na lista e validar (`int`, `>= 0`, tamanho razoável, opcional), e atualizar os testes (`tests/firebase-emulator-test.mjs`). **Eu publico as regras no Firebase manualmente depois** — avise-me quando o arquivo estiver pronto.
- **Automático (opcional, só se for simples):** proponha, sem implementar ainda, uma função serverless da Vercel (`/api`) que busque `statistics.viewCount` na YouTube Data API v3 com a chave guardada em variável de ambiente (nunca no código do navegador), com cache. Descreva custo/complexidade e espere minha decisão. **Não coloque chave da YouTube API em nenhum arquivo do front-end.**
- Aplicar nos vídeos horizontais; avaliar se vale mostrar também nos Shorts (YouTube) e me dizer.

**B2. Shorts & Reels em uma única fileira** (hoje são duas faixas).

**B3. Validar se a seção de Shorts deve continuar separada ou ser unificada ao Portfólio**, já que a fileira diminuiu. Faça a análise (hierarquia, rolagem no celular, clareza para o visitante, âncoras `#shorts`/`#portfolio`, menu e `timeline-nav`) e **me apresente a recomendação com prós e contras antes de implementar a unificação**. Se mantiver separada, só aplique B2.

**B4. Contato.** Nova ordem dos cartões: **Twitter / YTJobs / Email** (Email por último). O card do Discord continua primeiro, como está.

---

## Bloco C — Cabeçalho e rodapé

**C1. Cabeçalho:** remover a **logo CM** e manter **somente o nome "CARLOS MALAMAN"**. (Mantenha o favicon como está, a menos que eu peça o contrário. Remova CSS/SVG da logo que ficar sem uso.)

**C2. Rodapé:** centralizar, **ambos ao centro**, as linhas "Carlos Malaman — Video Editor" e "Developed by JHENRIQUE_DEV". Corrigir o texto para **`JHENRIQUE_DEV`** (com o underscore). Conferir no celular e no desktop.

---

## Bloco D — Tracking de cliques (Hookye)

Adicionar, **somente no site público (`index.html`)** e **não** no `/admin`, este script:
```html
<script async src="https://usehookye.com/o.js" data-w="cmwqtwmgk0001l2086ggvhl5p"></script>
```
Passos obrigatórios:
1. **Atualizar a CSP** em `WebsiteIA/vercel.json`: liberar `https://usehookye.com` em `script-src` e, se o script fizer requisições, em `connect-src` (e `img-src` se usar pixel). Abra o site com o script e olhe o console para descobrir exatamente quais domínios ele usa; libere **só** os necessários. Não afrouxe `default-src` nem use `'unsafe-inline'` em scripts.
2. O `/admin` **não** deve carregar esse script.
3. Atualizar `PRODUCT.md`: a regra antiga "analytics tracking proibido" passa a ter **exceção explícita** para o Hookye (decisão do dono do projeto).
4. Não adicionar banner de cookies nem outros trackers sem eu pedir.

---

## Entrega e avaliação (sistema de pontos)

| Critério | Pontos |
|---|---|
| Design preservado (nada alterado fora do pedido) | 25 |
| Hero: vídeo mais escuro, frase de impacto verdadeira, stack ajustada | 20 |
| Views no portfólio funcionando (regras + admin + exibição) sem expor chaves | 15 |
| Shorts em 1 fileira + análise de unificação bem fundamentada | 10 |
| Contato, cabeçalho e rodapé conforme pedido | 10 |
| Hookye funcionando com CSP correta e sem erros no console | 10 |
| Smoke tests, EN/PT e mobile (360/390) sem regressões | 10 |
| **Total** | **100** |

Ao final, liste: arquivos alterados, o que depende de mim (publicar regras do Firestore, decisões pendentes de B1 e B3) e a pontuação por critério.
