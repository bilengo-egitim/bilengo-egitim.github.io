// n8n sohbet adresi
const SOHBET_ADRESI = 'https://stronger-auburn-classes-signal.trycloudflare.com/webhook/0b6c397c-0ea6-4c98-906b-edb8228b704b/chat';

// Sohbet penceresinin stil dosyasını yükle
const stil = document.createElement('link');
stil.rel = 'stylesheet';
stil.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.49.7/dist/style.css';
document.head.appendChild(stil);

// Bağlantı hatalarında Türkçe mesaj göster
const orijinalFetch = window.fetch.bind(window);

window.fetch = async (input, options) => {
    const adres = input instanceof Request ? input.url : String(input);

    if (!adres.startsWith(SOHBET_ADRESI)) {
        return orijinalFetch(input, options);
    }

    try {
        const yanit = await orijinalFetch(input, options);
        if (yanit.ok) return yanit;
    } catch {
        // Ağ hatasında aşağıdaki mesajı döndür
    }

    return new Response(JSON.stringify({
        output: 'Şu anda asistana ulaşılamıyor. Lütfen biraz sonra yeniden deneyin ya da iletişim sayfasından bize yazın.'
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};

// Sohbet bileşenini yükle
const { createChat } = await import(
    'https://cdn.jsdelivr.net/npm/@n8n/chat@1.49.7/dist/chat.bundle.es.js'
);

// Sohbet penceresini oluştur
createChat({
    webhookUrl: SOHBET_ADRESI,
    mode: 'window',
    loadPreviousSession: false,
    showWelcomeScreen: false,
    defaultLanguage: 'en',
    initialMessages: [
        'Merhaba! Ben bu sitenin yapay zeka asistanıyım. Sorularınızı yanıtlamak için buradayım.',
        'Lütfen kişisel veya gizli bilgilerinizi paylaşmayın.'
    ],
    i18n: {
        en: {
            title: 'Size nasıl yardımcı olabilirim?',
            subtitle: 'Yanıtlar bu sitedeki sayfalardan hazırlanır.',
            inputPlaceholder: 'Sorunuzu yazın...',
            footer: '',
            getStarted: 'Sohbete başla',
            closeButtonTooltip: 'Kapat'
        }
    }
});
