class Product {
  final String id;
  final String name;
  final String barcode;
  final String brand;
  final String category;
  final String riskLevel;
  final List<Ingredient> ingredients;
  final String recommendation;

  Product({
    required this.id,
    required this.name,
    required this.barcode,
    required this.brand,
    required this.category,
    required this.riskLevel,
    required this.ingredients,
    required this.recommendation,
  });
}

class Ingredient {
  final String id;
  final String name;
  final String type;
  final String riskLevel;
  final String description;
  final List<String> healthEffects;
  final String organDamage;
  final String sources;

  Ingredient({
    required this.id,
    required this.name,
    required this.type,
    required this.riskLevel,
    required this.description,
    required this.healthEffects,
    required this.organDamage,
    required this.sources,
  });
}