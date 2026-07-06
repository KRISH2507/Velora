import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class MenuScreen extends StatefulWidget {
  const MenuScreen({super.key});

  @override
  State<MenuScreen> createState() => _MenuScreenState();
}

class _MenuScreenState extends State<MenuScreen> {
  String activeSection = 'tasting';

  final tastingMenu = [
    {'course': 'I', 'name': 'Oyster & Champagne Velouté', 'note': 'Oscietra caviar · Lemon oil · Chervil'},
    {'course': 'II', 'name': 'Foie Gras Terrine', 'note': 'Brioche · Sauternes jelly · Hazelnut praline'},
    {'course': 'III', 'name': 'Dover Sole en Papillote', 'note': 'Samphire · Beurre noisette · Capers'},
    {'course': 'IV', 'name': 'Wagyu A5 Striploin', 'note': 'Truffle demi-glace · Pommes fondant · Watercress'},
    {'course': 'V', 'name': 'Artisan Cheese Selection', 'note': 'Seasonal · Raw honey · Walnut bread'},
    {'course': 'VI', 'name': 'Dark Chocolate Délice', 'note': 'Salted caramel · Gold leaf · Champagne espuma'},
  ];

  final carteMenu = [
    {
      'section': 'Starters',
      'items': [
        {'name': 'Scallop Ceviche', 'desc': "Tiger's milk · Compressed cucumber · Dill oil", 'price': '£28', 'icon': Icons.eco_outlined},
        {'name': 'Roasted Bone Marrow', 'desc': 'Sourdough · Parsley salad · Pickled shallots', 'price': '£22', 'icon': Icons.local_fire_department_outlined},
        {'name': 'Burrata & Heritage Tomato', 'desc': 'Aged balsamic · Basil oil · Focaccia crumb', 'price': '£19', 'icon': Icons.eco_outlined},
      ],
    },
    {
      'section': 'Mains',
      'items': [
        {'name': 'Dry-Aged Duck Breast', 'desc': 'Bigarade sauce · Celeriac purée · Hazelnuts', 'price': '£54', 'icon': Icons.local_fire_department_outlined},
        {'name': 'Turbot Meunière', 'desc': 'Brown butter · Capers · Lemon · Micro herbs', 'price': '£62', 'icon': Icons.eco_outlined},
        {'name': 'Lamb Rack Provençal', 'desc': 'Tapenade crust · Ratatouille · Jus gras', 'price': '£58', 'icon': Icons.local_fire_department_outlined},
        {'name': 'Mushroom Wellington', 'desc': 'Duxelles · Truffle béchamel · Red wine jus', 'price': '£44', 'icon': Icons.eco_outlined},
      ],
    },
    {
      'section': 'Sides',
      'items': [
        {'name': 'Truffle Pommes Purée', 'desc': 'Périgord truffle · Cultured butter', 'price': '£12', 'icon': Icons.eco_outlined},
        {'name': 'Haricots Verts', 'desc': 'Toasted almonds · Lemon zest · Sea salt', 'price': '£9', 'icon': Icons.eco_outlined},
        {'name': 'Seasonal Mushrooms', 'desc': 'Garlic · Thyme · Sherry reduction', 'price': '£11', 'icon': Icons.local_fire_department_outlined},
      ],
    },
  ];

  final desserts = [
    {'name': 'Soufflé au Grand Marnier', 'desc': 'Crème anglaise · Candied orange zest', 'price': '£18', 'note': 'Please allow 18 minutes'},
    {'name': 'Millefeuille Vanille', 'desc': 'Madagascar vanilla cream · Caramelised puff · Gold leaf', 'price': '£16', 'note': 'Signature'},
    {'name': 'Dark Chocolate Délice', 'desc': 'Salted caramel · Champagne espuma · Cocoa tuile', 'price': '£15', 'note': 'Gluten-free'},
    {'name': 'Île Flottante', 'desc': 'Praline · Caramel · Almond anglaise', 'price': '£14', 'note': ''},
    {'name': 'Tarte Tatin', 'desc': 'Calvados · Crème fraîche · Fleur de sel', 'price': '£15', 'note': 'Seasonal'},
  ];

  final wines = [
    {
      'region': 'Champagne & Sparkling',
      'items': [
        {'producer': 'Krug, Grande Cuvée', 'vintage': 'NV', 'region': 'Champagne, FR', 'glass': '£38', 'bottle': '£195'},
        {'producer': 'Dom Pérignon', 'vintage': '2015', 'region': 'Champagne, FR', 'glass': '—', 'bottle': '£320'},
        {'producer': 'Billecart-Salmon Blanc de Blancs', 'vintage': '2012', 'region': 'Champagne, FR', 'glass': '£28', 'bottle': '£145'},
      ],
    },
    {
      'region': 'White Burgundy',
      'items': [
        {'producer': 'Domaine Leflaive, Puligny-Montrachet', 'vintage': '2021', 'region': 'Burgundy, FR', 'glass': '£42', 'bottle': '£210'},
        {'producer': 'Roulot, Meursault Les Tessons', 'vintage': '2020', 'region': 'Burgundy, FR', 'glass': '—', 'bottle': '£285'},
        {'producer': 'Ramonet, Chassagne-Montrachet', 'vintage': '2021', 'region': 'Burgundy, FR', 'glass': '£35', 'bottle': '£175'},
      ],
    },
    {
      'region': 'Red Burgundy & Rhône',
      'items': [
        {'producer': 'Giacosa, Barolo Falletto', 'vintage': '2018', 'region': 'Piedmont, IT', 'glass': '—', 'bottle': '£380'},
        {'producer': 'DRC, Nuits-Saint-Georges', 'vintage': '2019', 'region': 'Burgundy, FR', 'glass': '—', 'bottle': '£580'},
        {'producer': 'Château Rayas, Châteauneuf', 'vintage': '2017', 'region': 'Rhône, FR', 'glass': '—', 'bottle': '£420'},
      ],
    },
    {
      'region': 'Dessert & Fortified',
      'items': [
        {'producer': "Château d'Yquem", 'vintage': '2015', 'region': 'Sauternes, FR', 'glass': '£45', 'bottle': '£380'},
        {'producer': 'Taylor Fladgate Vintage Port', 'vintage': '2011', 'region': 'Douro, PT', 'glass': '£22', 'bottle': '£145'},
        {'producer': 'Trimbach, Gewürztraminer SGN', 'vintage': '2016', 'region': 'Alsace, FR', 'glass': '£28', 'bottle': '£160'},
      ],
    },
  ];

  final sectionTabs = [
    {'id': 'tasting', 'label': 'Tasting'},
    {'id': 'carte', 'label': 'À la Carte'},
    {'id': 'dessert', 'label': 'Dessert'},
    {'id': 'wines', 'label': 'Wines'},
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        _buildSectionTabs(),
        const SizedBox(height: AppSpacing.gap5),
        _buildTabContent(),
        const SizedBox(height: AppSpacing.p5 * 5),
      ],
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
        children: sectionTabs.map((tab) {
          final isActive = activeSection == tab['id'];
          return Padding(
            padding: const EdgeInsets.only(right: AppSpacing.gap2),
            child: InkWell(
              onTap: () => setState(() => activeSection = tab['id'] as String),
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
                  (tab['label'] as String).toUpperCase(),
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
    switch (activeSection) {
      case 'tasting':
        return _buildTastingTab();
      case 'carte':
        return _buildCarteTab();
      case 'dessert':
        return _buildDessertTab();
      case 'wines':
        return _buildWinesTab();
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildTastingTab() {
    return Column(
      children: [
        ...tastingMenu.map((course) {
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
                      course['course'] as String,
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        color: const Color(0x80C9A96E), // rgba(201,169,110,0.5)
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
                          course['name'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.serif,
                            color: AppColors.foreground,
                            fontSize: AppFonts.textSm,
                          ),
                        ),
                        const SizedBox(height: AppSpacing.mt0_5),
                        Text(
                          course['note'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.sans,
                            color: const Color(0x6BF0E8D8), // rgba(240,232,216,0.42)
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
        }).toList(),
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
                    '6-Course Tasting Menu',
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
                      color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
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

  Widget _buildCarteTab() {
    return Column(
      children: carteMenu.map((section) {
        return Padding(
          padding: const EdgeInsets.only(bottom: AppSpacing.gap5),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                (section['section'] as String).toUpperCase(),
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: const Color(0xA6C9A96E), // rgba(201,169,110,0.65)
                  fontSize: AppFonts.textXs,
                  letterSpacing: AppFonts.trackingWider,
                ),
              ),
              const SizedBox(height: AppSpacing.mb3),
              Column(
                children: (section['items'] as List).map((item) {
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
                              item['icon'] as IconData,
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
                                      item['price'] as String,
                                      style: TextStyle(
                                        fontFamily: AppFonts.mono,
                                        color: AppColors.gold,
                                        fontSize: AppFonts.text13px,
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: AppSpacing.mt0_5),
                                Text(
                                  item['desc'] as String,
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
      }).toList(),
    );
  }

  Widget _buildDessertTab() {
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
        ...desserts.map((dessert) {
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
                            Color(0xD90D0B08), // rgba(13,11,8,0.85) at 40%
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
                          if ((dessert['note'] as String).isNotEmpty)
                            Text(
                              (dessert['note'] as String).toUpperCase(),
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
                                fontSize: AppFonts.text9px,
                                letterSpacing: AppFonts.trackingNormal,
                              ),
                            ),
                          const SizedBox(height: AppSpacing.mb1),
                          Text(
                            dessert['name'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.serif,
                              color: AppColors.foreground,
                              fontSize: AppFonts.textBase,
                            ),
                          ),
                          const SizedBox(height: AppSpacing.mt0_5),
                          Text(
                            dessert['desc'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.sans,
                              color: const Color(0x80F0E8D8), // rgba(240,232,216,0.5)
                              fontSize: AppFonts.textXs,
                              fontWeight: AppFonts.fontWeightNormal,
                            ),
                          ),
                          const SizedBox(height: AppSpacing.mt2),
                          Text(
                            dessert['price'] as String,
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
        }).toList(),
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

  Widget _buildWinesTab() {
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
        ...wines.map((region) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: GlassCard(
              child: Column(
                children: [
                  InkWell(
                    onTap: () {},
                    child: Padding(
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
                                region['region'] as String,
                                style: TextStyle(
                                  fontFamily: AppFonts.serif,
                                  color: AppColors.foreground,
                                  fontSize: AppFonts.textSm,
                                ),
                              ),
                            ],
                          ),
                          Icon(
                            Icons.chevron_right,
                            size: AppIconSizes.size14,
                            color: const Color(0x80C9A96E), // rgba(201,169,110,0.5)
                          ),
                        ],
                      ),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: AppSpacing.p4),
                    child: Column(
                      children: [
                        Container(
                          height: 1,
                          color: const Color(0x1FC9A96E), // rgba(201,169,110,0.12)
                        ),
                        const SizedBox(height: AppSpacing.gap3),
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                'WINE',
                                style: TextStyle(
                                  fontFamily: AppFonts.mono,
                                  color: const Color(0x73C9A96E), // rgba(201,169,110,0.45)
                                  fontSize: AppFonts.text9px,
                                  letterSpacing: AppFonts.trackingNormal,
                                ),
                              ),
                            ),
                            SizedBox(
                              width: 48,
                              child: Text(
                                'GLASS',
                                textAlign: TextAlign.right,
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
                                'BOTTLE',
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
                        ...(region['items'] as List).map((wine) {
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
                                        wine['producer'] as String,
                                        style: TextStyle(
                                          fontFamily: AppFonts.serif,
                                          color: AppColors.foreground,
                                          fontSize: AppFonts.textXs,
                                        ),
                                      ),
                                      Text(
                                        '${wine['vintage']} · ${wine['region']}',
                                        style: TextStyle(
                                          fontFamily: AppFonts.mono,
                                          color: const Color(0x80C9A96E), // rgba(201,169,110,0.5)
                                          fontSize: AppFonts.text9px,
                                          letterSpacing: AppFonts.trackingNormal,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                SizedBox(
                                  width: 48,
                                  child: Text(
                                    wine['glass'] as String,
                                    textAlign: TextAlign.right,
                                    style: TextStyle(
                                      fontFamily: AppFonts.mono,
                                      color: AppColors.dim,
                                      fontSize: AppFonts.text11px,
                                    ),
                                  ),
                                ),
                                SizedBox(
                                  width: 56,
                                  child: Text(
                                    wine['bottle'] as String,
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
        }).toList(),
      ],
    );
  }
}
