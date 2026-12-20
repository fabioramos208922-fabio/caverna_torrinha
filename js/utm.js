// Identifica de onde o visitante veio e monta um texto legível que vai junto na mensagem do WhatsApp.
// Ordem: 1) etiqueta UTM no link  2) clique de anúncio (Google, Microsoft, Meta)
//        3) site anterior  4) app em que o link foi aberto (Instagram, Facebook, TikTok…)
(function (root, factory) { const api = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = api; if (root) root.TorrinhaUTM = api; })(typeof window !== 'undefined' ? window : globalThis, function () {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid', 'ttclid'];
  const normalize = (value) => String(value || '').trim().toLowerCase().slice(0, 60).replace(/[^a-z0-9_.%\-]/g, '_');
  const ownHosts = ['cavernatorrinha.com', 'fabioramos208922-fabio.github.io'];

  // Site de origem (quando não há UTM) -> [origem, meio]
  const fromReferrer = (host) => {
    if (!host || ownHosts.includes(host)) return ['direto', ''];
    if (/(^|\.)google\.[a-z.]+$/.test(host)) return ['google', 'organic'];
    if (host === 'bing.com' || host.endsWith('.bing.com')) return ['bing', 'organic'];
    if (host.endsWith('yahoo.com') || host === 'duckduckgo.com' || host.endsWith('ecosia.org') || host.endsWith('yandex.ru') || host.endsWith('yandex.com')) return [host.split('.').slice(-2, -1)[0], 'organic'];
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be') return ['youtube', 'social'];
    if (host.endsWith('instagram.com')) return ['instagram', 'social'];
    if (host.endsWith('threads.net') || host.endsWith('threads.com')) return ['threads', 'social'];
    if (host.endsWith('facebook.com') || host === 'fb.com' || host === 'fb.me') return ['facebook', 'social'];
    if (host.endsWith('messenger.com')) return ['messenger', 'social'];
    if (host.endsWith('tiktok.com')) return ['tiktok', 'social'];
    if (host.endsWith('kwai.com') || host.endsWith('kwai.net')) return ['kwai', 'social'];
    if (host === 't.co' || host === 'x.com' || host === 'twitter.com') return ['x', 'social'];
    if (host.endsWith('linkedin.com') || host === 'lnkd.in') return ['linkedin', 'social'];
    if (host.endsWith('pinterest.com') || host.endsWith('pinterest.com.br') || host === 'pin.it') return ['pinterest', 'social'];
    if (host.endsWith('whatsapp.com') || host === 'wa.me') return ['whatsapp', 'social'];
    if (host === 't.me' || host.endsWith('telegram.org')) return ['telegram', 'social'];
    if (host === 'mail.google.com' || host.endsWith('outlook.live.com') || host.endsWith('mail.yahoo.com')) return ['email', 'email'];
    if (host === 'chatgpt.com' || host === 'chat.openai.com') return ['chatgpt', 'referral'];
    if (host.endsWith('perplexity.ai')) return ['perplexity', 'referral'];
    if (host.endsWith('tripadvisor.com') || host.endsWith('tripadvisor.com.br')) return ['tripadvisor', 'referral'];
    return [host, 'referral'];
  };

  // Apps de celular que abrem links no navegador interno e se identificam no "user agent".
  const fromApp = (ua) => {
    const s = String(ua || '');
    if (/Instagram/i.test(s)) return ['instagram', 'social'];
    if (/Barcelona/.test(s)) return ['threads', 'social'];
    if (/FBAN\/Messenger|MessengerForiOS|FB_IAB\/MESSENGER|Orca-Android/i.test(s)) return ['messenger', 'social'];
    if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(s)) return ['facebook', 'social'];
    if (/musical_ly|BytedanceWebview|TikTok|trill_/i.test(s)) return ['tiktok', 'social'];
    if (/Kwai/i.test(s)) return ['kwai', 'social'];
    if (/LinkedInApp/i.test(s)) return ['linkedin', 'social'];
    if (/Pinterest/i.test(s)) return ['pinterest', 'social'];
    if (/Snapchat/i.test(s)) return ['snapchat', 'social'];
    if (/Twitter|TwitterAndroid/i.test(s)) return ['x', 'social'];
    if (/Telegram/i.test(s)) return ['telegram', 'social'];
    if (/\bLine\//.test(s)) return ['line', 'social'];
    if (/\bGSA\//.test(s)) return ['google', 'organic']; // app do Google (pesquisa pelo app)
    return null;
  };

  // Alguns apps Android avisam o nome do app como site anterior (android-app://pacote).
  const androidApps = {
    'com.google.android.youtube': ['youtube', 'social'],
    'com.google.android.googlequicksearchbox': ['google', 'organic'],
    'com.google.android.gm': ['email', 'email'],
    'com.google.android.apps.maps': ['google', 'maps'],
    'com.instagram.android': ['instagram', 'social'],
    'com.instagram.barcelona': ['threads', 'social'],
    'com.facebook.katana': ['facebook', 'social'],
    'com.facebook.orca': ['messenger', 'social'],
    'com.whatsapp': ['whatsapp', 'social'],
    'com.whatsapp.w4b': ['whatsapp', 'social'],
    'com.zhiliaoapp.musically': ['tiktok', 'social'],
    'com.linkedin.android': ['linkedin', 'social'],
    'org.telegram.messenger': ['telegram', 'social']
  };

  const read = (search, referrer, userAgent) => {
    const p = new URLSearchParams(search || '');
    const out = {};
    keys.forEach((k) => { const v = p.get(k); if (v) out[k] = ['fbclid', 'msclkid', 'ttclid'].includes(k) ? 'sim' : normalize(v); });
    const googleAds = out.gclid || out.gbraid || out.wbraid;
    if (!out.utm_source) {
      if (googleAds) { out.utm_source = 'google'; out.utm_medium = out.utm_medium || 'cpc'; }
      else if (out.msclkid) { out.utm_source = 'bing'; out.utm_medium = out.utm_medium || 'cpc'; }
      else if (out.ttclid) { out.utm_source = 'tiktok'; out.utm_medium = out.utm_medium || 'cpc'; }
      else if (out.fbclid) { const app = fromApp(userAgent); out.utm_source = app && ['instagram', 'facebook'].includes(app[0]) ? app[0] : 'meta'; out.utm_medium = out.utm_medium || 'social'; }
      else {
        let source = 'direto'; let medium = '';
        const ref = String(referrer || '');
        if (ref.startsWith('android-app://')) {
          const pkg = ref.slice('android-app://'.length).split('/')[0].toLowerCase();
          [source, medium] = androidApps[pkg] || [pkg, 'referral'];
        } else {
          let host = '';
          try { host = ref ? new URL(ref).hostname.toLowerCase().replace(/^www\./, '') : ''; } catch {}
          [source, medium] = fromReferrer(host);
        }
        if (source === 'direto') { const app = fromApp(userAgent); if (app) [source, medium] = app; }
        out.utm_source = normalize(source);
        if (medium && !out.utm_medium) out.utm_medium = medium;
      }
    } else if (googleAds && !out.utm_medium) {
      out.utm_medium = 'cpc';
    }
    return out;
  };

  const isPaid = (m) => ['cpc', 'ppc', 'paid', 'paid_search', 'paid_social', 'ads', 'display', 'anuncio'].includes(m);
  const names = { google: 'Google', bing: 'Bing', youtube: 'YouTube', instagram: 'Instagram', threads: 'Threads', facebook: 'Facebook', messenger: 'Messenger', meta: 'Facebook/Instagram', ig: 'Instagram', fb: 'Facebook', tiktok: 'TikTok', kwai: 'Kwai', x: 'X (Twitter)', linkedin: 'LinkedIn', pinterest: 'Pinterest', snapchat: 'Snapchat', whatsapp: 'WhatsApp', telegram: 'Telegram', line: 'LINE', email: 'E-mail', chatgpt: 'ChatGPT', perplexity: 'Perplexity', tripadvisor: 'Tripadvisor', yahoo: 'Yahoo', duckduckgo: 'DuckDuckGo', ecosia: 'Ecosia', yandex: 'Yandex' };
  const mediums = { bio: 'link da bio', story: 'story', stories: 'story', post: 'post', reels: 'reels', video: 'vídeo', descricao: 'descrição', pagina: 'página', status: 'status', perfil_empresa: 'Perfil da Empresa / Maps', maps: 'Maps', perfil: 'perfil', grupo: 'grupo', email: '', social: '' };
  const pretty = (s) => String(s || '').replace(/_/g, ' ');

  // Canal em português claro, ex.: "Google Ads", "Google (pesquisa orgânica)", "Instagram (link da bio)"
  const canal = (v) => {
    const s = v.utm_source || 'direto';
    const m = v.utm_medium || '';
    const nome = names[s] || pretty(s);
    if (s === 'direto') return 'Acesso direto (link digitado, salvo ou sem rastreio)';
    if (s === 'google' && isPaid(m)) return 'Google Ads';
    if (isPaid(m)) return `Anúncio ${nome}`;
    if (m === 'organic') return `${nome} (pesquisa orgânica)`;
    if (m === 'qrcode') return `QR code (${nome})`;
    if (m === 'referral') return `Site ${nome}`;
    if (m in mediums) return mediums[m] ? `${nome} (${mediums[m]})` : nome;
    if (m) return `${nome} (${pretty(m)})`;
    return nome;
  };

  const origem = (v) => {
    if (!v || !v.utm_source) return '';
    const parts = [canal(v)];
    if (v.utm_campaign) parts.push(`campanha: ${pretty(v.utm_campaign)}`);
    if (v.utm_content) parts.push(`anúncio/link: ${pretty(v.utm_content)}`);
    if (v.utm_term) parts.push(`palavra-chave: ${pretty(v.utm_term)}`);
    return parts.join(' · ');
  };

  // Sem informação nova nesta visita (acesso direto) => vale a origem guardada da sessão.
  const hasNewInfo = (v) => v && v.utm_source && v.utm_source !== 'direto';

  return { keys, normalize, read, origem, canal, hasNewInfo, fromApp };
});
