// PWA Installation & Service Worker

let deferredPrompt;
let isInstalled = false;

// Check if app is already installed
if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
    isInstalled = true;
    console.log('App is running as PWA');
}

// Listen for beforeinstallprompt event
window.addEventListener('beforeinstallprompt', (e) => {
    console.log('PWA install prompt available');
    
    // Prevent Chrome's mini-infobar
    e.preventDefault();
    
    // Save event for later
    deferredPrompt = e;
    
    // Show custom install prompt after 5 seconds if not installed
    if (!isInstalled) {
        setTimeout(() => {
            showInstallPrompt();
        }, 5000);
    }
});

// Show custom install prompt
function showInstallPrompt() {
    const promptDiv = document.createElement('div');
    promptDiv.className = 'pwa-install-prompt';
    promptDiv.innerHTML = `
        <h3>📱 SIZOL Scanner installieren</h3>
        <p>Installieren Sie die App auf Ihrem Startbildschirm für schnellen Zugriff!</p>
        <div class="pwa-install-buttons">
            <button class="btn btn-primary" id="install-btn">Installieren</button>
            <button class="btn btn-outline" id="dismiss-install">Später</button>
        </div>
    `;
    
    document.body.appendChild(promptDiv);
    
    // Animate in
    setTimeout(() => {
        promptDiv.classList.add('show');
    }, 100);
    
    // Install button
    document.getElementById('install-btn').addEventListener('click', async () => {
        if (deferredPrompt) {
            // Show browser install prompt
            deferredPrompt.prompt();
            
            // Wait for user choice
            const { outcome } = await deferredPrompt.userChoice;
            console.log('Install outcome:', outcome);
            
            if (outcome === 'accepted') {
                showToast('✓ App wird installiert...', 2000);
            }
            
            // Clear prompt
            deferredPrompt = null;
        }
        
        promptDiv.remove();
    });
    
    // Dismiss button
    document.getElementById('dismiss-install').addEventListener('click', () => {
        promptDiv.remove();
    });
}

// Listen for successful installation
window.addEventListener('appinstalled', () => {
    console.log('PWA installed successfully');
    isInstalled = true;
    showToast('✓ SIZOL Scanner erfolgreich installiert!', 3000);
});

// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('Service Worker registered:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Add to Home Screen instructions for iOS
function showIOSInstallInstructions() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isStandalone = window.navigator.standalone === true;
    
    if (isIOS && !isStandalone) {
        const instructionsDiv = document.createElement('div');
        instructionsDiv.className = 'pwa-install-prompt';
        instructionsDiv.innerHTML = `
            <h3>📱 Auf iOS installieren</h3>
            <p>Tippen Sie auf das <strong>Teilen-Symbol</strong> <span style="font-size: 1.5rem;">⎙</span> und dann auf <strong>"Zum Home-Bildschirm"</strong></p>
            <button class="btn btn-primary" id="close-ios-instructions">Verstanden</button>
        `;
        
        document.body.appendChild(instructionsDiv);
        
        setTimeout(() => {
            instructionsDiv.classList.add('show');
        }, 100);
        
        document.getElementById('close-ios-instructions').addEventListener('click', () => {
            instructionsDiv.remove();
        });
    }
}

// Show iOS instructions after 10 seconds
setTimeout(showIOSInstallInstructions, 10000);

// Manual install button (can be added to settings)
function triggerInstall() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
    } else if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
        showIOSInstallInstructions();
    } else {
        showToast('Installation nicht verfügbar oder bereits installiert', 3000);
    }
}