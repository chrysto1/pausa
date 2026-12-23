<p align="center">
  <img src="assets/pausa128.png" width="80" height="80" alt="">
</p>

<h1 align="center">Pausa</h1>

<p align="center"><strong>Uma pausa para recomeçar.</strong></p>

<p align="center">
  <a href="https://pausa-psi-nine.vercel.app/">Site oficial</a> ·
  <a href="https://pausa-psi-nine.vercel.app/pausa-brave.zip">Baixar para Brave</a> ·
  <a href="https://pausa-psi-nine.vercel.app/privacidade.html">Privacidade</a> ·
  <a href="README.en.md">English</a>
</p>

A **Pausa** é uma extensão gratuita para o Brave no computador. Quando um site adulto é bloqueado, ela oferece uma reflexão bíblica, uma oração e um passo prático para aquele momento. Você também pode abrir a pausa por iniciativa própria.

![Tela da Pausa com cinco temas de reflexão e uma ação prática](assets/pt1.webp)

## Recursos

| Recurso | Como funciona |
| --- | --- |
| Proteção ao navegar | Bloqueie domínios, defina exceções e escolha horários de proteção adicional. |
| Ajuda imediata | Abra **Preciso de ajuda agora** para uma pausa guiada com respiração, reflexão e oração. |
| Devocional diário | Explore 50 leituras em cinco temas, guarde favoritas e ative um lembrete discreto no ícone. |
| Minha jornada | Siga um plano de 30 dias, registre suas reflexões e acompanhe seu progresso no próprio ritmo. |
| Personalização | Escolha português ou inglês, tema claro ou escuro e música instrumental opcional. |

<details>
<summary>Ver o devocional e o plano de 30 dias</summary>

![Devocional diário](assets/pt2.webp)
![Plano de restauração](assets/pt5.webp)

</details>

## Instalação no Brave

**Versão 2.7.0** · Computador · Instalação manual · Manifest V3

1. [Baixe o ZIP da extensão](https://pausa-psi-nine.vercel.app/pausa-brave.zip) e extraia o conteúdo em um local permanente.
2. Abra `brave://extensions` e ative **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e selecione a pasta `pausa` que contém `manifest.json`.
4. Siga o guia de boas-vindas e fixe a Pausa na barra do navegador.

> **Manifesto ausente?** Confira se você selecionou a pasta que contém diretamente o arquivo `manifest.json`. A pasta Downloads e o ZIP fechado não servem para essa etapa.

**Teste de bloqueio.** Abra **Configurações → Proteção**, ative **Teste de bloqueio** e salve. Acesse [example.com](https://example.com/) para conferir o redirecionamento. Depois desative o teste e salve novamente.

**Atualizações.** Substitua os arquivos na mesma pasta usada na instalação e clique em **Recarregar** em `brave://extensions`. Confira se a proteção continua ativa.

<details>
<summary>Conferir a integridade do ZIP da versão 2.7.0</summary>

Calcule o SHA-256 de `pausa-brave.zip` e compare com o valor abaixo.

```text
e4ff215b6c7f265159f7248f472dd037c3fb05cbe3e68de573519e93666eec76
```

</details>

## Privacidade e limites

A filtragem e a análise de imagens acontecem no dispositivo. A Pausa funciona sem conta e não registra tentativas de acesso. O histórico do navegador é independente.

- O diário fica no perfil do navegador, sem criptografia própria. Quem tiver acesso ao perfil poderá ler as anotações.
- O PIN opcional protege configurações sensíveis. O navegador ainda permite desativar ou remover a extensão.
- O filtro pode bloquear conteúdo legítimo ou deixar passar material explícito. A análise visual é experimental e não classifica vídeos.

Consulte a [política de privacidade](https://pausa-psi-nine.vercel.app/privacidade.html) para saber quais dados ficam armazenados e como apagá-los.

## Código e contribuições

Este repositório reúne o **site estático** publicado na Vercel e o **pacote da extensão**. O código editável da extensão fica dentro de [pausa-brave.zip](./pausa-brave.zip).

| Caminho | Conteúdo |
| --- | --- |
| `index.html`, `en.html` | Páginas principais em português e inglês |
| `site.css`, `site.js`, `assets/` | Estilos, interações, fontes e imagens |
| `privacidade.html`, `privacy.html` | Políticas de privacidade |
| `pausa-brave.zip → pausa/` | Manifesto, filtros, interface, leituras e licenças |
| `pausa/fonte-modelo/` dentro do ZIP | Código de construção do classificador local |

Leia o [guia de contribuição](CONTRIBUTING.md) para executar o site, testar mudanças e seguir o padrão de commits. Para [relatar um problema](https://github.com/chrysto1/pausa/issues), use dados fictícios e remova informações pessoais das capturas.

## Licença e créditos

Copyright © 2026 [chrysto1](https://github.com/chrysto1). O código original do site e da extensão está sob a [GNU GPL versão 3 apenas](LICENSE) (`GPL-3.0-only`), sem garantia. Ao redistribuir versões modificadas, preserve os avisos de autoria e licença, indique as mudanças e disponibilize o código-fonte correspondente conforme a GPL.

O nome e o logotipo identificam o projeto oficial. A licença do código não concede direitos de marca nem endosso a versões independentes. Fotografias e textos devocionais independentes ficam fora dessa licença.

A Pausa utiliza a base HaGeZi NSFW, NSFWJS, TensorFlow.js, Lucide, Lora e DM Sans. As licenças de terceiros estão em [assets](assets/) e no ZIP. Consulte `pausa/BASE.txt` e `pausa/AVISOS.txt` para detalhes.

**[Doe um café pelo Ko-fi](https://ko-fi.com/chrysto)** · A contribuição é voluntária. Todos os recursos são gratuitos.
