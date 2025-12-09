// SIZOL Scanner - Main App Logic

// App State
let currentView = 'scanner';
let currentProduct = null;

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

// Initialize App
function initApp() {
    // Hide splash screen after 2 seconds
    setTimeout(() => {
        document.getElementById('splash-screen').style.display = 'none';
        document.getElementById('app').style.display = 'block';
    }, 2000);

    // Setup event listeners
    setupEventListeners();

    // Check camera permission on load
    checkCameraAvailability();
}

// Setup all event listeners
function setupEventListeners() {
    // Scanner controls
    document.getElementById('start-scan-btn').addEventListener('click', handleStartScan);
    document.getElementById('stop-scan-btn').addEventListener('click', handleStopScan);
    document.getElementById('manual-input-btn').addEventListener('click', showManualInputModal);

    // Navigation
    document.getElementById('back-btn').addEventListener('click', () => switchView('scanner'));
    document.getElementById('info-btn').addEventListener('click', showInfoModal);

    // Modals
    document.getElementById('close-info-modal').addEventListener('click', hideInfoModal);
    document.getElementById('close-manual-modal').addEventListener('click', hideManualInputModal);
    document.getElementById('search-manual-btn').addEventListener('click', handleManualSearch);

    // Manual input - Enter key
    document.getElementById('manual-barcode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleManualSearch();
        }
    });

    // Click outside modal to close
    document.getElementById('info-modal').addEventListener('click', (e) => {
        if (e.target.id === 'info-modal') hideInfoModal();
    });
    document.getElementById('manual-input-modal').addEventListener('click', (e) => {
        if (e.target.id === 'manual-input-modal') hideManualInputModal();
    });
}

// Check if camera is available
async function checkCameraAvailability() {
    const result = await BarcodeScanner.checkCameraPermission();
    
    if (!result.supported) {
        showToast('⚠️ ' + result.message, 5000);
        document.getElementById('start-scan-btn').disabled = true;
    }
}

// Handle Start Scan
async function handleStartScan() {
    const startBtn = document.getElementById('start-scan-btn');
    const stopBtn = document.getElementById('stop-scan-btn');
    const viewport = document.getElementById('scanner-viewport');

    // Check camera permission first
    const permission = await BarcodeScanner.checkCameraPermission();
    
    if (!permission.granted) {
        showToast('⚠️ ' + permission.message, 5000);
        return;
    }

    // Show loading
    showToast('📷 Kamera wird aktiviert...', 2000);

    // Switch buttons
    startBtn.style.display = 'none';
    stopBtn.style.display = 'block';
    viewport.classList.add('active');

    // Start scanner
    try {
        startScanning(handleBarcodeDetected);
        showToast('✓ Scannen Sie einen Barcode', 2000);
    } catch (error) {
        console.error('Scanner error:', error);
        showToast('❌ Fehler beim Starten der Kamera', 3000);
        handleStopScan();
    }
}

// Handle Stop Scan
function handleStopScan() {
    const startBtn = document.getElementById('start-scan-btn');
    const stopBtn = document.getElementById('stop-scan-btn');
    const viewport = document.getElementById('scanner-viewport');

    stopScanning();

    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    viewport.classList.remove('active');
}

// Handle Barcode Detected
function handleBarcodeDetected(barcode) {
    console.log('Barcode scanned:', barcode);
    
    // Haptic feedback if available
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }

    // Show toast
    showToast('✓ Barcode erkannt: ' + barcode, 2000);

    // Stop scanner
    handleStopScan();

    // Search product
    searchProduct(barcode);
}

// Handle Manual Search
function handleManualSearch() {
    const input = document.getElementById('manual-barcode');
    const barcode = input.value.trim();

    if (!barcode) {
        showToast('⚠️ Bitte geben Sie einen Barcode ein', 2000);
        return;
    }

    if (!/^\d+$/.test(barcode)) {
        showToast('⚠️ Barcode darf nur Zahlen enthalten', 2000);
        return;
    }

    hideManualInputModal();
    searchProduct(barcode);
}

// Search Product in Database
function searchProduct(barcode) {
    showToast('🔍 Suche Produkt...', 1000);

    // Simulate slight delay for realism
    setTimeout(() => {
        const product = getProductByBarcode(barcode);

        if (product) {
            displayProduct(product);
        } else {
            displayNoResults(barcode);
        }
    }, 500);
}

// Display Product
function displayProduct(product) {
    currentProduct = product;
    
    const productContent = document.getElementById('product-content');
    productContent.innerHTML = renderProductDetail(product);

    switchView('product');
    showToast('✓ Produkt gefunden!', 2000);
}

// Display No Results
function displayNoResults(barcode) {
    const productContent = document.getElementById('product-content');
    productContent.innerHTML = `
        <div class="no-results">
            <div class="no-results-icon">🔍</div>
            <h3>Produkt nicht gefunden</h3>
            <p>Der Barcode <strong>${barcode}</strong> ist noch nicht in unserer Datenbank.</p>
            <p class="disclaimer-box">
                <strong>Hinweis:</strong> Dies ist eine Demo-Version mit begrenzter Produktdatenbank. 
                Die Vollversion enthält tausende Produkte.
            </p>
            <button class="btn btn-primary" onclick="switchView('scanner')">
                ← Zurück zum Scanner
            </button>
        </div>
    `;
    
    switchView('product');
}

// Render Product Detail (Rechtssicher!)
function renderProductDetail(product) {
    const riskClass = getRiskLevelColor(product.riskLevel);
    const riskText = getRiskLevelText(product.riskLevel);
    const riskIcon = product.riskLevel === 'safe' ? '👍' : 
                     product.riskLevel === 'low' ? 'ℹ️' : 
                     product.riskLevel === 'medium' ? '⚠️' : 
                     product.riskLevel === 'high' ? '🚨' : '☠️';

    // Render ingredients
    const ingredientsHtml = product.ingredients.map(ing => `
        <div class="ingredient-item">
            <div class="ingredient-name">${ing.name}</div>
            <div class="ingredient-info">${ing.description}</div>
            ${ing.healthEffects && ing.healthEffects.length > 0 ? `
                <ul class="health-effects-list" style="margin-top: 8px;">
                    ${ing.healthEffects.map(effect => `<li>${effect}</li>`).join('')}
                </ul>
            ` : ''}
            ${ing.organDamage ? `
                <div style="margin-top: 8px; color: var(--risk-high); font-weight: 600;">
                    Betrifft: ${ing.organDamage}
                </div>
            ` : ''}
            ${ing.sources ? `
                <div class="sources" style="margin-top: 8px;">
                    📚 Quellen: ${ing.sources}
                </div>
            ` : ''}
        </div>
    `).join('');

    // Count ingredient types
    const eNumbers = product.ingredients.filter(i => i.type === 'e_number').length;
    const insects = product.ingredients.filter(i => i.type === 'insect').length;
    const gmo = product.ingredients.filter(i => i.type === 'gmo').length;
    const mrna = product.ingredients.filter(i => i.type === 'mrna').length;
    const contaminants = product.ingredients.filter(i => i.type === 'contaminant').length;

    return `
        <div class="product-header">
            <h2 class="product-name">${product.name}</h2>
            <p class="product-barcode">EAN: ${product.barcode}</p>
            <p style="color: var(--text-secondary); margin-top: 4px;">${product.brand} · ${product.category}</p>
            
            <div class="risk-badge ${riskClass}">
                ${riskIcon} ${riskText}
            </div>
        </div>

        <div class="product-section">
            <h3 class="section-title">📊 Inhaltsstoffe-Übersicht</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px;">
                ${eNumbers > 0 ? `<div style="background: var(--bg-secondary); padding: 12px 16px; border-radius: 8px; flex: 1; min-width: 120px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--sizol-green);">${eNumbers}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">E-Nummern</div>
                </div>` : ''}
                ${insects > 0 ? `<div style="background: var(--bg-secondary); padding: 12px 16px; border-radius: 8px; flex: 1; min-width: 120px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--risk-medium);">${insects}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">🐛 Insekten</div>
                </div>` : ''}
                ${gmo > 0 ? `<div style="background: var(--bg-secondary); padding: 12px 16px; border-radius: 8px; flex: 1; min-width: 120px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--risk-medium);">${gmo}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">🧬 GMO</div>
                </div>` : ''}
                ${mrna > 0 ? `<div style="background: var(--bg-secondary); padding: 12px 16px; border-radius: 8px; flex: 1; min-width: 120px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--risk-high);">${mrna}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">💉 mRNA</div>
                </div>` : ''}
                ${contaminants > 0 ? `<div style="background: var(--bg-secondary); padding: 12px 16px; border-radius: 8px; flex: 1; min-width: 120px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--risk-critical);">${contaminants}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">☠️ Schadstoffe</div>
                </div>` : ''}
            </div>
        </div>

        <div class="product-section">
            <h3 class="section-title">🔬 Inhaltsstoffe-Details</h3>
            <div class="ingredient-list">
                ${ingredientsHtml}
            </div>
        </div>

        <div class="product-section">
            <h3 class="section-title">💡 Empfehlung</h3>
            <p style="font-size: 1rem; line-height: 1.6;">${product.recommendation}</p>
        </div>

        <div class="product-section">
            <div class="disclaimer-box">
                <strong>⚖️ Rechtlicher Hinweis:</strong><br>
                Diese Informationen dienen ausschließlich der Aufklärung und basieren auf wissenschaftlichen Quellen (WHO, EFSA, BfR). 
                Sie ersetzen keine medizinische oder ernährungswissenschaftliche Beratung. 
                Bei gesundheitlichen Fragen konsultieren Sie bitte einen Arzt oder Ernährungsberater.
            </div>
        </div>

        <div class="product-section" style="background: linear-gradient(135deg, var(--sizol-green) 0%, var(--sizol-blue) 100%); color: white; text-align: center;">
            <p style="font-size: 0.9rem; margin-bottom: 8px;">Powered by</p>
            <h3 style="font-size: 1.3rem; margin: 0;">🔍 SIZOL Scanner</h3>
            <p style="font-size: 0.85rem; margin-top: 8px; opacity: 0.9;">
                Schulungs- und Informationszentrum Oberlausitz<br>
                Für bewusste Ernährung und Gesundheit
            </p>
        </div>
    `;
}

// Switch View
function switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    document.getElementById(viewName + '-view').classList.add('active');
    currentView = viewName;

    // Stop scanner if switching away
    if (viewName !== 'scanner') {
        handleStopScan();
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Show Info Modal
function showInfoModal() {
    document.getElementById('info-modal').classList.add('active');
}

// Hide Info Modal
function hideInfoModal() {
    document.getElementById('info-modal').classList.remove('active');
}

// Show Manual Input Modal
function showManualInputModal() {
    document.getElementById('manual-input-modal').classList.add('active');
    document.getElementById('manual-barcode').value = '';
    document.getElementById('manual-barcode').focus();
}

// Hide Manual Input Modal
function hideManualInputModal() {
    document.getElementById('manual-input-modal').classList.remove('active');
}

// Show Toast Notification
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}