const assert = require('node:assert/strict');
const { read, origem, normalize, hasNewInfo } = require('../js/utm.js');
let n = 0; const t = (got, want) => { assert.equal(got, want); n++; };

// Google Ads (auto-tagging): gclid sem UTM, vindo do google.com
t(origem(read('?gclid=abc', 'https://www.google.com/')), 'Google Ads');
t(read('?gclid=abc', '').utm_medium, 'cpc');
t(read('?gclid=abc', '').gclid, 'abc');
t(origem(read('?gbraid=x', '')), 'Google Ads');
t(origem(read('?wbraid=x', '')), 'Google Ads');
// Google Ads com modelo de rastreamento (UTM + palavra-chave)
t(origem(read('?utm_source=google&utm_medium=cpc&utm_campaign=caverna_chapada&utm_term=caverna+torrinha&gclid=1', '')), 'Google Ads · campanha: caverna chapada · palavra-chave: caverna torrinha');
// Google orgânico e outros buscadores
t(origem(read('', 'https://www.google.com.br/')), 'Google (pesquisa orgânica)');
t(origem(read('', 'https://www.bing.com/search?q=x')), 'Bing (pesquisa orgânica)');
// Anúncio da Microsoft (Bing Ads): msclkid
t(origem(read('?msclkid=abc', 'https://www.bing.com/')), 'Anúncio Bing');
t(read('?msclkid=abc', '').utm_medium, 'cpc');
// Redes sociais
t(origem(read('?fbclid=x', '')), 'Facebook/Instagram');
t(origem(read('', 'https://l.instagram.com/')), 'Instagram');
t(origem(read('?utm_source=instagram&utm_medium=bio', '')), 'Instagram (link da bio)');
t(origem(read('?utm_source=facebook&utm_medium=paid_social&utm_campaign=verao&utm_content=video1', '')), 'Anúncio Facebook · campanha: verao · anúncio/link: video1');
t(origem(read('', 'https://youtube.com/watch')), 'YouTube');
t(origem(read('?utm_source=youtube&utm_medium=video&utm_content=descricao', '')), 'YouTube (vídeo) · anúncio/link: descricao');
// QR code, sites parceiros e acesso direto
t(origem(read('?utm_source=pousada_x&utm_medium=qrcode', '')), 'QR code (pousada x)');
t(origem(read('', 'https://www.tripadvisor.com.br/x')), 'Site Tripadvisor');
t(origem(read('', '')), 'Acesso direto (link digitado, salvo ou sem rastreio)');
t(origem(read('', 'https://cavernatorrinha.com/termos.html')), 'Acesso direto (link digitado, salvo ou sem rastreio)');
// Apps que abrem o link por dentro (sem site anterior): Instagram, Facebook, TikTok
t(origem(read('', '', "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 330.0.0.0 (iPhone14,5; iOS 17_5; pt_BR)")), 'Instagram');
t(origem(read('', '', "Mozilla/5.0 (Linux; Android 14; SM-A146M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/470.0.0.0;]")), 'Facebook');
t(origem(read('', '', "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36 trill_340000 BytedanceWebview/d8a21c6")), 'TikTok');
t(origem(read('', '', "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Mobile Safari/537.36")), 'Acesso direto (link digitado, salvo ou sem rastreio)');
t(origem(read('?fbclid=x', '', "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 330.0.0.0 (iPhone14,5; iOS 17_5; pt_BR)")), 'Instagram');
// Etiqueta UTM vale mais que o app
t(origem(read('?utm_source=instagram&utm_medium=story', '', "Mozilla/5.0 (Linux; Android 14; SM-A146M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/470.0.0.0;]")), 'Instagram (story)');
// Apps Android que avisam o nome
t(origem(read('', 'android-app://com.google.android.youtube/')), 'YouTube');
t(origem(read('', 'android-app://com.google.android.gm/')), 'E-mail');
t(origem(read('', 'https://l.facebook.com/')), 'Facebook');
t(origem(read('', 'https://www.threads.net/')), 'Threads');
// Links curtos do site
t(origem(read('?utm_source=google&utm_medium=perfil_empresa', '')), 'Google (Perfil da Empresa / Maps)');
t(origem(read('?utm_source=whatsapp&utm_medium=status', '')), 'WhatsApp (status)');
t(origem(read('?utm_source=placa&utm_medium=qrcode', '')), 'QR code (placa)');
t(origem(read('?ttclid=abc', '')), 'Anúncio TikTok');
// Regras auxiliares
t(hasNewInfo(read('', '')), false);
t(hasNewInfo(read('?gclid=1', '')), true);
t(normalize(' Áçento <teste>! '), '__ento__teste__');
console.log(`UTM tests: ${n} passed`);
