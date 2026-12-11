# BrainSpark

**BrainSpark** (v1.1.0) é um aplicativo de treinamento cognitivo **offline-first** com estética **game 16-bit retrô**, combinando uma trilha de progressão diária com XP e ofensiva (streak) e desafios de cálculo, memória, lógica, reflexo e raciocínio espacial — pronto para Web e APK Android via Capacitor.

## Jogos Cognitivos (8 Modos)

1. **Cálculo Rápido** — Operações aritméticas em ritmo acelerado medindo velocidade mental (`ms`) e precisão.
2. **Foco Stroop** — Conflito entre cor da tinta e palavra exibida para treinar atenção seletiva e controle executivo.
3. **Memória em Sequência** — Grade 3×3 iluminada com sequências progressivas para memória de trabalho.
4. **Reflexo Veloz** — Estímulos Go/No-Go com medição de tempo de reação em milissegundos.
5. **Pares de Memória** — Jogo da memória tradicional com **10, 16 e 24 cartas** (limites de 2, 4 e 6 erros) e ícones ampliados.
6. **Sudoku Lógico** — Grade lógica em 3 níveis: matriz **2×2 (4×4)**, **3×3 (9×9) moderado** e **3×3 (9×9) desafiador**.
7. **Quebra-Cabeça** — Artes vetoriais 16-bit divididas em **8, 16 e 24 peças** misturadas para reorganização, com opção de espiar a imagem original.
8. **Caminho Lógico** — Tabuleiro com peças giratórias (retas, curvas e pontes) em **8, 16 e 24 peças** para montar o trajeto do ponto **A** ao ponto **B** e animar o percurso.

## Recursos Principais

- **Persistência Offline-First**: Armazenamento principal em `IndexedDB` (`brainspark_db`) com espelhamento e fallback automático em `localStorage`.
- **3 Temas Visuais**: *Portátil* (padrão, inspirado no console Nintendo 3DS com fundo creme pastel, fonte arredondada e botões perolados), *Claro* e *Escuro*, selecionáveis na aba **Perfil**.
- **Trilha & Prática Livre**: 24 fases organizadas em 3 capítulos + prática livre com seletor de dificuldade por ícones de cérebro (simples, 1 raio e 3 raios).
- **Status & Troféus**: Idade Mental estimada, gráficos de XP e pilares cognitivos, histórico de sessões recentes (5 por página) e **15 troféus** (5 por página).
- **Portabilidade de Dados**: Backup/restauração em `.json` (mesclar ou substituir), exportação em `.csv` e compartilhamento nativo no Android via Capacitor Filesystem & Share.

## Executar Localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Verificação de Tipos e Build

```bash
npm run lint
npm run build
```

Para gerar o APK Android, consulte [`BUILD_APK.md`](./BUILD_APK.md).

---

## Histórico de Versões (Changelog)

### v1.1.0
- **Novos jogos (8, 16 e 24 peças)**:
  - Adicionado **Quebra-Cabeça** tradicional com 4 ilustrações 16-bit e botão para espiar a imagem original.
  - Adicionado **Caminho Lógico** com rotação de peças (retas, curvas e pontes de passagem dupla) para conectar o ponto **A** ao ponto **B** com animação do objeto ao completar o trajeto.
- **Visual Portátil (3DS) como Padrão**:
  - Bordas arredondadas, divisores pontilhados e acabamento perolado em relevo aplicados de forma unificada nos **3 temas** (**Portátil**, **Claro** e **Escuro**).
  - Novo tema **Portátil** (fundo creme pastel pontilhado `#EFE7A3`, superfícies peroladas e destaque laranja `#EE7800`) definido como **tema padrão** do aplicativo, com tipografia arredondada (`M PLUS Rounded 1c`) inspirada na interface do Nintendo 3DS.
  - Removidos os temas *Arcade* e *Selva*.
  - Ícone do app (Web/PWA e launcher adaptativo Android) atualizado para o mesmo emblema laranja brilhante com raio branco exibido no cabeçalho.
- **Área Segura Nativa Android 15/16+ (Edge-to-Edge)**:
  - Configuração nativa de `WindowInsetsCompat` (`systemBars`, `displayCutout`, `ime`) com `WindowInsetsCompat.CONSUMED` e ícones escuros nas barras do sistema em `MainActivity.java`, `backgroundColor: '#EFE7A3'` no Capacitor e variáveis CSS `env(safe-area-inset-*)` sem espaçamento duplicado.
- **Trilha e Estatísticas**: Expansão da Trilha de Treino para 24 fases (3 capítulos) e integração dos 2 novos modos em Prática, Status Cognitivo e Pilares.
- **Troféus**: Catálogo ampliado de 5 para **15 troféus** cobrindo precisão, ofensiva, trilha, dificuldade máxima, puzzles, lógica, reflexo e metas de XP, com paginação de no máximo **5 troféus por página**.
- **Android**: Atualização de versão no projeto Android (`versionCode 2`, `versionName "1.1.0"`).

### v1.0.0
- **Idioma & Cabeçalho**: Interface totalmente traduzida para **Português (PT-BR)** mantendo o nome **BrainSpark**, com exibição da versão (`v1.0.0`) ao lado do título, indicadores reposicionados no card de XP e correção de espaçamento do cabeçalho fixo.
- **Visual Game 16-Bit & Temas**: Reformulação completa da interface em estilo 16-bit retrô com efeitos sonoros chiptune e **4 temas** no Perfil (*Escuro*, *Claro*, *Arcade Neon* e *Selva*).
- **Novos jogos**:
  - **Pares de Memória** com 10, 16 e 24 cartas (limites de 2, 4 e 6 erros) e ícones de 36px.
  - **Sudoku Lógico** em matriz 2×2, 3×3 moderado e 3×3 desafiador.
- **Prática & Navegação**: Dificuldades representadas por ícones de cérebro (simples, 1 raio e 3 raios), rodapé mobile com 5 abas igualmente distribuídas (`Trilha`, `Prática`, `Status`, `Troféus`, `Perfil`) e criação da seção **Troféus** com ícones de status.
- **Status & Correções**: Paginação de no máximo 5 itens com botões de seta nas **Sessões Recentes**, correção dos timers do modo *Memória em Sequência* e criação do ícone personalizado do BrainSpark para instalação no celular.

### v0.1.0
- Versão inicial offline-first com persistência em `IndexedDB`/`localStorage`, sistema de XP, ofensiva em fuso horário local, cálculo de Idade Mental, backup JSON/CSV, suporte Capacitor Android e os 4 desafios base (*Cálculo Rápido*, *Foco Stroop*, *Memória em Sequência* e *Reflexo Veloz*).
