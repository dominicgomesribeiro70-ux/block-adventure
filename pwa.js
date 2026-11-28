(() => {
  const installButton = document.getElementById('pwaInstallBtn');
  if (!installButton) return;
  let installPrompt = null;
  const isInstalled = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const refreshButton = () => {
    if (isInstalled()) {
      installButton.textContent = 'Jogo instalado';
      installButton.disabled = true;
      installButton.title = 'Block Adventure já está instalado neste dispositivo.';
    }
  };
  refreshButton();
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    installButton.textContent = 'Instalar jogo';
    installButton.disabled = false;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    refreshButton();
  });
  installButton.addEventListener('click', async () => {
    if (isInstalled()) return;
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (choice?.outcome === 'accepted') {
        installButton.textContent = 'Instalando…';
        installButton.disabled = true;
      } else {
        installButton.textContent = 'Instalar jogo';
      }
      return;
    }
    alert('Para instalar o Block Adventure, abra a versão publicada em um endereço HTTPS. No Android/Chrome, toque em “Instalar app” ou “Adicionar à tela inicial” no menu do navegador. No iPhone/iPad, abra no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”. Se esta for uma cópia aberta como arquivo, primeiro é preciso publicar a pasta PWA em HTTPS.');
  });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('PWA offline cache não registrado:', error)));
  }
})();
