import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeroSection(),
        const SizedBox(height: AppSpacing.gap5),
        _buildUpcomingReservation(),
        const SizedBox(height: AppSpacing.gap5),
        _buildTonightsSpecials(),
        const SizedBox(height: AppSpacing.gap5),
        _buildQuickLinks(),
        const SizedBox(height: AppSpacing.gap5),
        _buildAmbienceCard(),
        const SizedBox(height: AppSpacing.p5 * 5), // h-20 = 80px
      ],
    );
  }

  Widget _buildHeroSection() {
    return Container(
      height: AppDimensions.heroImageHeight,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(AppRadius.rounded3xl),
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          // Background image (placeholder - would use actual image in production)
          Container(
            color: const Color(0xFF1A1710),
            child: const Center(
              child: Icon(
                Icons.restaurant,
                size: 64,
                color: AppColors.gold,
              ),
            ),
          ),
          // Gradient overlay
          Container(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  Color(0x000D0B08), // rgba(13,11,8,0) at 30%
                  Color(0xD90D0B08), // rgba(13,11,8,0.85) at 100%
                ],
                stops: [0.3, 1.0],
              ),
            ),
          ),
          // GoldPill "Michelin ·· Two Stars"
          Positioned(
            top: AppSpacing.p4,
            right: AppSpacing.p4,
            child: GoldPill(
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(
                    Icons.star,
                    size: AppIconSizes.size9,
                    color: AppColors.gold,
                  ),
                  const SizedBox(width: AppSpacing.gap1_5),
                  const Text('Michelin ·· Two Stars'),
                ],
              ),
            ),
          ),
          // Text content
          Positioned(
            bottom: AppSpacing.p5,
            left: AppSpacing.p5,
            right: AppSpacing.p5,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'GOOD EVENING, ELEANOR',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: const Color(0xBFC9A96E), // rgba(201,169,110,0.75)
                    fontSize: AppFonts.textXs,
                    letterSpacing: AppFonts.trackingWide,
                  ),
                ),
                const SizedBox(height: AppSpacing.mt1),
                Text(
                  'Where every detail\nspeaks softly.',
                  style: TextStyle(
                    fontFamily: AppFonts.serif,
                    color: AppColors.foreground,
                    fontSize: AppFonts.text2xl,
                    fontWeight: AppFonts.fontWeightNormal,
                    height: AppFonts.leadingTight,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildUpcomingReservation() {
    return GlassCard(
      glow: true,
      padding: const EdgeInsets.all(AppSpacing.p5),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GoldPill(
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          Icons.calendar_today_outlined,
                          size: AppIconSizes.size9,
                          color: AppColors.gold,
                        ),
                        const SizedBox(width: AppSpacing.gap1_5),
                        const Text('Upcoming'),
                      ],
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt2),
                  Text(
                    "Chef's Tasting Menu",
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textXl,
                      fontWeight: AppFonts.fontWeightNormal,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'Table 7 · The Garden Room',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
                      fontSize: AppFonts.textXs,
                    ),
                  ),
                ],
              ),
              Container(
                width: AppDimensions.reservationIconBox,
                height: AppDimensions.reservationIconBox,
                decoration: BoxDecoration(
                  color: AppColors.goldLight,
                  borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                  border: Border.all(
                    color: const Color(0x4DC9A96E), // rgba(201,169,110,0.3)
                  ),
                ),
                child: Icon(
                  Icons.restaurant_outlined,
                  size: AppIconSizes.size20,
                  color: AppColors.gold,
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.gap4),
          Row(
            children: [
              _buildInfoItem(Icons.calendar_today_outlined, 'Sat, Jul 12'),
              const SizedBox(width: AppSpacing.gap4),
              _buildInfoItem(Icons.access_time, '8:30 PM'),
              const SizedBox(width: AppSpacing.gap4),
              _buildInfoItem(Icons.people_outline, '2 Guests'),
            ],
          ),
          const SizedBox(height: AppSpacing.mt4),
          Container(
            height: 1,
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  Color(0x33C9A96E), // rgba(201,169,110,0.2)
                  Colors.transparent,
                ],
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.mt3),
          InkWell(
            onTap: () {},
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'VIEW DETAILS',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: AppColors.gold,
                    fontSize: AppFonts.textXs,
                    letterSpacing: AppFonts.trackingWideLabel,
                  ),
                ),
                const SizedBox(width: AppSpacing.gap2),
                Icon(
                  Icons.chevron_right,
                  size: AppIconSizes.size12,
                  color: AppColors.gold,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoItem(IconData icon, String text) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(
          icon,
          size: AppIconSizes.size12,
          color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
        ),
        const SizedBox(width: AppSpacing.gap1_5),
        Text(
          text,
          style: TextStyle(
            fontFamily: AppFonts.mono,
            color: const Color(0x8CF0E8D8), // rgba(240,232,216,0.55)
            fontSize: AppFonts.text11px,
          ),
        ),
      ],
    );
  }

  Widget _buildTonightsSpecials() {
    final specials = [
      {
        'name': 'Wagyu A5 Striploin',
        'desc': 'Truffle demi-glace · Pommes fondant · Watercress',
        'price': '£98',
        'icon': Icons.local_fire_department_outlined,
      },
      {
        'name': 'Cured Sea Bass',
        'desc': 'Yuzu beurre blanc · Caviar · Micro shiso',
        'price': '£62',
        'icon': Icons.eco_outlined,
      },
      {
        'name': "Sommelier's Pairing",
        'desc': '6-course wine flight · Domaine Leflaive & Giacosa',
        'price': '£145',
        'icon': Icons.wine_bar_outlined,
      },
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              "Tonight's Specials",
              style: TextStyle(
                fontFamily: AppFonts.serif,
                color: AppColors.foreground,
                fontSize: AppFonts.textLg,
                fontWeight: AppFonts.fontWeightNormal,
              ),
            ),
            InkWell(
              onTap: () {},
              child: Text(
                'SEE ALL',
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: AppColors.gold,
                  fontSize: AppFonts.textXs,
                  letterSpacing: AppFonts.trackingWideLabel,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: AppSpacing.mb3),
        Column(
          children: specials.map((special) {
            return Padding(
              padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
              child: GlassCard(
                padding: const EdgeInsets.all(AppSpacing.p4),
                child: Row(
                  children: [
                    Stack(
                      children: [
                        Container(
                          width: AppDimensions.dishThumbnail,
                          height: AppDimensions.dishThumbnail,
                          decoration: BoxDecoration(
                            color: const Color(0xFF1A1710),
                            borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                            border: Border.all(
                              color: const Color(0x33C9A96E), // rgba(201,169,110,0.2)
                            ),
                          ),
                          child: Icon(
                            Icons.restaurant,
                            size: 24,
                            color: AppColors.gold,
                          ),
                        ),
                        Positioned(
                          bottom: -4,
                          right: -4,
                          child: Container(
                            width: AppDimensions.dishIconBadge,
                            height: AppDimensions.dishIconBadge,
                            decoration: BoxDecoration(
                              color: AppColors.bg,
                              borderRadius: BorderRadius.circular(AppRadius.roundedLg),
                              border: Border.all(
                                color: const Color(0x4DC9A96E), // rgba(201,169,110,0.3)
                              ),
                            ),
                            child: Icon(
                              special['icon'] as IconData,
                              size: AppIconSizes.size10,
                              color: AppColors.gold,
                            ),
                          ),
                        ),
                      ],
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
                                  special['name'] as String,
                                  style: TextStyle(
                                    fontFamily: AppFonts.serif,
                                    color: AppColors.foreground,
                                    fontSize: AppFonts.textSm,
                                    fontWeight: AppFonts.fontWeightMedium,
                                  ),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ),
                              Text(
                                special['price'] as String,
                                style: TextStyle(
                                  fontFamily: AppFonts.mono,
                                  color: AppColors.gold,
                                  fontSize: AppFonts.textSm,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: AppSpacing.mt0_5),
                          Text(
                            special['desc'] as String,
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
    );
  }

  Widget _buildQuickLinks() {
    return Row(
      children: [
        Expanded(
          child: InkWell(
            onTap: () {},
            child: GlassCard(
              padding: const EdgeInsets.all(AppSpacing.p4),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(
                    Icons.location_on_outlined,
                    size: AppIconSizes.size18,
                    color: AppColors.gold,
                  ),
                  const SizedBox(height: AppSpacing.mb2),
                  Text(
                    'Nearby',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textSm,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'Find a Velora near you',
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
          ),
        ),
        const SizedBox(width: AppSpacing.gap3),
        Expanded(
          child: InkWell(
            onTap: () {},
            child: GlassCard(
              padding: const EdgeInsets.all(AppSpacing.p4),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(
                    Icons.star_outline,
                    size: AppIconSizes.size18,
                    color: AppColors.gold,
                  ),
                  const SizedBox(height: AppSpacing.mb2),
                  Text(
                    'Reviews',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textSm,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'What guests are saying',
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
          ),
        ),
      ],
    );
  }

  Widget _buildAmbienceCard() {
    return GlassCard(
      child: SizedBox(
        height: 144, // h-36
        child: Stack(
          children: [
            Container(
              color: const Color(0xFF1A1710),
              child: const Center(
                child: Icon(
                  Icons.restaurant,
                  size: 48,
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
                    Color(0xB30D0B08), // rgba(13,11,8,0.7) at 50%
                    Colors.transparent,
                  ],
                  stops: [0.5, 1.0],
                ),
              ),
            ),
            Positioned(
              left: AppSpacing.p5,
              right: AppSpacing.p5,
              top: 0,
              bottom: 0,
              child: Column(
                mainAxisAlignment: MainAxisAlignment.end,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'VELORA · MAYFAIR',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
                      fontSize: AppFonts.textXs,
                      letterSpacing: AppFonts.trackingWide,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mb1),
                  Text(
                    '"A room that breathes."',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textBase,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt1),
                  Row(
                    children: [
                      Icon(
                        Icons.location_on,
                        size: AppIconSizes.size10,
                        color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
                      ),
                      const SizedBox(width: AppSpacing.gap1_5),
                      Text(
                        '14 Mount St, London W1K 2RH',
                        style: TextStyle(
                          fontFamily: AppFonts.mono,
                          color: const Color(0x73F0E8D8), // rgba(240,232,216,0.45)
                          fontSize: AppFonts.text10px,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
