# Como contribuir com a Pausa

A Pausa reúne um site estático e uma extensão para o Brave. Antes de propor uma mudança, confira as [issues abertas](https://github.com/chrysto1/pausa/issues) para evitar trabalho duplicado.

## Relate problemas com privacidade

Descreva o comportamento esperado, o resultado observado, a versão do navegador e os passos para reproduzir o problema. Para testar o bloqueio, use `example.com` no modo de teste da extensão.

Não inclua histórico de navegação, anotações, propósito pessoal, PIN, dados de conta ou capturas que identifiquem alguém. Se o problema envolver dados sensíveis, omita os detalhes privados da discussão pública.

## Prepare o ambiente

Faça um fork se você não tiver acesso de escrita. Clone a sua cópia e abra uma branch curta para a mudança.

```sh
git clone https://github.com/chrysto1/pausa.git
cd pausa
git switch -c docs/guia-instalacao
```

Se estiver usando um fork, substitua `chrysto1` pelo seu usuário no comando de clonagem.

### Site

O site usa HTML, CSS e JavaScript. Se tiver Python 3, execute o comando abaixo na raiz do repositório e abra [a página local](http://127.0.0.1:8080/).

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Mantenha as versões em português e inglês alinhadas. Teste as duas em telas largas e estreitas. Confira o menu, a navegação por teclado, as capturas, a política de privacidade e o download.

### Extensão

Extraia `pausa-brave.zip` em uma pasta de trabalho separada. Carregue a pasta interna `pausa` em `brave://extensions` usando o modo do desenvolvedor. Use um perfil de teste e dados fictícios.

O código editável está no pacote. Se alterar o classificador, consulte `pausa/AVISOS.txt` e `pausa/fonte-modelo/`. Para mudanças no código da extensão, inclua no pull request uma descrição dos arquivos alterados e um diff textual revisável. Um ZIP sozinho dificulta a revisão.

Ao preparar uma nova distribuição, mantenha `pausa/manifest.json` dentro do ZIP e exclua `_metadata`, `node_modules` e dados locais. Confira a instalação a partir do arquivo final, os idiomas, o modo escuro e as configurações de proteção. Atualize a versão e o tamanho nas páginas do site e a soma SHA-256 nos dois READMEs.

## Padrão de commits

Use [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/) com descrições em português. Cada commit deve representar uma mudança que possa ser revisada e revertida de forma independente.

```text
tipo(escopo): descrição curta da mudança

Motivo e impacto da mudança, quando necessário.

Refs: #123
```

| Tipo | Quando usar | Exemplo |
| --- | --- | --- |
| `feat` | Recurso novo | `feat(extensao): adiciona lembrete diário opcional` |
| `fix` | Correção | `fix(site): corrige o link de download em inglês` |
| `docs` | Documentação | `docs(readme): explica a instalação no Brave` |
| `style` | Formatação sem mudança de comportamento | `style(site): uniformiza a indentação do CSS` |
| `refactor` | Reorganização interna | `refactor(filtros): centraliza a leitura das regras` |
| `test` | Testes | `test(guia): verifica a primeira instalação` |
| `chore` | Manutenção e distribuição | `chore(release): prepara o pacote da versão 2.7.0` |

Prefira verbos no presente, como “adiciona”, “corrige” e “atualiza”. Indique mudanças incompatíveis com `!` após o escopo e explique a migração no corpo. Referências a issues são opcionais.

Para usar o modelo deste projeto ao executar `git commit` sem `-m`, rode uma vez na raiz do clone local.

```sh
git config --local commit.template commit-template.txt
```

## Abra o pull request

- Explique o problema e a solução em poucas linhas.
- Informe como testou a mudança e quais limitações permanecem.
- Para alterações visuais, inclua capturas sem informações pessoais.
- Se alterar permissões ou tratamento de dados, revise as políticas de privacidade nos dois idiomas.
- Mantenha as licenças e os créditos dos arquivos alterados.

A branch `main` alimenta o site de produção na Vercel. Confira o resultado da implantação depois da integração.
