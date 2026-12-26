# Links com rastreamento (de onde o visitante veio)

> **Desde 25/12/2026 a linha "Origem: …" não vai mais na mensagem do WhatsApp**, a pedido do dono. A origem continua
> indo para o Google Analytics nos cliques. Os exemplos de mensagem abaixo são de antes dessa mudança.

Toda mensagem que chega pelo WhatsApp do site termina com uma linha **"Origem: …"**
dizendo de onde a pessoa veio. O Google Analytics recebe a mesma informação.

## Links curtos prontos (use estes)

Cada link curto leva para a página principal já com a etiqueta certa.

| Onde colocar | Link | Aparece na mensagem como |
|---|---|---|
| Instagram – link da bio | `cavernatorrinha.com/ig` | Instagram (link da bio) |
| Instagram – stories (figurinha de link) | `cavernatorrinha.com/story` | Instagram (story) |
| Instagram – reels e posts | `cavernatorrinha.com/reels` | Instagram (reels) |
| Facebook – página, botão e posts | `cavernatorrinha.com/fb` | Facebook (página) |
| YouTube – descrição dos vídeos e canal | `cavernatorrinha.com/yt` | YouTube (vídeo) |
| TikTok – link da bio | `cavernatorrinha.com/tiktok` | TikTok (link da bio) |
| WhatsApp – status, catálogo, mensagens | `cavernatorrinha.com/zap` | WhatsApp (status) |
| Google Maps / Perfil da Empresa – campo "Site" | `cavernatorrinha.com/maps` | Google (Perfil da Empresa / Maps) |
| Tripadvisor – campo do site | `cavernatorrinha.com/trip` | Tripadvisor (perfil) |
| QR code em placa, panfleto ou cardápio | `cavernatorrinha.com/qr` | QR code (placa) |

Dá para acrescentar detalhes no fim do link curto, por exemplo:

- um vídeo específico: `cavernatorrinha.com/yt?utm_content=video_roteiro_completo` → YouTube (vídeo) · anúncio/link: video roteiro completo
- um parceiro: `cavernatorrinha.com/qr?utm_source=pousada_lencois` → QR code (pousada lencois)

Nomes sempre em minúsculas, sem acento e sem espaço (use `_`).

## Sem link etiquetado

Mesmo sem etiqueta, o site tenta descobrir a origem:

- **Anúncios:** Google Ads (gclid), Microsoft/Bing Ads (msclkid), TikTok Ads (ttclid) e Meta (fbclid).
- **Site anterior:** Google, Bing, Yahoo, DuckDuckGo, YouTube, Instagram, Threads, Facebook,
  Messenger, TikTok, Kwai, X, LinkedIn, Pinterest, Telegram, e-mail, ChatGPT, Tripadvisor etc.
- **App em que o link foi aberto:** Instagram, Facebook, Messenger, Threads, TikTok, Kwai,
  LinkedIn, Pinterest, Snapchat, X, Telegram e app do Google se identificam mesmo quando
  não informam o site anterior.

O **WhatsApp** é o único app comum que não se identifica de jeito nenhum: sem o link
`cavernatorrinha.com/zap`, quem vem de lá aparece como "Acesso direto".

## Google Ads

O auto-tagging (gclid) já faz a mensagem dizer **"Google Ads"**. Para também saber a
**campanha** e a **palavra-chave**, coloque este **modelo de rastreamento** na conta
(Administrador → Configurações da conta → Rastreamento → Modelo de rastreamento):

```
{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}&utm_term={keyword}
```

Resultado na mensagem: `Origem: Google Ads · campanha: 123456 · anúncio/link: 789 · palavra-chave: caverna torrinha`

## Meta Ads (Facebook e Instagram)

No anúncio, em "Parâmetros de URL", use:

```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
```

Resultado: `Origem: Anúncio Instagram · campanha: … · anúncio/link: …`

Para testar, abra o site com `?utm_debug=1` no fim do link e veja o console do navegador.
