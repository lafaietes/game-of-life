# O Jogo da Vida

Base de produção modular de uma apresentação audiovisual sobre Conway. **Não é uma apresentação concluída.**

## Executar localmente

1. Clonar o repositório e abrir a pasta no VS Code.
2. Importar o ficheiro original aprovado em `scenes/01-opening/index.html` (não é publicado neste repositório público).
3. Na raiz, executar `python3 -m http.server 8000` e abrir http://localhost:8000. Em Windows, usar `py -m http.server 8000` se necessário. Alternativamente, usar a extensão Live Server.
4. O painel indica quais cenas existem e podem ser abertas. O modo apresentação só inclui cenas aprovadas ou a abertura local. As cenas em rascunho não são projetadas.
5. No modo apresentação, Page Up / Page Down navegam entre cenas; Esc sai do modo de apresentação. Os controlos próprios da abertura mantêm-se. Pressionar F dentro da abertura para ecrã inteiro.

## Testes

Com Node.js instalado, executar `node --test`. Não há dependências npm nesta fase.

## Documentação

- [Storyboard](docs/STORYBOARD.md)
- [Direção artística](docs/ART_DIRECTION.md)
- [Fluxo de produção e critérios de aceitação](docs/WORKFLOW.md)
- [Inventário de recursos](docs/ASSETS.md)
- [Registo de alterações](docs/CHANGELOG.md)

O repositório é público. Não incluir dados pessoais, gravações ou material de terceiros sem verificar permissões. Os conteúdos e o guião final são da autoria do apresentador.
