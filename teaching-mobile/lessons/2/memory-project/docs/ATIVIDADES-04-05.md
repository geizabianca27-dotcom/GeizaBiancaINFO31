# Atividades 04 e 05 — Memórias Quilombolas

## Atividade 04 — TypeScript e componentes React Native

Implementação em `app/index.tsx`:

- categoria tipada por união: `"Relato" | "Lugar" | "Celebração"`;
- interface `Memoria` com campo opcional `ano?: number`;
- função `criarLegenda(memoria: Memoria): string`;
- componente reutilizável `CartaoMemoria` com props tipadas;
- seleção/alternância com `useState`;
- renderização da coleção com `.map()` e `key`;
- painel de detalhes e ano exibido apenas quando definido.

## Atividade 05 — Interface móvel e acessibilidade

Melhorias incluídas no mesmo app:

- cartões organizados em linha com indicador visual de categoria;
- layout de cabeçalho, coleção, detalhes e estado vazio;
- feedback visual ao pressionar (`pressed`);
- controles com altura mínima de 48 px;
- `accessibilityRole`, `accessibilityLabel`, `accessibilityHint` e `accessibilityState`;
- texto comunica a seleção, além do destaque visual;
- região de detalhes com `accessibilityLiveRegion="polite"`;
- aviso explícito de que os registros são fictícios.

## Auditoria inicial — barreiras observadas no código anterior

1. O cartão não fornecia nome/descrição acessível ao leitor de tela.
2. O toque não tinha feedback visual de pressionado.
3. A informação de seleção dependia principalmente da cor da borda.
4. Os cartões não apresentavam um alvo de toque mínimo declarado.
5. O estado vazio tinha apenas uma mensagem, sem instrução sobre como prosseguir.

## Verificação

A implementação foi registrada em commits separados na branch `feat/mobile-atividades-04-05`. Recomenda-se executar `npx expo-doctor` e `npx expo start` na pasta do projeto.

**Etapas que precisam de validação presencial:** teste com colega sem explicação prévia, registro das observações reais antes/depois e ticket individual de aprendizagem. Essas evidências não foram inventadas neste arquivo.
