# 📱 SIZOL Scanner - APK erstellen mit Codemagic

## ✅ SO BEKOMMEN SIE IHRE APK-DATEI (Schritt für Schritt)

**Hallo Uwe!**

Diese Anleitung führt Sie durch den **kompletten Prozess**, um aus dieser Flutter-App eine **installierbare APK-Datei** für Ihr Android-Handy zu erstellen.

---

## 🎯 **WAS IST CODEMAGIC?**

**Codemagic** ist ein **kostenloser Online-Service**, der Ihre Flutter-App in eine APK verwandelt:
- ✅ **KOSTENLOS** (500 Build-Minuten pro Monat)
- ✅ **Kein Flutter auf Ihrem PC** nötig
- ✅ **Automatisch** - alles wird für Sie gemacht
- ✅ **10-15 Minuten** bis zur fertigen APK

---

## 📋 **SCHRITT FÜR SCHRITT:**

### **SCHRITT 1: Codemagic-Konto erstellen (2 Minuten)**

1. **Öffnen Sie**: https://codemagic.io/signup

2. **Registrieren Sie sich** mit einer dieser Optionen:
   - ✅ **GitHub** (empfohlen, wenn Sie GitHub haben)
   - ✅ **GitLab**
   - ✅ **Bitbucket**
   - ✅ **E-Mail** (auch möglich)

3. **Bestätigen Sie** Ihre E-Mail-Adresse

4. **Login** auf Codemagic

**Fertig!** ✅ Ihr Codemagic-Konto ist bereit.

---

### **SCHRITT 2: Projekt auf GitHub hochladen (5 Minuten)**

Codemagic benötigt Ihr Projekt auf GitHub, GitLab oder Bitbucket.

#### **Option A: GitHub (Empfohlen)**

**2.1 GitHub-Konto erstellen** (falls noch nicht vorhanden):
- Gehen Sie zu: https://github.com/signup
- Registrieren Sie sich
- Bestätigen Sie Ihre E-Mail

**2.2 Neues Repository erstellen**:
1. Gehen Sie zu: https://github.com/new
2. **Repository name**: `sizol-scanner`
3. **Public** oder **Private** (egal)
4. **NICHT** "Initialize with README" anklicken!
5. **"Create repository"** klicken

**2.3 Projekt hochladen**:

**Mit GitHub Desktop** (einfachst):
1. Download: https://desktop.github.com/
2. Installieren & mit GitHub anmelden
3. **"Add" → "Add Existing Repository"**
4. **Wählen Sie** den `flutter_app` Ordner
5. **"Publish repository"** klicken
6. **FERTIG!** ✅

**ODER per Command Line**:
```bash
cd /pfad/zu/flutter_app
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/IHR_USERNAME/sizol-scanner.git
git push -u origin main
```

#### **Option B: Als ZIP hochladen (Alternative)**

Falls GitHub zu kompliziert ist:
1. **Zippen Sie** den kompletten `flutter_app` Ordner
2. **Hochladen** auf einen Cloud-Service (Dropbox, Google Drive)
3. **Teilen-Link** erstellen
4. **[Alternative unten: Direkter Upload auf Codemagic](#alternative-zip-upload)**

---

### **SCHRITT 3: Codemagic mit Projekt verbinden (3 Minuten)**

1. **Login** auf https://codemagic.io

2. **"Add application"** klicken

3. **Repository auswählen**:
   - Falls GitHub verbunden: Wählen Sie `sizol-scanner` aus der Liste
   - Falls nicht: Klicken Sie **"Connect repository"** und folgen Sie den Schritten

4. **"Flutter App"** als Projekt-Typ wählen

5. **"Finish: Add application"** klicken

**Ihr Projekt ist jetzt in Codemagic!** ✅

---

### **SCHRITT 4: Build konfigurieren (2 Minuten)**

**Die Datei `codemagic.yaml` ist bereits im Projekt enthalten!**

Codemagic erkennt diese automatisch. Sie müssen **nichts** weiter tun!

**OPTIONAL - Falls Sie die E-Mail-Benachrichtigung ändern möchten:**

1. Im Codemagic-Dashboard: **"Workflow settings"** öffnen
2. **"Publishing"** → **"Email"**
3. **Ihre E-Mail eintragen**: `uwewetzko@gmail.com`
4. **Speichern**

---

### **SCHRITT 5: APK-Build starten! (15 Minuten Wartezeit)**

1. In Codemagic: **Ihr Projekt** öffnen

2. **"Start new build"** klicken

3. **Branch**: `main` (oder `master`)

4. **Workflow**: `android-workflow` (sollte automatisch ausgewählt sein)

5. **"Start new build"** bestätigen

**JETZT LÄUFT DER BUILD!** 🚀

Sie sehen in Echtzeit:
- ✅ **Get Flutter packages** (~2 Min)
- ✅ **Flutter analyze** (~1 Min)
- ✅ **Build APK** (~10 Min) ← Das dauert am längsten

**Warten Sie, bis "Build successful" erscheint!** ✅

---

### **SCHRITT 6: APK herunterladen (1 Minute)**

1. Nach erfolgreichem Build erscheint: **"Build successful"** ✅

2. **"Artifacts"** Tab öffnen

3. **Finden Sie**: `app-release.apk`

4. **DOWNLOAD** klicken! 📥

**Sie haben jetzt die APK-Datei auf Ihrem Computer!** 🎉

---

### **SCHRITT 7: APK auf Android-Handy installieren (3 Minuten)**

#### **7.1 APK auf Handy übertragen:**

**Option A - Per USB-Kabel:**
1. Handy per USB an Computer anschließen
2. APK-Datei in den Download-Ordner des Handys kopieren

**Option B - Per E-Mail:**
1. Schicken Sie sich die APK per E-Mail
2. Öffnen Sie die E-Mail auf dem Handy

**Option C - Per Cloud:**
1. Upload APK auf Google Drive / Dropbox
2. Auf Handy herunterladen

#### **7.2 APK installieren:**

1. **APK-Datei antippen** auf Ihrem Handy

2. **Android fragt**: "Möchten Sie diese App installieren?"

3. **Falls Warnung erscheint**: 
   - **"Einstellungen"** antippen
   - **"Aus dieser Quelle zulassen"** ✅ aktivieren
   - **Zurück**

4. **"INSTALLIEREN"** antippen

5. **"FERTIG"** oder **"ÖFFNEN"**

**SIZOL Scanner ist jetzt auf Ihrem Handy installiert!** 🎉📱✨

---

## 🧪 **APP TESTEN:**

### **Demo-Barcodes zum Scannen:**

| Barcode | Produkt | Ergebnis |
|---------|---------|----------|
| `4311596441235` | Alnatura Bio | ✅ **👍 In Ordnung** |
| `4001686309902` | Coca Cola Zero | 🚨 **HOCH** (Aspartam) |
| `5449000131805` | Fanta Orange | 🚨 **HOCH** (E110) |
| `5053990101665` | Pringles | ☠️ **KRITISCH** (Acrylamid) |
| `8000500037560` | Nutella | ⚠️ **MITTEL** (Palmöl) |

1. **App öffnen**
2. **"Scannen starten"** antippen
3. **Kamera-Berechtigung** erlauben
4. **Barcode scannen** oder **manuell eingeben**
5. **Produktdetails** ansehen! ✅

---

## 🎉 **GESCHAFFT!**

**Sie haben jetzt:**
- ✅ Codemagic-Konto
- ✅ Projekt auf GitHub
- ✅ APK-Datei erstellt
- ✅ App auf Android installiert
- ✅ SIZOL Scanner funktioniert! 🚀

---

## 🔧 **ÄNDERUNGEN VORNEHMEN:**

**Wenn Sie die App später ändern möchten:**

1. **Code bearbeiten** (z.B. mehr Produkte in `lib/data/product_database.dart`)
2. **Auf GitHub pushen**:
   ```bash
   git add .
   git commit -m "Neue Produkte hinzugefügt"
   git push
   ```
3. **In Codemagic**: **"Start new build"** klicken
4. **Neue APK** herunterladen
5. **Auf Handy neu installieren** (überschreibt alte Version)

---

## ❓ **HÄUFIGE PROBLEME:**

### **❌ "Build failed"**

**Lösung 1 - Log prüfen:**
- Im Codemagic: **"Build log"** öffnen
- Schauen Sie, wo es fehlgeschlagen ist
- Meist: Fehlende Dependency oder Tippfehler

**Lösung 2 - Neu bauen:**
- **"Start new build"** nochmal klicken
- Manchmal hilft ein zweiter Versuch

### **❌ "App lässt sich nicht installieren"**

**Lösung:**
- **Einstellungen** → **Sicherheit** → **"Unbekannte Apps installieren"**
- **Chrome** (oder wo Sie die APK öffnen) → **Erlauben** ✅

### **❌ "Kamera funktioniert nicht"**

**Lösung:**
- **Einstellungen** → **Apps** → **SIZOL Scanner** → **Berechtigungen**
- **Kamera** → **Erlauben** ✅

### **❌ "Repository nicht gefunden"**

**Lösung:**
- Prüfen Sie, ob das Repository auf GitHub **Public** ist
- Oder: Verbinden Sie Codemagic mit Ihrem GitHub-Konto:
  - Codemagic → **"Settings"** → **"GitHub"** → **"Connect"**

---

## 💡 **ALTERNATIVE: ZIP-UPLOAD**

<a name="alternative-zip-upload"></a>

**Falls GitHub zu kompliziert ist:**

**Codemagic unterstützt leider keinen direkten ZIP-Upload.**

**Alternative: Lokaler Build** (wenn Sie Flutter installiert haben):

```bash
cd /pfad/zu/flutter_app
flutter pub get
flutter build apk --release
```

APK liegt dann unter: `build/app/outputs/flutter-apk/app-release.apk`

**ODER:**

**Ich helfe Ihnen!** Schreiben Sie mir eine E-Mail und ich baue die APK für Sie:
uwewetzko@gmail.com

---

## 📧 **SUPPORT:**

**Bei Problemen:**
1. **Lesen Sie** diese Anleitung nochmal durch
2. **Prüfen Sie** die Build-Logs in Codemagic
3. **Schreiben Sie** mir: uwewetzko@gmail.com

---

## 🚀 **NÄCHSTE SCHRITTE:**

**Nach erfolgreicher Installation:**
1. ✅ **Testen Sie** die App mit den Demo-Barcodes
2. ✅ **Fügen Sie** eigene Produkte hinzu (`lib/data/product_database.dart`)
3. ✅ **Bauen Sie** eine neue APK mit Codemagic
4. ✅ **Optional**: Veröffentlichen Sie im **Play Store** (später)

---

**Viel Erfolg mit Ihrer SIZOL Scanner App, Uwe! 🌟📱✨**

---

**© 2024 SIZOL - Schulungs- und Informationszentrum Oberlausitz**