import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';
import '../data/menu_repository.dart';
import '../../../core/api/api_exception.dart';

class MenuScreen extends StatefulWidget {
  const MenuScreen({super.key});

  @override
  State<MenuScreen> createState() => _MenuScreenState();
}

class _MenuScreenState extends State<MenuScreen> {
  final _repository = MenuRepository();
  String activeSection = 'tasting';

  final List<_MenuSectionSpec> _sections = const [
    _MenuSectionSpec(
      id: 'tasting',
      label: 'Tasting',
      categories: ['Tasting'],
    ),
    _MenuSectionSpec(
      id: 'carte',
      label: 'À la Carte',
      categories: ['Starters', 'Mains', 'Sides'],
    ),
    _MenuSectionSpec(
      id: 'dessert',
      label: 'Dessert',
      categories: ['Desserts'],
    ),
    _MenuSectionSpec(
      id: 'wines',
      label: 'Wines',
      categories: ['Wines'],
    ),
  ];

  bool _isLoading = true;
  String? _errorMessage;
  List<Map<String, dynamic>> _menuItems = [];

  @override
  void initState() {
    super.initState();
    _loadMenu();
  }

  Future<void> _loadMenu() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final items = await _repository.fetchMenu();
      if (!mounted) return;
      setState(() {
        _menuItems = items;
        _isLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _errorMessage = e is ApiException ? e.message : 'Failed to load menu';
        _isLoading = false;
      });
    }
  }

  Map<String, List<Map<String, dynamic>>> _getGroupedItems() {
    final grouped = <String, List<Map<String, dynamic>>>{};
    for (final item in _menuItems) {
      final category = item['category'] as String?;
      if (category == null || category.trim().isEmpty) {
        continue;
      }

      final normalizedCategory = category.trim();
      if (!grouped.containsKey(normalizedCategory)) {
        grouped[normalizedCategory] = [];
      }
      grouped[normalizedCategory]!.add(item);
    }
    return grouped;
  }

  List<Map<String, dynamic>> _getItemsForCategories(List<String> categories) {
    final grouped = _getGroupedItems();
    final items = <Map<String, dynamic>>[];

    for (final category in categories) {
      items.addAll(grouped[category] ?? const []);
    }

    return items;
  }

  List<Map<String, dynamic>> _itemsForSection(String sectionId) {
    final section = _sections.firstWhere((entry) => entry.id == sectionId);
    return _getItemsForCategories(section.categories);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        if (_isLoading)
          _buildLoadingState()
        else if (_errorMessage != null)
          _buildErrorState()
        else ...[
          _buildSectionTabs(),
          const SizedBox(height: AppSpacing.gap5),
          _buildTabContent(),
        ],
        const SizedBox(height: AppSpacing.p5 * 5),
      ],
    );
  }

  Widget _buildLoadingState() {
    return Center(
      child: Column(
        children: [
          const SizedBox(height: 100),
          const CircularProgressIndicator(
            valueColor: AlwaysStoppedAnimation<Color>(AppColors.gold),
          ),
          const SizedBox(height: AppSpacing.gap3),
          Text(
            'Loading menu...',
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.dim,
              fontSize: AppFonts.textSm,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildErrorState() {
    return Center(
      child: Column(
        children: [
          const SizedBox(height: 100),
          Icon(
            Icons.error_outline,
            size: 48,
            color: AppColors.errorRed,
          ),
          const SizedBox(height: AppSpacing.gap3),
          Text(
            _errorMessage ?? 'Failed to load menu',
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.errorRed,
              fontSize: AppFonts.textSm,
            ),
          ),
          const SizedBox(height: AppSpacing.gap4),
          ElevatedButton(
            onPressed: _loadMenu,
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.gold,
              foregroundColor: AppColors.bg,
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p6,
                vertical: AppSpacing.p3,
              ),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
              ),
            ),
            child: Text(
              'RETRY',
              style: TextStyle(
                fontFamily: AppFonts.mono,
                fontSize: AppFonts.text12px,
                letterSpacing: AppFonts.trackingWideLabel,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHeader() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        GoldPill(
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                Icons.restaurant_outlined,
                size: AppIconSizes.size9,
                color: AppColors.gold,
              ),
              const SizedBox(width: AppSpacing.gap1_5),
              const Text('Menu'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'Summer 2025',
          style: TextStyle(
            fontFamily: AppFonts.serif,
            color: AppColors.foreground,
            fontSize: AppFonts.text2xl,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
        const SizedBox(height: AppSpacing.mt1),
        Text(
          'By Chef Aurélien Voss. All ingredients sourced within 40 miles of London.',
          style: TextStyle(
            fontFamily: AppFonts.sans,
            color: AppColors.dim,
            fontSize: AppFonts.textXs,
            fontWeight: AppFonts.fontWeightNormal,
            height: AppFonts.leadingRelaxed,
          ),
        ),
      ],
    );
  }

  Widget _buildSectionTabs() {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: _sections.map((tab) {
          final isActive = activeSection == tab.id;
          return Padding(
            padding: const EdgeInsets.only(right: AppSpacing.gap2),
            child: InkWell(
              onTap: () => setState(() => activeSection = tab.id),
              borderRadius: BorderRadius.circular(AppRadius.roundedFull),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: AppSpacing.p4,
                  vertical: AppSpacing.p2,
                ),
                decoration: BoxDecoration(
                  color: isActive ? AppColors.gold : AppColors.goldLight,
                  borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                  border: Border.all(
                    color: isActive
                        ? Colors.transparent
                        : const Color(0x40C9A96E), // rgba(201,169,110,0.25)
                  ),
                ),
                child: Text(
                  tab.label.toUpperCase(),
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    letterSpacing: AppFonts.trackingNormal,
                    color: isActive ? AppColors.bg : AppColors.gold,
                    fontSize: AppFonts.textXs,
                  ),
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildTabContent() {
    final activeItems = _itemsForSection(activeSection);

    switch (activeSection) {
      case 'tasting':
        return _buildTastingTab(activeItems);
      case 'carte':
        return _buildCarteTab(activeItems);
      case 'dessert':
        return _buildDessertTab(activeItems);
      case 'wines':
        return _buildWinesTab(activeItems);
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildTastingTab(List<Map<String, dynamic>> tastingItems) {
    return Column(
      children: [
        ...tastingItems.asMap().entries.map((entry) {
          final index = entry.key;
          final item = entry.value;
          final romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
          final course = index < romanNumerals.length ? romanNumerals[index] : '${index + 1}';
          
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: GlassCard(
              padding: const EdgeInsets.all(AppSpacing.p4),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(
                    width: 20,
                    child: Text(
                      course,
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        color: const Color(0x80C9A96E),
                        fontSize: AppFonts.textXs,
                      ),
                    ),
                  ),
                  const SizedBox(width: AppSpacing.gap4),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          item['name'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.serif,
                            color: AppColors.foreground,
                            fontSize: AppFonts.textSm,
                          ),
                        ),
                        const SizedBox(height: AppSpacing.mt0_5),
                        if (item['description'] != null)
                          Text(
                            item['description'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.sans,
                              color: const Color(0x6BF0E8D8),
                              fontSize: AppFonts.textXs,
                              fontWeight: AppFonts.fontWeightNormal,
                            ),
                          ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          );
        }),
        GlassCard(
          glow: true,
          padding: const EdgeInsets.all(AppSpacing.p4),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${tastingItems.length}-Course Tasting Menu',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textSm,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'WINE PAIRING AVAILABLE · +£85 PP',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0x99C9A96E),
                      fontSize: AppFonts.text10px,
                    ),
                  ),
                ],
              ),
              Text(
                '£195',
                style: TextStyle(
                  fontFamily: AppFonts.serif,
                  color: AppColors.gold,
                  fontSize: AppFonts.textXl,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildCarteTab(List<Map<String, dynamic>> carteItems) {
    final grouped = <String, List<Map<String, dynamic>>>{};
    for (final item in carteItems) {
      final category = item['category'] as String?;
      if (category == null || category.trim().isEmpty) {
        continue;
      }
      grouped.putIfAbsent(category.trim(), () => []).add(item);
    }

    final orderedSections = ['Starters', 'Mains', 'Sides']
        .where((category) => (grouped[category] ?? const []).isNotEmpty)
        .toList(growable: false);

    return Column(
      children: [
        ...orderedSections.map((category) {
        final items = grouped[category] ?? const [];

        return Padding(
          padding: const EdgeInsets.only(bottom: AppSpacing.gap5),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                category.toUpperCase(),
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: const Color(0xA6C9A96E),
                  fontSize: AppFonts.textXs,
                  letterSpacing: AppFonts.trackingWider,
                ),
              ),
              const SizedBox(height: AppSpacing.mb3),
              Column(
                children: items.map((item) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: AppSpacing.gap2),
                    child: GlassCard(
                      padding: const EdgeInsets.all(AppSpacing.p4),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            width: AppDimensions.menuIconBox,
                            height: AppDimensions.menuIconBox,
                            decoration: BoxDecoration(
                              color: AppColors.goldLight,
                              borderRadius: BorderRadius.circular(AppRadius.roundedLg),
                            ),
                            child: Icon(
                              Icons.restaurant,
                              size: AppIconSizes.size12,
                              color: AppColors.gold,
                            ),
                          ),
                          const SizedBox(width: AppSpacing.gap3),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Expanded(
                                      child: Text(
                                        item['name'] as String,
                                        style: TextStyle(
                                          fontFamily: AppFonts.serif,
                                          color: AppColors.foreground,
                                          fontSize: AppFonts.textSm,
                                        ),
                                      ),
                                    ),
                                    Text(
                                      '£${(item['price'] as num).toStringAsFixed(2)}',
                                      style: TextStyle(
                                        fontFamily: AppFonts.mono,
                                        color: AppColors.gold,
                                        fontSize: AppFonts.text13px,
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: AppSpacing.mt0_5),
                                if (item['description'] != null)
                                  Text(
                                    item['description'] as String,
                                    style: TextStyle(
                                      fontFamily: AppFonts.sans,
                                      color: AppColors.dim,
                                      fontSize: AppFonts.textXs,
                                      fontWeight: AppFonts.fontWeightNormal,
                                      height: AppFonts.leadingRelaxed,
                                    ),
                                  ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        );
      }),
      ],
    );
  }

  Widget _buildDessertTab(List<Map<String, dynamic>> dessertItems) {
    return Column(
      children: [
        Text(
          'All desserts prepared à la minute by Pastry Chef Isabelle Renard.',
          style: TextStyle(
            fontFamily: AppFonts.sans,
            color: AppColors.dim,
            fontSize: AppFonts.textXs,
            fontWeight: AppFonts.fontWeightNormal,
            height: AppFonts.leadingRelaxed,
          ),
        ),
        const SizedBox(height: AppSpacing.gap4),
        ...dessertItems.map((dessert) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap4),
            child: GlassCard(
              child: SizedBox(
                height: AppDimensions.dessertImageHeight,
                child: Stack(
                  children: [
                    Container(
                      color: const Color(0xFF1A1710),
                      child: const Center(
                        child: Icon(
                          Icons.cake,
                          size: 32,
                          color: AppColors.gold,
                        ),
                      ),
                    ),
                    Container(
                      decoration: const BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.centerLeft,
                          end: Alignment.centerRight,
                          colors: [
                            Color(0xD90D0B08),
                            Colors.transparent,
                          ],
                          stops: [0.4, 1.0],
                        ),
                      ),
                    ),
                    Positioned(
                      left: AppSpacing.p5,
                      right: AppSpacing.p5,
                      top: 0,
                      bottom: 0,
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            dessert['name'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.serif,
                              color: AppColors.foreground,
                              fontSize: AppFonts.textBase,
                            ),
                          ),
                          const SizedBox(height: AppSpacing.mt0_5),
                          if (dessert['description'] != null)
                            Text(
                              dessert['description'] as String,
                              style: TextStyle(
                                fontFamily: AppFonts.sans,
                                color: const Color(0x80F0E8D8),
                                fontSize: AppFonts.textXs,
                                fontWeight: AppFonts.fontWeightNormal,
                              ),
                            ),
                          const SizedBox(height: AppSpacing.mt2),
                          Text(
                            '£${(dessert['price'] as num).toStringAsFixed(2)}',
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              color: AppColors.gold,
                              fontSize: AppFonts.text13px,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
        GlassCard(
          padding: const EdgeInsets.all(AppSpacing.p4),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Cheese Trolley',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textSm,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'Selection of 5 · Accompaniments',
                    style: TextStyle(
                      fontFamily: AppFonts.sans,
                      color: AppColors.dim,
                      fontSize: AppFonts.textXs,
                      fontWeight: AppFonts.fontWeightNormal,
                    ),
                  ),
                ],
              ),
              Text(
                '£22',
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: AppColors.gold,
                  fontSize: AppFonts.text13px,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildWinesTab(List<Map<String, dynamic>> wineItems) {
    final groupedWines = <String, List<Map<String, dynamic>>>{};
    for (final wine in wineItems) {
      groupedWines.putIfAbsent('Wines', () => []).add(wine);
    }

    return Column(
      children: [
        Text(
          'Curated by Head Sommelier Marcus Fontaine. Over 600 bins available. Corkage £45.',
          style: TextStyle(
            fontFamily: AppFonts.sans,
            color: AppColors.dim,
            fontSize: AppFonts.textXs,
            fontWeight: AppFonts.fontWeightNormal,
            height: AppFonts.leadingRelaxed,
          ),
        ),
        const SizedBox(height: AppSpacing.gap3),
        ...groupedWines.entries.map((entry) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: GlassCard(
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.all(AppSpacing.p4),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: AppDimensions.menuIconBox,
                              height: AppDimensions.menuIconBox,
                              decoration: BoxDecoration(
                                color: AppColors.goldLight,
                                borderRadius: BorderRadius.circular(AppRadius.roundedLg),
                              ),
                              child: Icon(
                                Icons.wine_bar,
                                size: AppIconSizes.size12,
                                color: AppColors.gold,
                              ),
                            ),
                            const SizedBox(width: AppSpacing.gap3),
                            Text(
                              entry.key,
                              style: TextStyle(
                                fontFamily: AppFonts.serif,
                                color: AppColors.foreground,
                                fontSize: AppFonts.textSm,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: AppSpacing.p4),
                    child: Column(
                      children: [
                        Container(
                          height: 1,
                          color: const Color(0x1FC9A96E),
                        ),
                        const SizedBox(height: AppSpacing.gap3),
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                'WINE',
                                style: TextStyle(
                                  fontFamily: AppFonts.mono,
                                  color: const Color(0x73C9A96E),
                                  fontSize: AppFonts.text9px,
                                  letterSpacing: AppFonts.trackingNormal,
                                ),
                              ),
                            ),
                            SizedBox(
                              width: 56,
                              child: Text(
                                'PRICE',
                                textAlign: TextAlign.right,
                                style: TextStyle(
                                  fontFamily: AppFonts.mono,
                                  color: const Color(0x73C9A96E),
                                  fontSize: AppFonts.text9px,
                                  letterSpacing: AppFonts.trackingNormal,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: AppSpacing.gap3),
                        ...entry.value.map((wine) {
                          return Padding(
                            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        wine['name'] as String,
                                        style: TextStyle(
                                          fontFamily: AppFonts.serif,
                                          color: AppColors.foreground,
                                          fontSize: AppFonts.textXs,
                                        ),
                                      ),
                                      if (wine['description'] != null)
                                        Text(
                                          wine['description'] as String,
                                          style: TextStyle(
                                            fontFamily: AppFonts.sans,
                                            color: const Color(0x80C9A96E),
                                            fontSize: AppFonts.text9px,
                                            letterSpacing: AppFonts.trackingNormal,
                                          ),
                                        ),
                                    ],
                                  ),
                                ),
                                SizedBox(
                                  width: 56,
                                  child: Text(
                                    '£${(wine['price'] as num).toStringAsFixed(2)}',
                                    textAlign: TextAlign.right,
                                    style: TextStyle(
                                      fontFamily: AppFonts.mono,
                                      color: AppColors.gold,
                                      fontSize: AppFonts.text11px,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          );
                        }).toList(),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }
}

class _MenuSectionSpec {
  final String id;
  final String label;
  final List<String> categories;

  const _MenuSectionSpec({
    required this.id,
    required this.label,
    required this.categories,
  });
}
