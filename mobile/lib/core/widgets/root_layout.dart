import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import 'glass_card.dart';

class RootLayout extends StatelessWidget {
  final Widget child;
  final int currentIndex;
  final ValueChanged<int> onNavigate;

  const RootLayout({
    super.key,
    required this.child,
    required this.currentIndex,
    required this.onNavigate,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          // Background halos (fixed, z-0)
          Positioned.fill(
            child: Container(
              decoration: const BoxDecoration(
                gradient: RadialGradient(
                  center: Alignment(0.0, -0.1),
                  radius: 0.8,
                  colors: [
                    Color(0x14C9A96E), // rgba(201,169,110,0.08)
                    Colors.transparent,
                  ],
                ),
              ),
              child: const DecoratedBox(
                decoration: BoxDecoration(
                  gradient: RadialGradient(
                    center: Alignment(0.8, 0.8),
                    radius: 0.6,
                    colors: [
                      Color(0x0F8B5A2B), // rgba(139,90,43,0.06)
                      Colors.transparent,
                    ],
                  ),
                ),
              ),
            ),
          ),
          
          // Page content (relative, z-10, px-4 pt-5 pb-2)
          Positioned.fill(
            child: Container(
              color: AppColors.bg,
              child: SafeArea(
                child: Column(
                  children: [
                    // Top bar (sticky, z-40)
                    _buildTopBar(),
                    
                    // Page content
                    Expanded(
                      child: SingleChildScrollView(
                        padding: const EdgeInsets.symmetric(
                          horizontal: AppSpacing.p4,
                        ).copyWith(top: AppSpacing.pt5),
                        child: ConstrainedBox(
                          constraints: const BoxConstraints(
                            maxWidth: AppDimensions.maxContentWidth,
                          ),
                          child: child,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
          
          // Bottom nav (fixed, z-50)
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: Container(
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p4,
                vertical: AppSpacing.p4,
              ),
              child: Center(
                child: GlassCard(
                  padding: const EdgeInsets.symmetric(
                    horizontal: AppSpacing.p2,
                    vertical: AppSpacing.p2,
                  ),
                  child: _buildBottomNav(),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTopBar() {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.p5,
        vertical: AppSpacing.p4,
      ),
      decoration: BoxDecoration(
        color: const Color(0xBF0D0B08), // rgba(13,11,8,0.75)
        border: Border(
          bottom: BorderSide(
            color: const Color(0x19C9A96E), // rgba(201,169,110,0.1)
          ),
        ),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            'VELORA',
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.gold,
              fontSize: AppFonts.textBase,
              letterSpacing: AppFonts.trackingWidest,
              fontWeight: AppFonts.fontWeightMedium,
            ),
          ),
          _buildNotificationBell(),
        ],
      ),
    );
  }

  Widget _buildNotificationBell() {
    return Container(
      width: AppDimensions.notificationBellSize,
      height: AppDimensions.notificationBellSize,
      decoration: BoxDecoration(
        color: AppColors.goldLight,
        shape: BoxShape.circle,
        border: Border.all(
          color: const Color(0x40C9A96E), // rgba(201,169,110,0.25)
        ),
      ),
      child: Stack(
        children: [
          Center(
            child: Icon(
              Icons.notifications_outlined,
              size: AppIconSizes.size15,
              color: AppColors.gold,
            ),
          ),
          Positioned(
            top: 6,
            right: 6,
            child: Container(
              width: AppDimensions.notificationDotSize,
              height: AppDimensions.notificationDotSize,
              decoration: const BoxDecoration(
                color: AppColors.gold,
                shape: BoxShape.circle,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildBottomNav() {
    final navItems = [
      {'icon': Icons.home_outlined, 'label': 'Home'},
      {'icon': Icons.menu_book_outlined, 'label': 'Menu'},
      {'icon': Icons.calendar_today_outlined, 'label': 'Reserve'},
      {'icon': Icons.favorite_border, 'label': 'Saved'},
      {'icon': Icons.person_outline, 'label': 'Profile'},
    ];

    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceAround,
      children: navItems.asMap().entries.map((entry) {
        final index = entry.key;
        final item = entry.value;
        final isActive = currentIndex == index;

        return InkWell(
          onTap: () => onNavigate(index),
          borderRadius: BorderRadius.circular(AppRadius.roundedXl),
          child: Container(
            padding: const EdgeInsets.symmetric(
              horizontal: AppSpacing.p3,
              vertical: AppSpacing.p1_5,
            ),
            decoration: BoxDecoration(
              color: isActive ? AppColors.goldLight : Colors.transparent,
              borderRadius: BorderRadius.circular(AppRadius.roundedXl),
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  item['icon'] as IconData,
                  size: AppIconSizes.size18,
                  color: isActive 
                    ? AppColors.gold 
                    : const Color(0x66F0E8D8), // rgba(240,232,216,0.4)
                ),
                const SizedBox(height: AppSpacing.gap1),
                Text(
                  (item['label'] as String).toUpperCase(),
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    fontSize: AppFonts.text9px,
                    letterSpacing: AppFonts.trackingWideTab,
                    color: isActive 
                      ? AppColors.gold 
                      : const Color(0x59F0E8D8), // rgba(240,232,216,0.35)
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }
}
