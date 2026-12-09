# Produção — cenas 02–07

**Em revisão**, não aprovado. O ficheiro original da abertura mantém-se intacto. Cada cena tem HTML e módulo próprios; apenas utilitários de desenho, padrões e motor são partilhados. As cenas não acabadas continuam excluídas do modo de projeção.

## Comandos

Executar `python3 -m http.server 8000` e abrir `http://localhost:8000`. Escolher “Rever cenas produzidas”. Page Up / Page Down: mudar de cena; Enter / Backspace: avançar / recuar dentro da cena; Espaço: pausa; R: reiniciar animação atual; F: ecrã inteiro. Na abertura os controlos originais mantêm-se. `node --test` executa os testes.

## Arquivo histórico

Colocar os ficheiros obtidos e autorizados localmente em `assets/local/`: `von-neumann.jpg`, `conway.jpg`, `gardner-1970.jpg`, `byte-1976.jpg`. O código usa visualizações matemáticas explícitas na sua ausência; não cria documentos falsos. Os recursos não são publicados. As composições 02–04 devem ser revistas após importação. A referência Bandersnatch no eixo histórico ainda não foi integrada.

Fontes: https://plus.maths.org/games-life-and-game-life ; https://doi.org/10.1038/scientificamerican1070-120 ; https://conwaylife.com/wiki/Lifeline ; https://conwaylife.com/wiki/Gosper_glider_gun ; https://vintageapple.org/byte/pdf/197606_Byte_Magazine_Vol_00-10_The_Game_of_LIFE_in_Color.pdf ; https://conwaylife.com/book/ .

## Matemática

A operação NOT é uma experiência construída com uma referência glider A sempre presente. B=0 deixa A prosseguir; B=1 introduz um glider com orientação oposta e deslocamento (10,10) que aniquila ambos na geração 20. A ausência/presença do glider de saída à geração 32 codifica a negação de B. Não é uma alegação de circuito encadeável universal. O canhão emite um glider por período de 30 gerações, com cinco células adicionais por ciclo; as janelas de desenho podem recortar a evolução infinita. A projeção do R-pentominó reúne estados reais, não uma visualização de um autómato tridimensional.
