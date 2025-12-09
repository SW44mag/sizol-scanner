import 'package:flutter/material.dart';
import '../models/product.dart';
import '../data/product_database.dart';

class ProductProvider with ChangeNotifier {
  final List<Product> _products = ProductDatabase.getAllProducts();

  List<Product> get products => _products;

  Product? getProductByBarcode(String barcode) {
    try {
      return _products.firstWhere((p) => p.barcode == barcode);
    } catch (e) {
      return null;
    }
  }

  List<Product> searchProducts(String query) {
    if (query.isEmpty) return _products;
    
    final lowerQuery = query.toLowerCase();
    return _products.where((product) {
      return product.name.toLowerCase().contains(lowerQuery) ||
          product.barcode.contains(lowerQuery) ||
          product.brand.toLowerCase().contains(lowerQuery);
    }).toList();
  }
}