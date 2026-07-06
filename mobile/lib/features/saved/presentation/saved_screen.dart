import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class SavedScreen extends StatelessWidget {
  const SavedScreen({super.key});

  final savedItems = const [
    {
      'name': 'Wagyu A5 Striploin',
      'location': 'Mayfair',
      'price': '£98',
    },
    {
      'name': 'Soufflé au Grand Marnier',
      'location': 'Knightsbridge',
      'price': '£18',
    },
    {
      'name': 'Cured Sea Bass',
      'location': 'Mayfair',
      'price': '£62',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        ...savedItems.map((item) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: _buildSavedCard(item),
          );
        }),
        if (savedItems.isEmpty) _buildEmptyState(),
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
                Icons.favorite,
                size: AppIconSizes.size9,
                color: AppColors.gold,
              ),
              const SizedBox(width: AppSpacing.gap1_5),
              const Text('Saved'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'Your favourites',
          style: TextStyle(
            fontFamily: AppFonts.serif,
            color: AppColors.foreground,
            fontSize: AppFonts.text2xl,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
      ],
    );
  }

  Widget _buildSavedCard(Map<String, dynamic> item) {
    return GlassCard(
      child: SizedBox(
        height: AppDimensions.savedImageHeight,
        child: Stack(
          children: [
            Container(
              color: const Color(0xFF1A1710),
              child: const Center(
                child: Icon(
                  Icons.restaurant,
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
                    Color(0xD90D0B08), // rgba(13,11,8,0.85) at 35%
                    Colors.transparent,
                  ],
                  stops: [0.35, 1.0],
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
                    (item['location'] as String).toUpperCase(),
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0xA6C9A96E), // rgba(201,169,110,0.65)
                      fontSize: AppFonts.text9px,
                      letterSpacing: AppFonts.trackingWideLabel,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    item['name'] as String,
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textBase,
                    ),
                  ),
                  const SizedBox(height: 2),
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
            ),
            Positioned(
              top: AppSpacing.p3,
              right: AppSpacing.p3,
              child: Container(
                width: AppDimensions.heartButtonSize,
                height: AppDimensions.heartButtonSize,
                decoration: BoxDecoration(
                  color: const Color(0x26C9A96E), // rgba(201,169,110,0.15)
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: const Color(0x40C9A96E), // rgba(201,169,110,0.25)
                  ),
                ),
                child: Icon(
                  Icons.favorite,
                  size: AppIconSizes.size13,
                  color: AppColors.gold,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyState() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p10),
      child: Column(
        children: [
          Icon(
            Icons.restaurant_outlined,
            size: AppIconSizes.size32,
            color: const Color(0x4DC9A96E), // rgba(201,169,110,0.3)
          ),
          const SizedBox(height: AppSpacing.gap3),
          Text(
            'No saved items yet',
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.dim,
              fontSize: AppFonts.textSm,
              fontStyle: FontStyle.italic,
            ),
          ),
        ],
      ),
    );
  }
}
