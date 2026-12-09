# Fluxo de produção

1. **Curadoria:** identificar os recursos reais, verificar proveniência, direitos de utilização e afirmações sustentadas. Não descarregar/publicar materiais protegidos sem autorização.
2. **Storyboard:** aprovar composição, sequência de movimento e conteúdo de cada bloco antes de programar.
3. **Implementação:** uma pasta por cena (`scenes/NN-slug/index.html` e módulos locais). Reutilizar apenas motor matemático, utilitários e tokens acordados; o ficheiro original da abertura mantém-se isolado.
4. **Validação:** abrir a cena no navegador, testar formato 16:9, legibilidade, navegação, pausa/reinício, ausência de erros, matemática e fontes. Comparar cenas já aprovadas antes/depois. Verificar execução offline com recursos locais.
5. **Aceitação:** cada cena passa de draft a approved no manifesto apenas após revisão. Não expor rascunhos na projeção. Registar alterações, defeitos conhecidos e testes.
6. **Integração:** commits pequenos e branches por bloco, PR para revisão. Não reescrever a main, nem alterar cenas aprovadas sem autorização explícita.

## Critérios de entrega
- Recurso principal real e composição final, não um marcador de posição.
- Animação tem função e é controlável.
- Conteúdo científico validado e fontes registadas.
- Cena anterior continua a funcionar; nenhuma alteração estética global não acordada.
- Tempo ensaiado e versão de contingência após a produção.

## Dependências
HTML/CSS/JavaScript nativos inicialmente. GSAP, Reveal.js, Manim ou outras ferramentas só se um problema concreto justificar a introdução; fixar versão e disponibilizar localmente antes do ensaio offline. Não instalar ferramentas por antecipação.
