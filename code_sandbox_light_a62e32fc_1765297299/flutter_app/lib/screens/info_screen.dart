import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

class InfoScreen extends StatelessWidget {
  const InfoScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Info & Rechtliches'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _buildInfoCard(
            context,
            icon: Icons.info_outline,
            title: 'Über SIZOL Scanner',
            content:
                'Eine wissenschaftlich fundierte Informations-App für bewusste Ernährung. Erkennt E-Nummern, Insekten, GMO, mRNA und Schadstoffe in Lebensmitteln.',
          ),
          const SizedBox(height: 16),
          _buildInfoCard(
            context,
            icon: Icons.science,
            title: 'Wissenschaftliche Quellen',
            content:
                'Alle Informationen basieren auf:\n• WHO (World Health Organization)\n• EFSA (European Food Safety Authority)\n• BfR (Bundesinstitut für Risikobewertung)\n• Peer-Review-Studien',
          ),
          const SizedBox(height: 16),
          _buildDisclaimerCard(context),
          const SizedBox(height: 16),
          _buildInfoCard(
            context,
            icon: Icons.school,
            title: 'SIZOL',
            content:
                'Schulungs- und Informationszentrum Oberlausitz\n\nFür ganzheitliche Gesundheit und Bewusstseinsentwicklung',
            color: Theme.of(context).colorScheme.primaryContainer,
          ),
          const SizedBox(height: 16),
          _buildVersionCard(context),
        ],
      ),
    );
  }

  Widget _buildInfoCard(
    BuildContext context, {
    required IconData icon,
    required String title,
    required String content,
    Color? color,
  }) {
    return Card(
      elevation: 2,
      color: color,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, color: Theme.of(context).colorScheme.primary),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    title,
                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.bold,
                        ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              content,
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDisclaimerCard(BuildContext context) {
    return Card(
      elevation: 4,
      color: Colors.orange.shade50,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(color: Colors.orange.shade300, width: 2),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(Icons.gavel, color: Colors.orange.shade700),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Rechtlicher Hinweis',
                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.bold,
                          color: Colors.orange.shade700,
                        ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              'Diese App dient ausschließlich der Information.',
              style: TextStyle(
                fontWeight: FontWeight.bold,
                color: Colors.orange.shade900,
                fontSize: 15,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Die bereitgestellten Informationen basieren auf wissenschaftlichen Quellen, ersetzen jedoch keine medizinische oder ernährungswissenschaftliche Beratung.\n\nBei gesundheitlichen Fragen konsultieren Sie bitte einen Arzt oder Ernährungsberater.',
              style: TextStyle(
                color: Colors.orange.shade900,
                fontSize: 14,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildVersionCard(BuildContext context) {
    return Card(
      elevation: 2,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Text(
              'SIZOL Scanner',
              style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 4),
            Text(
              'Version 1.0.0',
              style: TextStyle(color: Colors.grey.shade600),
            ),
            const SizedBox(height: 8),
            Text(
              '© 2024 SIZOL',
              style: TextStyle(
                color: Colors.grey.shade600,
                fontSize: 12,
              ),
            ),
          ],
        ),
      ),
    );
  }
}