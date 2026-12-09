# O Jogo da Vida — v1

14 cenas integradas; 9:30 de exposição + 30 s de margem. Revisão final e ensaio pendentes.

## Executar

**Sem instalação:** no pacote privado, abrir diretamente `apresentacao.html` no Chrome. O ficheiro é autónomo (inclui todos os recursos) e não precisa de servidor. Selecionar Iniciar apresentação. H abre o índice (na abertura, mostra os controlos próprios).

**Desenvolvimento modular:** Na raiz do projeto: `python3 -m http.server 8000` (Windows: `py -m http.server 8000`). Abrir http://localhost:8000 e escolher **Abrir apresentação v1 (14 cenas)**. Alternativa: `http://localhost:8000/viewer.html?review=1`.

Page Up / Page Down: cenas; Enter / Backspace ou setas: passos internos; Espaço: pausa; R: repetir a cena; F: ecrã inteiro. Na abertura mantêm-se os controlos originais; Page Down muda de cena.

A abertura aprovada (`scenes/01-opening/index.html`) está intacta; a versão refinada de projeção (`presentation.html`) e os recursos externos ficam locais (excluídos do Git). O código público inclui uma abertura sem nome como fallback, mas não inclui imagens/vídeos de terceiros. O pacote privado contém tudo. O áudio original continua a tocar separadamente no Bandcamp. Golly é opcional.

`python3 scripts/build_portable.py` reconstrói o HTML autónomo quando todos os recursos locais estiverem presentes. `node --test` executa os testes matemáticos e do manifesto. Ver `docs/V1.md` para créditos, decisões e limitações. O conteúdo final e o guião oral são da autoria do apresentador.
