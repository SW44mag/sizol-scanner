# 🔍 SIZOL Scanner - Flutter App

**Lebensmittel-Informationssystem für bewusste Ernährung**

Eine native Flutter-App für Android, die Barcode-Scanning und detaillierte Lebensmittel-Analysen bietet.

---

## 🚀 **APK ERSTELLEN - STARTEN SIE HIER:**

### **📱 Für Uwe (Nicht-Techniker):**
→ **Lesen Sie: [CODEMAGIC_ANLEITUNG.md](CODEMAGIC_ANLEITUNG.md)**

**Das ist die komplette Schritt-für-Schritt-Anleitung**, um aus dieser App eine APK-Datei zu erstellen und auf Ihrem Android-Handy zu installieren!

### **💻 Für Entwickler:**
```bash
flutter pub get
flutter build apk --release
```

APK liegt unter: `build/app/outputs/flutter-apk/app-release.apk`

---

## ✅ **Features**

### **Kern-Funktionen:**
- 📷 **Barcode-Scanner** mit mobile_scanner (native Performance)
- 🔢 **10 Demo-Produkte** mit echten Barcodes
- 🧬 **Inhaltsstoff-Analyse**: E-Nummern, Insekten, GMO, Schadstoffe
- 🚦 **5-Stufen Risiko-System**: Safe → Low → Medium → High → Critical
- 👍 **Grüner Daumen** für unbedenkliche Produkte
- 📚 **Wissenschaftliche Quellen**: WHO, EFSA, BfR
- ⚖️ **Rechtssichere Formulierungen** (Deutschland)

### **Technische Features:**
- ✅ Native Flutter-App (keine WebView)
- ✅ Material Design 3
- ✅ Provider State Management
- ✅ Google Fonts Integration
- ✅ Responsive Design
- ✅ Offline-fähig (lokale Datenbank)

---

## 📦 **Projekt-Struktur**

```
flutter_app/
├── lib/
│   ├── main.dart                  # App Entry Point
│   ├── screens/
│   │   ├── splash_screen.dart     # Splash-Screen
│   │   ├── home_screen.dart       # Startseite
│   │   ├── scanner_screen.dart    # Barcode-Scanner
│   │   ├── product_detail_screen.dart  # Produktdetails
│   │   └── info_screen.dart       # Info & Rechtliches
│   ├── models/
│   │   └── product.dart           # Datenmodelle
│   ├── providers/
│   │   └── product_provider.dart  # State Management
│   └── data/
│       └── product_database.dart  # 10 Demo-Produkte
│
├── android/                       # Android-Konfiguration
├── pubspec.yaml                   # Dependencies
├── codemagic.yaml                 # CI/CD Konfiguration
├── CODEMAGIC_ANLEITUNG.md        # APK-Build-Anleitung
└── README.md                      # Diese Datei
```

---

## 🧪 **Demo-Barcodes**

| Barcode | Produkt | Risiko | Hauptinhaltsstoff |
|---------|---------|--------|-------------------|
| 4311596441235 | Alnatura Bio Apfelmus | ✅ Safe | Bio-Äpfel |
| 4001686309902 | Coca Cola Zero | 🚨 High | E951 Aspartam |
| 5449000131805 | Fanta Orange | 🚨 High | E110, Zucker |
| 5053990101665 | Pringles | ☠️ Critical | Acrylamid |
| 8000500037560 | Nutella | ⚠️ Medium | Palmöl |
| 9002490100070 | Red Bull | 🚨 High | Koffein, Taurin |
| 4001686331040 | Haribo Goldbären | ⚠️ Medium | E120 Cochenille |
| 7622300489922 | Milka Schokolade | ℹ️ Low | E476 |
| 4025500021467 | Müller Milch | ⚠️ Medium | E407 Carrageen |
| 5053827171892 | Kellogg's Cornflakes | ⚠️ Medium | GMO Mais |

---

## 🔧 **Entwicklung**

### **Voraussetzungen:**
- Flutter SDK 3.0+
- Android Studio / VS Code
- Android SDK (API Level 21+)

### **Setup:**
```bash
# Dependencies installieren
flutter pub get

# App starten (Debug)
flutter run

# APK erstellen (Release)
flutter build apk --release

# App Bundle für Play Store
flutter build appbundle --release
```

---

## 📱 **APK-Installation**

### **Methode 1: Codemagic (Empfohlen für Nicht-Entwickler)**
→ Siehe [CODEMAGIC_ANLEITUNG.md](CODEMAGIC_ANLEITUNG.md)

### **Methode 2: Lokaler Build**
```bash
flutter build apk --release
adb install build/app/outputs/flutter-apk/app-release.apk
```

### **Methode 3: Manueller Transfer**
1. APK auf Handy kopieren (USB, E-Mail, Cloud)
2. APK antippen
3. "Unbekannte Quellen" erlauben
4. Installieren

---

## 🎨 **Anpassungen**

### **Mehr Produkte hinzufügen:**

Bearbeiten Sie `lib/data/product_database.dart`:

```dart
Product(
  id: '11',
  name: 'Ihr Produkt',
  barcode: '1234567890123',
  brand: 'Marke',
  category: 'Kategorie',
  riskLevel: 'medium',
  ingredients: [
    Ingredient(
      id: 'E123',
      name: 'E123 - Name',
      type: 'e_number',
      riskLevel: 'medium',
      description: 'Beschreibung',
      healthEffects: ['Effekt 1', 'Effekt 2'],
      organDamage: 'Organe',
      sources: 'WHO, EFSA',
    ),
  ],
  recommendation: 'Ihre Empfehlung',
),
```

### **Farben ändern:**

Bearbeiten Sie `lib/main.dart`:

```dart
colorScheme: ColorScheme.fromSeed(
  seedColor: const Color(0xFF2E7D32), // Ihr Grünton
  brightness: Brightness.light,
),
```

---

## ⚖️ **Rechtssicherheit**

### **Compliance:**
- ✅ Heilmittelwerbegesetz (HWG) - Keine Heilversprechen
- ✅ Health Claims VO (HCVO) - Keine medizinischen Aussagen
- ✅ Lebensmittelgesetzbuch (LFGB) - Sachliche Information
- ✅ UWG - Keine irreführende Werbung

### **Disclaimer:**
Überall in der App:
> "Diese App dient ausschließlich der Information und ersetzt keine medizinische Beratung."

---

## 📦 **Dependencies**

```yaml
dependencies:
  flutter:
    sdk: flutter
  mobile_scanner: ^3.5.5      # Barcode-Scanner
  provider: ^6.1.1            # State Management
  google_fonts: ^6.1.0        # Schriftarten
  shared_preferences: ^2.2.2  # Lokaler Speicher
  sqflite: ^2.3.0             # Datenbank
  url_launcher: ^6.2.2        # URL öffnen
```

---

## 🚀 **Play Store Veröffentlichung (später)**

### **Vorbereitung:**
1. **App-Icon** erstellen (512x512 PNG)
2. **Screenshots** machen (Handy-Screenshots)
3. **App-Beschreibung** schreiben
4. **Play Console-Konto** erstellen ($25 einmalig)

### **Build für Play Store:**
```bash
flutter build appbundle --release
```

### **Upload:**
1. Google Play Console öffnen
2. App erstellen
3. AAB hochladen (`build/app/outputs/bundle/release/app-release.aab`)
4. Beschreibung, Screenshots, etc. hinzufügen
5. Zur Prüfung einreichen

**Dauer:** 1-3 Tage Google-Prüfung

---

## 📞 **Support**

**SIZOL - Schulungs- und Informationszentrum Oberlausitz**

- E-Mail: uwewetzko@gmail.com
- Für ganzheitliche Gesundheit und Bewusstseinsentwicklung

---

## 📄 **Lizenz**

© 2024 SIZOL - Alle Rechte vorbehalten.

---

**Version:** 1.0.0  
**Letzte Aktualisierung:** Dezember 2024