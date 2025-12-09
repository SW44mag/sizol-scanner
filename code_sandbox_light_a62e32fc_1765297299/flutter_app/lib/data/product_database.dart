import '../models/product.dart';

class ProductDatabase {
  static List<Product> getAllProducts() {
    return [
      // Bio-Produkt - Sicher
      Product(
        id: '1',
        name: 'Alnatura Bio Apfelmus',
        barcode: '4311596441235',
        brand: 'Alnatura',
        category: 'Obstprodukte',
        riskLevel: 'safe',
        ingredients: [
          Ingredient(
            id: 'BIO_APPLES',
            name: 'Bio-Äpfel',
            type: 'ingredient',
            riskLevel: 'safe',
            description: 'Biologisch angebaute Äpfel',
            healthEffects: ['Natürlich und unbedenklich', 'Reich an Ballaststoffen'],
            organDamage: 'Keine',
            sources: 'Bio-Zertifizierung',
          ),
        ],
        recommendation: 'Unbedenkliches Bio-Produkt',
      ),

      // Coca Cola Zero - Hoch
      Product(
        id: '2',
        name: 'Coca Cola Zero',
        barcode: '4001686309902',
        brand: 'Coca Cola',
        category: 'Getränke',
        riskLevel: 'high',
        ingredients: [
          Ingredient(
            id: 'E951',
            name: 'E951 - Aspartam',
            type: 'e_number',
            riskLevel: 'high',
            description: 'Künstlicher Süßstoff',
            healthEffects: [
              'Neurotoxisch - Überreizung von Nervenzellen',
              'Kopfschmerzen und Migräne',
              'Verdacht auf Krebsrisiko (IARC Einstufung 2023)',
            ],
            organDamage: 'Gehirn, Nervensystem',
            sources: 'WHO IARC (2023), EFSA',
          ),
        ],
        recommendation: 'Weitere Informationen zu den Inhaltsstoffen empfohlen',
      ),

      // Fanta Orange - Hoch
      Product(
        id: '3',
        name: 'Fanta Orange',
        barcode: '5449000131805',
        brand: 'Coca Cola',
        category: 'Limonaden',
        riskLevel: 'high',
        ingredients: [
          Ingredient(
            id: 'E110',
            name: 'E110 - Gelborange S (Sunset Yellow)',
            type: 'e_number',
            riskLevel: 'high',
            description: 'Azofarbstoff',
            healthEffects: [
              'ADHS-Symptome bei Kindern (Southampton-Studie)',
              'Hyperaktivität',
              'Allergische Reaktionen möglich',
            ],
            organDamage: 'Nervensystem (Verhalten), Immunsystem',
            sources: 'Southampton Study (2007), EFSA',
          ),
        ],
        recommendation: 'Besonders für Kinder nicht empfohlen',
      ),

      // Pringles - Kritisch
      Product(
        id: '4',
        name: 'Pringles Original',
        barcode: '5053990101665',
        brand: 'Pringles',
        category: 'Snacks',
        riskLevel: 'critical',
        ingredients: [
          Ingredient(
            id: 'ACRYLAMIDE',
            name: 'Acrylamid',
            type: 'contaminant',
            riskLevel: 'critical',
            description: 'Entsteht beim Frittieren von Kartoffelprodukten',
            healthEffects: [
              'Von WHO als wahrscheinlich krebserregend eingestuft (Gruppe 2A)',
              'DNA-schädigend',
              'Neurotoxisch',
            ],
            organDamage: 'Nervensystem, DNA, potenziell krebserregend',
            sources: 'WHO IARC, EFSA (2015), BfR',
          ),
        ],
        recommendation: 'Acrylamid-Gehalt in frittierten Kartoffelprodukten beachten',
      ),

      // Nutella - Mittel
      Product(
        id: '5',
        name: 'Nutella Nuss-Nugat-Creme',
        barcode: '8000500037560',
        brand: 'Ferrero',
        category: 'Brotaufstriche',
        riskLevel: 'medium',
        ingredients: [
          Ingredient(
            id: 'PALM_OIL',
            name: 'Palmöl',
            type: 'ingredient',
            riskLevel: 'medium',
            description: 'Pflanzliches Öl',
            healthEffects: [
              'Hoher Gehalt an gesättigten Fettsäuren',
              'In wissenschaftlichen Studien zu Herz-Kreislauf diskutiert',
            ],
            organDamage: 'Herz-Kreislauf-System',
            sources: 'EFSA (2016)',
          ),
        ],
        recommendation: 'Hoher Zucker- und Fettgehalt - maßvoller Verzehr empfohlen',
      ),

      // Red Bull - Hoch
      Product(
        id: '6',
        name: 'Red Bull Energy Drink',
        barcode: '9002490100070',
        brand: 'Red Bull',
        category: 'Energy Drinks',
        riskLevel: 'high',
        ingredients: [
          Ingredient(
            id: 'CAFFEINE',
            name: 'Koffein (80mg/250ml)',
            type: 'ingredient',
            riskLevel: 'medium',
            description: 'Stimulans',
            healthEffects: [
              'Erhöhte Herzfrequenz',
              'Schlafstörungen bei übermäßigem Konsum',
              'Nicht für Kinder und Schwangere empfohlen',
            ],
            organDamage: 'Herz-Kreislauf-System, Nervensystem',
            sources: 'BfR, EFSA',
          ),
        ],
        recommendation: 'Maßvoller Konsum empfohlen - nicht für Kinder unter 16 Jahren',
      ),

      // Haribo - Mittel
      Product(
        id: '7',
        name: 'Haribo Goldbären',
        barcode: '4001686331040',
        brand: 'Haribo',
        category: 'Süßwaren',
        riskLevel: 'medium',
        ingredients: [
          Ingredient(
            id: 'E120',
            name: 'E120 - Echtes Karmin (Cochenille)',
            type: 'insect',
            riskLevel: 'medium',
            description: 'Roter Farbstoff aus Schildläusen',
            healthEffects: [
              'Insektenbasierter Farbstoff aus weiblichen Cochenille-Läusen',
              'Allergische Reaktionen möglich',
            ],
            organDamage: 'Atemwege (bei Allergikern)',
            sources: 'EFSA, Allergologie-Studien',
          ),
        ],
        recommendation: 'Prüfen Sie die Zutatenliste auf aktuelle Inhaltsstoffe',
      ),

      // Milka - Niedrig
      Product(
        id: '8',
        name: 'Milka Alpenmilch Schokolade',
        barcode: '7622300489922',
        brand: 'Milka',
        category: 'Schokolade',
        riskLevel: 'low',
        ingredients: [
          Ingredient(
            id: 'E476',
            name: 'E476 - Polyglycerinpolyricinoleat',
            type: 'e_number',
            riskLevel: 'low',
            description: 'Emulgator',
            healthEffects: ['In üblichen Mengen als unbedenklich eingestuft'],
            organDamage: 'Keine bekannten Schäden',
            sources: 'EFSA',
          ),
        ],
        recommendation: 'Maßvoller Genuss empfohlen',
      ),

      // Müller Milch - Mittel
      Product(
        id: '9',
        name: 'Müller Milch Vanille',
        barcode: '4025500021467',
        brand: 'Müller',
        category: 'Milchprodukte',
        riskLevel: 'medium',
        ingredients: [
          Ingredient(
            id: 'E407',
            name: 'E407 - Carrageen',
            type: 'e_number',
            riskLevel: 'medium',
            description: 'Verdickungsmittel aus Rotalgen',
            healthEffects: [
              'In wissenschaftlichen Studien zu Darmentzündungen diskutiert',
              'Kann Verdauungsbeschwerden auslösen',
            ],
            organDamage: 'Verdauungssystem',
            sources: 'WHO JECFA, Gastroenterologie-Studien',
          ),
        ],
        recommendation: 'Weitere Informationen zu modernen Produktionsmethoden empfohlen',
      ),

      // Kellogg's - Mittel
      Product(
        id: '10',
        name: "Kellogg's Corn Flakes Original",
        barcode: '5053827171892',
        brand: "Kellogg's",
        category: 'Frühstückscerealien',
        riskLevel: 'medium',
        ingredients: [
          Ingredient(
            id: 'GMO_CORN',
            name: 'Mais (möglicherweise GMO)',
            type: 'gmo',
            riskLevel: 'medium',
            description: 'Genmanipulierter Bt-Mais',
            healthEffects: [
              'Über 85% des weltweiten Mais ist GMO',
              'Glyphosat-Resistenz führt zu erhöhten Herbizid-Rückständen',
            ],
            organDamage: 'Darm, Immunsystem',
            sources: 'Journal of Reproductive Toxicology, ISAAA',
          ),
        ],
        recommendation: 'Prüfen Sie GMO-Status bei Mais-Produkten',
      ),
    ];
  }
}