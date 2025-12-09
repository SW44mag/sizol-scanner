// SIZOL Scanner - Produkt-Datenbank
// Umfangreiche Demo-Datenbank mit realen Produkten und wissenschaftlich fundierten Informationen

const PRODUCTS_DATABASE = {
    // Coca Cola Zero
    "4001686309902": {
        name: "Coca Cola Zero",
        barcode: "4001686309902",
        brand: "Coca Cola",
        category: "Getränke",
        riskLevel: "high",
        ingredients: [
            {
                id: "E951",
                name: "E951 - Aspartam",
                type: "e_number",
                riskLevel: "high",
                description: "Künstlicher Süßstoff",
                healthEffects: [
                    "Neurotoxisch - Überreizung von Nervenzellen",
                    "Kopfschmerzen und Migräne",
                    "Verdacht auf Krebsrisiko (IARC Einstufung 2023)",
                    "Mögliche Auswirkungen auf Darmflora"
                ],
                organDamage: "Gehirn, Nervensystem",
                sources: "WHO IARC (2023), EFSA"
            },
            {
                id: "E950",
                name: "E950 - Acesulfam-K",
                type: "e_number",
                riskLevel: "medium",
                description: "Künstlicher Süßstoff",
                healthEffects: [
                    "In wissenschaftlichen Studien diskutiert",
                    "Mögliche Auswirkungen auf Insulinreaktion",
                    "Langzeitstudien erforderlich"
                ],
                organDamage: "Stoffwechsel",
                sources: "EFSA, BfR"
            }
        ],
        recommendation: "Weitere Informationen zu den Inhaltsstoffen empfohlen"
    },

    // Nutella
    "8000500037560": {
        name: "Nutella Nuss-Nugat-Creme",
        barcode: "8000500037560",
        brand: "Ferrero",
        category: "Brotaufstriche",
        riskLevel: "medium",
        ingredients: [
            {
                id: "PALM_OIL",
                name: "Palmöl",
                type: "ingredient",
                riskLevel: "medium",
                description: "Pflanzliches Öl",
                healthEffects: [
                    "Hoher Gehalt an gesättigten Fettsäuren",
                    "In wissenschaftlichen Studien zu Herz-Kreislauf diskutiert",
                    "Raffinierungsprozess erzeugt potenziell problematische Stoffe"
                ],
                organDamage: "Herz-Kreislauf-System",
                sources: "EFSA (2016)"
            },
            {
                id: "E322",
                name: "E322 - Lecithine",
                type: "e_number",
                riskLevel: "low",
                description: "Emulgator aus Soja oder Ei",
                healthEffects: [
                    "Allgemein als unbedenklich eingestuft",
                    "Natürlich vorkommend"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA, BfR"
            },
            {
                id: "E476",
                name: "E476 - Polyglycerinpolyricinoleat",
                type: "e_number",
                riskLevel: "low",
                description: "Emulgator",
                healthEffects: [
                    "In üblichen Mengen als unbedenklich eingestuft"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA"
            }
        ],
        recommendation: "Hoher Zucker- und Fettgehalt - maßvoller Verzehr empfohlen"
    },

    // Red Bull
    "9002490100070": {
        name: "Red Bull Energy Drink",
        barcode: "9002490100070",
        brand: "Red Bull",
        category: "Energy Drinks",
        riskLevel: "high",
        ingredients: [
            {
                id: "CAFFEINE",
                name: "Koffein (80mg/250ml)",
                type: "ingredient",
                riskLevel: "medium",
                description: "Stimulans",
                healthEffects: [
                    "Erhöhte Herzfrequenz",
                    "Schlafstörungen bei übermäßigem Konsum",
                    "Abhängigkeitspotenzial",
                    "Nicht für Kinder und Schwangere empfohlen"
                ],
                organDamage: "Herz-Kreislauf-System, Nervensystem",
                sources: "BfR, EFSA"
            },
            {
                id: "TAURINE",
                name: "Taurin (1000mg/250ml)",
                type: "ingredient",
                riskLevel: "medium",
                description: "Aminosäure",
                healthEffects: [
                    "In hohen Dosen in wissenschaftlichen Studien diskutiert",
                    "Wechselwirkung mit Koffein"
                ],
                organDamage: "Herz-Kreislauf-System",
                sources: "EFSA"
            },
            {
                id: "SUGAR_HIGH",
                name: "Hoher Zuckergehalt (27g/250ml)",
                type: "ingredient",
                riskLevel: "medium",
                description: "Zucker",
                healthEffects: [
                    "Kariesrisiko",
                    "Blutzuckerspitzen",
                    "Langfristig: Gewichtszunahme, Diabetes-Risiko"
                ],
                organDamage: "Stoffwechsel, Zähne",
                sources: "WHO"
            }
        ],
        recommendation: "Maßvoller Konsum empfohlen - nicht für Kinder unter 16 Jahren"
    },

    // Haribo Goldbären
    "4001686331040": {
        name: "Haribo Goldbären",
        barcode: "4001686331040",
        brand: "Haribo",
        category: "Süßwaren",
        riskLevel: "medium",
        ingredients: [
            {
                id: "E120",
                name: "E120 - Echtes Karmin (Cochenille)",
                type: "insect",
                riskLevel: "medium",
                description: "Roter Farbstoff aus Schildläusen",
                healthEffects: [
                    "Insektenbasierter Farbstoff aus weiblichen Cochenille-Läusen",
                    "Allergische Reaktionen möglich",
                    "Asthmatische Reaktionen in wissenschaftlichen Studien dokumentiert"
                ],
                organDamage: "Atemwege (bei Allergikern)",
                sources: "EFSA, Allergologie-Studien"
            },
            {
                id: "E171",
                name: "E171 - Titandioxid",
                type: "e_number",
                riskLevel: "high",
                description: "Weißer Farbstoff (in EU ab 2022 verboten)",
                healthEffects: [
                    "Seit August 2022 in EU-Lebensmitteln VERBOTEN",
                    "Verdacht auf DNA-Schädigung",
                    "Nanopartikel können Darmbarriere passieren",
                    "Potenziell krebserregend (IARC: Gruppe 2B)"
                ],
                organDamage: "Darm, Immunsystem",
                sources: "EFSA (2021), WHO IARC"
            }
        ],
        recommendation: "Prüfen Sie die Zutatenliste auf aktuelle Inhaltsstoffe"
    },

    // Pringles Original
    "5053990101665": {
        name: "Pringles Original",
        barcode: "5053990101665",
        brand: "Pringles",
        category: "Snacks",
        riskLevel: "high",
        ingredients: [
            {
                id: "ACRYLAMIDE",
                name: "Acrylamid",
                type: "contaminant",
                riskLevel: "critical",
                description: "Entsteht beim Frittieren von Kartoffelprodukten",
                healthEffects: [
                    "Von WHO als wahrscheinlich krebserregend eingestuft (Gruppe 2A)",
                    "DNA-schädigend",
                    "Neurotoxisch",
                    "Besonders hoch in Kartoffelchips und Pommes"
                ],
                organDamage: "Nervensystem, DNA, potenziell krebserregend",
                sources: "WHO IARC, EFSA (2015), BfR"
            },
            {
                id: "E471",
                name: "E471 - Mono- und Diglyceride von Speisefettsäuren",
                type: "e_number",
                riskLevel: "low",
                description: "Emulgator",
                healthEffects: [
                    "Als unbedenklich eingestuft in üblichen Mengen"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA"
            }
        ],
        recommendation: "Acrylamid-Gehalt in frittierten Kartoffelprodukten beachten"
    },

    // Milka Schokolade
    "7622300489922": {
        name: "Milka Alpenmilch Schokolade",
        barcode: "7622300489922",
        brand: "Milka",
        category: "Schokolade",
        riskLevel: "low",
        ingredients: [
            {
                id: "E476",
                name: "E476 - Polyglycerinpolyricinoleat",
                type: "e_number",
                riskLevel: "low",
                description: "Emulgator",
                healthEffects: [
                    "In üblichen Mengen als unbedenklich eingestuft"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA"
            },
            {
                id: "SUGAR_MODERATE",
                name: "Zucker (55g/100g)",
                type: "ingredient",
                riskLevel: "low",
                description: "Hoher Zuckergehalt typisch für Schokolade",
                healthEffects: [
                    "Maßvoller Konsum empfohlen",
                    "Kariesrisiko"
                ],
                organDamage: "Zähne, Stoffwechsel bei übermäßigem Konsum",
                sources: "WHO"
            }
        ],
        recommendation: "Maßvoller Genuss empfohlen"
    },

    // Fanta Orange
    "5449000131805": {
        name: "Fanta Orange",
        barcode: "5449000131805",
        brand: "Coca Cola",
        category: "Limonaden",
        riskLevel: "high",
        ingredients: [
            {
                id: "E110",
                name: "E110 - Gelborange S (Sunset Yellow)",
                type: "e_number",
                riskLevel: "high",
                description: "Azofarbstoff",
                healthEffects: [
                    "ADHS-Symptome bei Kindern (Southampton-Studie)",
                    "Hyperaktivität",
                    "Allergische Reaktionen möglich",
                    "Warnhinweis auf Verpackung gesetzlich vorgeschrieben"
                ],
                organDamage: "Nervensystem (Verhalten), Immunsystem",
                sources: "Southampton Study (2007), EFSA"
            },
            {
                id: "E211",
                name: "E211 - Natriumbenzoat",
                type: "e_number",
                riskLevel: "medium",
                description: "Konservierungsstoff",
                healthEffects: [
                    "In Studien mit DNA-Schädigung in Verbindung gebracht",
                    "ADHS-Verstärkung (in Kombination mit Azofarbstoffen)",
                    "Allergische Reaktionen möglich"
                ],
                organDamage: "DNA, Zellgesundheit",
                sources: "University of Sheffield, EFSA"
            },
            {
                id: "SUGAR_VERY_HIGH",
                name: "Sehr hoher Zuckergehalt (45g/500ml)",
                type: "ingredient",
                riskLevel: "high",
                description: "Zucker",
                healthEffects: [
                    "Weit über WHO-Empfehlung (25g/Tag)",
                    "Kariesrisiko",
                    "Diabetes-Risiko bei regelmäßigem Konsum"
                ],
                organDamage: "Stoffwechsel, Zähne",
                sources: "WHO"
            }
        ],
        recommendation: "Besonders für Kinder nicht empfohlen - hoher Zucker- und Farbstoffgehalt"
    },

    // Knorr Fix Bolognese
    "8712100524608": {
        name: "Knorr Fix Bolognese",
        barcode: "8712100524608",
        brand: "Knorr",
        category: "Würzmischungen",
        riskLevel: "medium",
        ingredients: [
            {
                id: "E621",
                name: "E621 - Mononatriumglutamat (MSG)",
                type: "e_number",
                riskLevel: "medium",
                description: "Geschmacksverstärker",
                healthEffects: [
                    "\"China-Restaurant-Syndrom\" - Kopfschmerzen, Übelkeit",
                    "In wissenschaftlichen Studien zu Appetitanregung diskutiert",
                    "Sensible Personen können reagieren"
                ],
                organDamage: "Nervensystem (bei sensiblen Personen)",
                sources: "EFSA, Neurologische Studien"
            },
            {
                id: "E627",
                name: "E627 - Dinatriumguanylat",
                type: "e_number",
                riskLevel: "low",
                description: "Geschmacksverstärker (oft kombiniert mit MSG)",
                healthEffects: [
                    "Verstärkt Wirkung von Glutamat",
                    "Als unbedenklich eingestuft"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA"
            }
        ],
        recommendation: "Geschmacksverstärker können Appetit anregen"
    },

    // Alpro Soja-Drink
    "5411188121114": {
        name: "Alpro Soja Drink Original",
        barcode: "5411188121114",
        brand: "Alpro",
        category: "Pflanzenmilch",
        riskLevel: "medium",
        ingredients: [
            {
                id: "GMO_SOY",
                name: "Soja (möglicherweise GMO)",
                type: "gmo",
                riskLevel: "medium",
                description: "Genmanipulierte Sojabohnen",
                healthEffects: [
                    "Über 90% der weltweiten Soja ist gentechnisch verändert",
                    "Glyphosat-Rückstände in wissenschaftlichen Studien diskutiert",
                    "Hormonelle Wirkung von Soja-Isoflavonen",
                    "Auswirkungen auf Darmflora in Forschung"
                ],
                organDamage: "Hormonsystem, Darm, potenziell Reproduktion",
                sources: "IARC (Glyphosat), WHO, Ernährungsstudien"
            },
            {
                id: "E440",
                name: "E440 - Pektine",
                type: "e_number",
                riskLevel: "safe",
                description: "Natürliches Geliermittel",
                healthEffects: [
                    "Natürlich, unbedenklich",
                    "Ballaststoff-Eigenschaften"
                ],
                organDamage: "Keine",
                sources: "EFSA"
            }
        ],
        recommendation: "Prüfen Sie, ob GMO-frei zertifiziert"
    },

    // Müller Milch Vanille
    "4025500021467": {
        name: "Müller Milch Vanille",
        barcode: "4025500021467",
        brand: "Müller",
        category: "Milchprodukte",
        riskLevel: "medium",
        ingredients: [
            {
                id: "MRNA_MILK",
                name: "Milch (möglicherweise von mRNA-geimpften Kühen)",
                type: "mrna",
                riskLevel: "medium",
                description: "Tierprodukt - mRNA-Impfungen in der Nutztierhaltung",
                healthEffects: [
                    "mRNA-Impfstoffe gegen Maul-und-Klauenseuche werden getestet (FLI 2024)",
                    "Wissenschaftliche Diskussion über mRNA-Reste in tierischen Produkten",
                    "Langzeitstudien zu mRNA in Nahrungskette ausstehend"
                ],
                organDamage: "Forschung läuft - keine abschließenden Erkenntnisse",
                sources: "Friedrich-Loeffler-Institut (2024), Agrarforschung"
            },
            {
                id: "E407",
                name: "E407 - Carrageen",
                type: "e_number",
                riskLevel: "medium",
                description: "Verdickungsmittel aus Rotalgen",
                healthEffects: [
                    "In wissenschaftlichen Studien zu Darmentzündungen diskutiert",
                    "Kann Verdauungsbeschwerden auslösen",
                    "\"Leaky Gut\" in Tierversuchen"
                ],
                organDamage: "Verdauungssystem",
                sources: "WHO JECFA, Gastroenterologie-Studien"
            }
        ],
        recommendation: "Weitere Informationen zu modernen Produktionsmethoden empfohlen"
    },

    // Kellogg's Cornflakes
    "5053827171892": {
        name: "Kellogg's Corn Flakes Original",
        barcode: "5053827171892",
        brand: "Kellogg's",
        category: "Frühstückscerealien",
        riskLevel: "medium",
        ingredients: [
            {
                id: "GMO_CORN",
                name: "Mais (möglicherweise GMO)",
                type: "gmo",
                riskLevel: "medium",
                description: "Genmanipulierter Bt-Mais",
                healthEffects: [
                    "Bt-Toxin in Blut von Schwangeren nachgewiesen (Studien)",
                    "Über 85% des weltweiten Mais ist GMO",
                    "Glyphosat-Resistenz führt zu erhöhten Herbizid-Rückständen",
                    "Auswirkungen auf Darmwand in wissenschaftlichen Studien diskutiert"
                ],
                organDamage: "Darm, Immunsystem, potenziell Reproduktion",
                sources: "Journal of Reproductive Toxicology, ISAAA"
            },
            {
                id: "E306",
                name: "E306 - Tocopherol-reiche Extrakte (Vitamin E)",
                type: "e_number",
                riskLevel: "safe",
                description: "Natürliches Antioxidans",
                healthEffects: [
                    "Natürlich, gesundheitsfördernd"
                ],
                organDamage: "Keine",
                sources: "EFSA"
            }
        ],
        recommendation: "Prüfen Sie GMO-Status bei Mais-Produkten"
    },

    // Produkt ohne bedenkliche Inhaltsstoffe
    "4311596441235": {
        name: "Alnatura Bio Apfelmus",
        barcode: "4311596441235",
        brand: "Alnatura",
        category: "Obstprodukte",
        riskLevel: "safe",
        ingredients: [
            {
                id: "ORGANIC_APPLES",
                name: "Bio-Äpfel",
                type: "ingredient",
                riskLevel: "safe",
                description: "Biologisch angebaute Äpfel",
                healthEffects: [
                    "Natürlich und unbedenklich",
                    "Reich an Ballaststoffen und Vitaminen"
                ],
                organDamage: "Keine",
                sources: "Bio-Zertifizierung"
            },
            {
                id: "VITAMIN_C",
                name: "Vitamin C (Antioxidans)",
                type: "ingredient",
                riskLevel: "safe",
                description: "Natürliches Vitamin C als Antioxidans",
                healthEffects: [
                    "Gesundheitsfördernd",
                    "Stärkt Immunsystem"
                ],
                organDamage: "Keine",
                sources: "EFSA, WHO"
            }
        ],
        recommendation: "Unbedenkliches Bio-Produkt"
    },

    // Weitere Demo-Produkte für schnelles Testen
    "4003994155486": {
        name: "Tchibo Kaffee Mild",
        barcode: "4003994155486",
        brand: "Tchibo",
        category: "Kaffee",
        riskLevel: "safe",
        ingredients: [
            {
                id: "COFFEE",
                name: "Gerösteter Kaffee",
                type: "ingredient",
                riskLevel: "safe",
                description: "100% Arabica Kaffeebohnen",
                healthEffects: [
                    "In moderaten Mengen gesundheitsfördernd",
                    "Antioxidantien"
                ],
                organDamage: "Keine bei normalem Konsum",
                sources: "EFSA"
            }
        ],
        recommendation: "Unbedenklich bei moderatem Konsum"
    },

    "4260107221173": {
        name: "Bahlsen Leibniz Butterkeks",
        barcode: "4260107221173",
        brand: "Bahlsen",
        category: "Kekse",
        riskLevel: "low",
        ingredients: [
            {
                id: "E500",
                name: "E500 - Natriumcarbonate",
                type: "e_number",
                riskLevel: "safe",
                description: "Backtriebmittel (Natron)",
                healthEffects: [
                    "Unbedenklich",
                    "Natürlich vorkommend"
                ],
                organDamage: "Keine",
                sources: "EFSA"
            }
        ],
        recommendation: "Klassisches Produkt ohne bedenkliche Zusatzstoffe"
    },

    // Maggi Würze
    "7613034626844": {
        name: "Maggi Würze",
        barcode: "7613034626844",
        brand: "Maggi",
        category: "Würzsaucen",
        riskLevel: "medium",
        ingredients: [
            {
                id: "E621",
                name: "E621 - Mononatriumglutamat",
                type: "e_number",
                riskLevel: "medium",
                description: "Geschmacksverstärker",
                healthEffects: [
                    "\"China-Restaurant-Syndrom\"",
                    "Kopfschmerzen bei sensiblen Personen",
                    "In wissenschaftlichen Studien zu Appetitanregung diskutiert"
                ],
                organDamage: "Nervensystem (bei sensiblen Personen)",
                sources: "EFSA, Neurologische Studien"
            }
        ],
        recommendation: "Maßvoller Einsatz empfohlen"
    },

    // Bio-Produkt als positives Beispiel
    "4260107224235": {
        name: "dmBio Haferflocken Vollkorn",
        barcode: "4260107224235",
        brand: "dmBio",
        category: "Getreideprodukte",
        riskLevel: "safe",
        ingredients: [
            {
                id: "ORGANIC_OATS",
                name: "Bio-Haferflocken aus Vollkorn",
                type: "ingredient",
                riskLevel: "safe",
                description: "100% biologischer Hafer",
                healthEffects: [
                    "Reich an Ballaststoffen",
                    "Unterstützt Verdauung",
                    "Keine Pestizid-Rückstände"
                ],
                organDamage: "Keine",
                sources: "Bio-Zertifizierung, WHO"
            }
        ],
        recommendation: "Ausgezeichnetes Bio-Produkt ohne Bedenken"
    },

    // Nestlé Schoko-Bons mit Insekten-Warnung
    "7613033089589": {
        name: "Nestlé Schoko-Bons",
        barcode: "7613033089589",
        brand: "Nestlé",
        category: "Süßwaren",
        riskLevel: "medium",
        ingredients: [
            {
                id: "E904",
                name: "E904 - Schellack",
                type: "insect",
                riskLevel: "medium",
                description: "Überzugsmittel aus Lackschildläusen",
                healthEffects: [
                    "Harz-Sekret der weiblichen Lackschildlaus",
                    "Allergische Reaktionen möglich",
                    "Insektenbasierter Inhaltsstoff"
                ],
                organDamage: "Allergische Reaktionen möglich",
                sources: "EFSA"
            },
            {
                id: "E476",
                name: "E476 - Polyglycerinpolyricinoleat",
                type: "e_number",
                riskLevel: "low",
                description: "Emulgator",
                healthEffects: [
                    "Als unbedenklich eingestuft"
                ],
                organDamage: "Keine bekannten Schäden",
                sources: "EFSA"
            }
        ],
        recommendation: "Enthält insektenbasierte Inhaltsstoffe"
    },

    // Eigenmarken-Produkt mit mehreren E-Nummern
    "4305615649511": {
        name: "REWE Beste Wahl Erdbeer-Joghurt",
        barcode: "4305615649511",
        brand: "REWE",
        category: "Joghurt",
        riskLevel: "medium",
        ingredients: [
            {
                id: "E120",
                name: "E120 - Echtes Karmin (Cochenille)",
                type: "insect",
                riskLevel: "medium",
                description: "Roter Farbstoff aus Schildläusen",
                healthEffects: [
                    "Gewonnen aus getrockneten weiblichen Cochenille-Läusen",
                    "Allergische Reaktionen dokumentiert",
                    "Asthmatische Reaktionen möglich"
                ],
                organDamage: "Atemwege bei Allergikern",
                sources: "EFSA, Allergologie"
            },
            {
                id: "E407",
                name: "E407 - Carrageen",
                type: "e_number",
                riskLevel: "medium",
                description: "Verdickungsmittel",
                healthEffects: [
                    "In wissenschaftlichen Studien zu Darmentzündungen diskutiert",
                    "Kann Verdauungsbeschwerden auslösen"
                ],
                organDamage: "Verdauungssystem",
                sources: "WHO JECFA"
            },
            {
                id: "E440",
                name: "E440 - Pektine",
                type: "e_number",
                riskLevel: "safe",
                description: "Geliermittel",
                healthEffects: [
                    "Natürlich, unbedenklich"
                ],
                organDamage: "Keine",
                sources: "EFSA"
            }
        ],
        recommendation: "Mehrere Zusatzstoffe - Zutatenliste beachten"
    },

    // Energy-Drink mit Taurin
    "4260231140203": {
        name: "effect Energy Drink",
        barcode: "4260231140203",
        brand: "effect",
        category: "Energy Drinks",
        riskLevel: "high",
        ingredients: [
            {
                id: "CAFFEINE_HIGH",
                name: "Koffein (32mg/100ml)",
                type: "ingredient",
                riskLevel: "medium",
                description: "Hoher Koffeingehalt",
                healthEffects: [
                    "Herzrasen",
                    "Schlafstörungen",
                    "Nicht für Kinder und Jugendliche unter 16"
                ],
                organDamage: "Herz-Kreislauf, Nervensystem",
                sources: "BfR"
            },
            {
                id: "E150d",
                name: "E150d - Zuckerkulör (Ammoniak-Sulfit-Verfahren)",
                type: "e_number",
                riskLevel: "medium",
                description: "Farbstoff",
                healthEffects: [
                    "4-Methylimidazol als Nebenprodukt",
                    "In wissenschaftlichen Studien diskutiert"
                ],
                organDamage: "Leber (in hohen Dosen)",
                sources: "IARC, EFSA"
            }
        ],
        recommendation: "Hoher Koffeingehalt - nicht für Kinder und Schwangere"
    },

    // Wurst mit Nitritpökelsalz
    "4000400127136": {
        name: "Wiesenhof Geflügel-Wiener",
        barcode: "4000400127136",
        brand: "Wiesenhof",
        category: "Wurst",
        riskLevel: "high",
        ingredients: [
            {
                id: "E250",
                name: "E250 - Natriumnitrit (Nitritpökelsalz)",
                type: "e_number",
                riskLevel: "high",
                description: "Konservierungsmittel und Pökelstoff",
                healthEffects: [
                    "Bildet im Körper krebserregende Nitrosamine",
                    "WHO IARC: Verarbeitetes Fleisch als krebserregend eingestuft (Gruppe 1)",
                    "Besonders problematisch beim Erhitzen (Braten)",
                    "Kopfschmerzen bei sensiblen Personen"
                ],
                organDamage: "Verdauungstrakt (Darm-, Magenkrebs), Blutgefäße",
                sources: "WHO IARC (2015), BfR"
            },
            {
                id: "E621",
                name: "E621 - Mononatriumglutamat",
                type: "e_number",
                riskLevel: "medium",
                description: "Geschmacksverstärker",
                healthEffects: [
                    "\"China-Restaurant-Syndrom\"",
                    "Appetitanregung"
                ],
                organDamage: "Nervensystem (bei sensiblen Personen)",
                sources: "EFSA"
            }
        ],
        recommendation: "Nitritpökelsalz und verarbeitetes Fleisch - maßvoller Konsum empfohlen"
    }
};

// Hilfsfunktion: Produkt nach Barcode suchen
function getProductByBarcode(barcode) {
    return PRODUCTS_DATABASE[barcode] || null;
}

// Hilfsfunktion: Alle Produkte abrufen
function getAllProducts() {
    return Object.values(PRODUCTS_DATABASE);
}

// Hilfsfunktion: Risiko-Level zu Text
function getRiskLevelText(level) {
    const texts = {
        safe: "✓ In Ordnung",
        low: "Niedrig",
        medium: "Mittel",
        high: "Hoch",
        critical: "Kritisch"
    };
    return texts[level] || level;
}

// Hilfsfunktion: Risiko-Level zu Farbe
function getRiskLevelColor(level) {
    const colors = {
        safe: "safe",
        low: "low",
        medium: "medium",
        high: "high",
        critical: "critical"
    };
    return colors[level] || "medium";
}