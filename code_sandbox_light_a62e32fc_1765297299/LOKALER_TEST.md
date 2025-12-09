# 🧪 SIZOL Scanner - Lokaler Test

## Auf Ihrem Computer testen (vor Online-Stellung)

### **Option 1: Python (einfachst)**

Wenn Python installiert ist:

```bash
# Im sizol-scanner Ordner:
python -m http.server 8000
```

Dann öffnen: http://localhost:8000

### **Option 2: PHP**

Wenn PHP installiert ist:

```bash
# Im sizol-scanner Ordner:
php -S localhost:8000
```

Dann öffnen: http://localhost:8000

### **Option 3: Node.js/npx**

Wenn Node.js installiert ist:

```bash
# Im sizol-scanner Ordner:
npx serve
```

Oder:

```bash
npx http-server
```

### **Option 4: VS Code Extension**

1. Visual Studio Code installieren
2. Extension "Live Server" installieren
3. Rechtsklick auf `index.html` → "Open with Live Server"

### **Option 5: Browser (Chrome/Firefox)**

**NUR für HTML-Ansicht (Scanner funktioniert nicht):**

1. `index.html` direkt im Browser öffnen
2. Scanner wird nicht funktionieren (benötigt Server)
3. Manuelle Eingabe funktioniert

---

## ⚠️ WICHTIG:

**Der Barcode-Scanner funktioniert nur:**
- ✅ Über HTTPS (echte Domain)
- ✅ Über localhost (lokaler Test)
- ❌ NICHT bei direktem Datei-Öffnen (file:///)

**Für vollständigen Test:**
→ Nutzen Sie Python/PHP/Node Server wie oben
→ Oder laden Sie direkt auf Netlify hoch

---

## 🧪 Test-Checkliste:

Nach dem Start testen Sie:

- [ ] App lädt ohne Fehler
- [ ] Splash-Screen erscheint (2 Sekunden)
- [ ] "Scannen starten" Button funktioniert
- [ ] Kamera-Berechtigung wird angefragt
- [ ] Manuelle Eingabe öffnet Modal
- [ ] Test-Barcode `4311596441235` finden
- [ ] Produktdetails werden angezeigt
- [ ] Zurück-Button funktioniert
- [ ] Info-Button zeigt Modal
- [ ] Responsive auf Handy-Größe

---

## 📱 Auf Android-Handy im lokalen Netzwerk testen:

1. **Server starten** (z.B. Python)
2. **IP-Adresse finden**:
   ```bash
   # Windows:
   ipconfig
   
   # Mac/Linux:
   ifconfig
   ```
3. **IP-Adresse notieren** (z.B. `192.168.1.100`)
4. **Auf Android öffnen**: `http://192.168.1.100:8000`
5. **Testen!**

**Wichtig**: Handy und Computer müssen im **gleichen WLAN** sein!

---

## 🐛 Probleme beheben:

### Scanner startet nicht
→ Browser-Console öffnen (F12) und Fehler prüfen
→ HTTPS oder localhost verwenden

### Produkt nicht gefunden
→ Prüfen Sie Barcode in `js/database.js`

### Design sieht falsch aus
→ Browser-Cache leeren (Strg+F5)

### Kamera geht nicht
→ Browsereinstellungen → Kamera-Berechtigung prüfen

---

**Nach erfolgreichem lokalem Test:**
→ Weiter zu Netlify-Upload (siehe SCHNELLSTART.txt)