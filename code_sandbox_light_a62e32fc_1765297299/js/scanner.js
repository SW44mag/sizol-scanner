// SIZOL Scanner - Barcode Scanner Logic with QuaggaJS

class BarcodeScanner {
    constructor() {
        this.isScanning = false;
        this.onDetectedCallback = null;
    }

    // Initialize Scanner
    init(videoElement, onDetected) {
        this.onDetectedCallback = onDetected;
        
        Quagga.init({
            inputStream: {
                name: "Live",
                type: "LiveStream",
                target: videoElement,
                constraints: {
                    width: { min: 640, ideal: 1280, max: 1920 },
                    height: { min: 480, ideal: 720, max: 1080 },
                    facingMode: "environment", // Back camera
                    aspectRatio: { min: 1, max: 2 }
                }
            },
            locator: {
                patchSize: "medium",
                halfSample: true
            },
            numOfWorkers: navigator.hardwareConcurrency || 4,
            frequency: 10,
            decoder: {
                readers: [
                    "ean_reader",
                    "ean_8_reader",
                    "code_128_reader",
                    "code_39_reader",
                    "upc_reader",
                    "upc_e_reader"
                ],
                multiple: false
            },
            locate: true
        }, (err) => {
            if (err) {
                console.error("Quagga initialization failed:", err);
                this.handleError(err);
                return;
            }
            console.log("Quagga initialized successfully");
        });

        // Listen for detected barcodes
        Quagga.onDetected(this._onDetected.bind(this));
    }

    // Start scanning
    start() {
        if (this.isScanning) return;
        
        Quagga.start();
        this.isScanning = true;
        console.log("Scanner started");
    }

    // Stop scanning
    stop() {
        if (!this.isScanning) return;
        
        Quagga.stop();
        this.isScanning = false;
        console.log("Scanner stopped");
    }

    // Internal: Handle barcode detection
    _onDetected(result) {
        if (!result || !result.codeResult) return;

        const code = result.codeResult.code;
        const confidence = result.codeResult.error || 0;

        // Only process high-confidence scans (lower error = higher confidence)
        if (confidence < 0.1) {
            console.log("Barcode detected:", code, "Confidence:", (1 - confidence) * 100, "%");
            
            if (this.onDetectedCallback) {
                this.onDetectedCallback(code);
            }
            
            // Stop after successful scan
            this.stop();
        }
    }

    // Handle errors
    handleError(err) {
        let message = "Kamera-Zugriff nicht möglich";
        
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
            message = "Kamera-Berechtigung verweigert. Bitte erlauben Sie den Kamera-Zugriff in Ihren Browser-Einstellungen.";
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
            message = "Keine Kamera gefunden. Bitte überprüfen Sie Ihr Gerät.";
        } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
            message = "Kamera wird bereits verwendet. Bitte schließen Sie andere Apps, die die Kamera nutzen.";
        } else if (err.name === "OverconstrainedError" || err.name === "ConstraintNotSatisfiedError") {
            message = "Kamera erfüllt nicht die Anforderungen. Versuchen Sie es mit einer anderen Kamera.";
        }

        showToast(message, 5000);
    }

    // Check camera permissions
    static async checkCameraPermission() {
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                return {
                    supported: false,
                    message: "Ihr Browser unterstützt keinen Kamera-Zugriff"
                };
            }

            // Try to get camera permission
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: "environment" } 
            });
            
            // Stop stream immediately - we just wanted to check permission
            stream.getTracks().forEach(track => track.stop());
            
            return {
                supported: true,
                granted: true,
                message: "Kamera-Zugriff erlaubt"
            };
        } catch (err) {
            return {
                supported: true,
                granted: false,
                error: err,
                message: err.name === "NotAllowedError" 
                    ? "Kamera-Berechtigung verweigert" 
                    : "Kamera-Zugriff nicht möglich"
            };
        }
    }
}

// Global scanner instance
let scanner = null;

// Initialize scanner when needed
function initScanner(onDetected) {
    if (!scanner) {
        scanner = new BarcodeScanner();
    }
    scanner.init(document.getElementById('scanner-video'), onDetected);
}

// Start scanning
function startScanning(onDetected) {
    initScanner(onDetected);
    scanner.start();
}

// Stop scanning
function stopScanning() {
    if (scanner) {
        scanner.stop();
    }
}