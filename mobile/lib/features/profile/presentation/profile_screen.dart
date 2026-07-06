import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  String activeTab = 'history';

  final history = [
    {'date': '21 Jun 2025', 'menu': 'Tasting Menu', 'guests': 2, 'table': 'Garden Room', 'rating': 5},
    {'date': '14 Apr 2025', 'menu': 'À la Carte', 'guests': 4, 'table': 'The Bar', 'rating': 5},
    {'date': '2 Feb 2025', 'menu': "Valentine's Menu", 'guests': 2, 'table': "Chef's Table", 'rating': 5},
    {'date': '30 Dec 2024', 'menu': "New Year's Eve", 'guests': 6, 'table': 'Salon Privé', 'rating': 4},
  ];

  final preferences = [
    {'label': 'Dietary', 'value': 'No restrictions'},
    {'label': 'Allergies', 'value': 'None declared'},
    {'label': 'Seating', 'value': 'Quiet corner preferred'},
    {'label': 'Occasion', 'value': 'Anniversary noted'},
  ];

  final occasions = [
    {'label': 'Birthday', 'value': '12 March'},
    {'label': 'Anniversary', 'value': '8 September'},
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildAvatarCard(),
        const SizedBox(height: AppSpacing.gap5),
        _buildStatsRow(),
        const SizedBox(height: AppSpacing.gap5),
        _buildTabButtons(),
        const SizedBox(height: AppSpacing.gap5),
        _buildTabContent(),
        const SizedBox(height: AppSpacing.p5 * 5),
      ],
    );
  }

  Widget _buildAvatarCard() {
    return GlassCard(
      glow: true,
      padding: const EdgeInsets.all(AppSpacing.p6),
      child: Column(
        children: [
          Row(
            children: [
              Stack(
                children: [
                  Container(
                    width: AppDimensions.avatarSize,
                    height: AppDimensions.avatarSize,
                    decoration: BoxDecoration(
                      color: AppColors.goldLight,
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: const Color(0x66C9A96E), // rgba(201,169,110,0.4)
                        width: 1.5,
                      ),
                    ),
                    child: Icon(
                      Icons.person,
                      size: AppIconSizes.size28,
                      color: AppColors.gold,
                    ),
                  ),
                  Positioned(
                    bottom: -2,
                    right: -2,
                    child: Container(
                      width: AppDimensions.avatarBadge,
                      height: AppDimensions.avatarBadge,
                      decoration: BoxDecoration(
                        color: AppColors.gold,
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: AppColors.bg,
                          width: 2,
                        ),
                      ),
                      child: Icon(
                        Icons.emoji_events,
                        size: AppIconSizes.size10,
                        color: AppColors.bg,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(width: AppSpacing.gap4),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Eleanor Ashworth',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: AppFonts.textXl,
                      fontWeight: AppFonts.fontWeightNormal,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt0_5),
                  Text(
                    'VELORA MEMBER · GOLD TIER',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0xA6C9A96E), // rgba(201,169,110,0.65)
                      fontSize: AppFonts.text10px,
                      letterSpacing: AppFonts.trackingWideLabel,
                    ),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.mt5),
          _buildLoyaltyBar(),
        ],
      ),
    );
  }

  Widget _buildLoyaltyBar() {
    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'LOYALTY POINTS',
              style: TextStyle(
                fontFamily: AppFonts.mono,
                color: AppColors.dim,
                fontSize: AppFonts.text10px,
                letterSpacing: AppFonts.trackingNormal,
              ),
            ),
            Text(
              '2,840 / 5,000',
              style: TextStyle(
                fontFamily: AppFonts.mono,
                color: AppColors.gold,
                fontSize: AppFonts.text10px,
              ),
            ),
          ],
        ),
        const SizedBox(height: AppSpacing.mb2),
        Container(
          height: 6,
          decoration: BoxDecoration(
            color: const Color(0x14FFF8EB), // rgba(255,248,230,0.08)
            borderRadius: BorderRadius.circular(AppRadius.roundedFull),
          ),
          child: FractionallySizedBox(
            widthFactor: 0.568,
            alignment: Alignment.centerLeft,
            child: Container(
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [AppColors.gold, Color(0xFFE8C98A)],
                ),
                borderRadius: BorderRadius.circular(AppRadius.roundedFull),
              ),
            ),
          ),
        ),
        const SizedBox(height: AppSpacing.mt1),
        Text(
          '2,160 points until Platinum status',
          style: TextStyle(
            fontFamily: AppFonts.sans,
            color: AppColors.dim,
            fontSize: AppFonts.text10px,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
      ],
    );
  }

  Widget _buildStatsRow() {
    final stats = [
      {'label': 'Visits', 'value': '14'},
      {'label': 'Reviews', 'value': '9'},
      {'label': 'Saved', 'value': '6'},
    ];

    return Row(
      children: stats.map((stat) {
        return Expanded(
          child: GlassCard(
            padding: const EdgeInsets.all(AppSpacing.p3),
            child: Column(
              children: [
                Text(
                  stat['value'] as String,
                  style: TextStyle(
                    fontFamily: AppFonts.serif,
                    color: AppColors.foreground,
                    fontSize: AppFonts.text2xl,
                    fontWeight: AppFonts.fontWeightNormal,
                  ),
                ),
                const SizedBox(height: AppSpacing.mt0_5),
                Text(
                  (stat['label'] as String).toUpperCase(),
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: AppColors.dim,
                    fontSize: AppFonts.text9px,
                    letterSpacing: AppFonts.trackingWideLabel,
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }

  Widget _buildTabButtons() {
    final tabs = ['history', 'prefs', 'settings'];

    return Row(
      children: tabs.map((tab) {
        final isActive = activeTab == tab;
        return Expanded(
          child: InkWell(
            onTap: () => setState(() => activeTab = tab),
            borderRadius: BorderRadius.circular(AppRadius.roundedFull),
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: AppSpacing.p2),
              decoration: BoxDecoration(
                color: isActive ? AppColors.gold : AppColors.goldLight,
                borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                border: Border.all(
                  color: isActive
                      ? Colors.transparent
                      : const Color(0x38C9A96E), // rgba(201,169,110,0.22)
                ),
              ),
              child: Text(
                tab == 'history' ? 'HISTORY' : tab == 'prefs' ? 'PREFS' : 'SETTINGS',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  letterSpacing: AppFonts.trackingNormal,
                  color: isActive ? AppColors.bg : AppColors.gold,
                  fontSize: AppFonts.text10px,
                ),
              ),
            ),
          ),
        );
      }).toList(),
    );
  }

  Widget _buildTabContent() {
    switch (activeTab) {
      case 'history':
        return _buildHistoryTab();
      case 'prefs':
        return _buildPrefsTab();
      case 'settings':
        return _buildSettingsTab();
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildHistoryTab() {
    return Column(
      children: history.map((record) {
        return Padding(
          padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
          child: GlassCard(
            padding: const EdgeInsets.all(AppSpacing.p4),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Icon(
                            Icons.calendar_today_outlined,
                            size: AppIconSizes.size11,
                            color: const Color(0x8CC9A96E), // rgba(201,169,110,0.55)
                          ),
                          const SizedBox(width: AppSpacing.gap2),
                          Text(
                            record['date'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              color: AppColors.dim,
                              fontSize: AppFonts.text10px,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: AppSpacing.mb1),
                      Text(
                        record['menu'] as String,
                        style: TextStyle(
                          fontFamily: AppFonts.serif,
                          color: AppColors.foreground,
                          fontSize: AppFonts.textSm,
                        ),
                      ),
                      const SizedBox(height: AppSpacing.mt0_5),
                      Text(
                        '${record['table']} · ${record['guests']} guests',
                        style: TextStyle(
                          fontFamily: AppFonts.mono,
                          color: AppColors.dim,
                          fontSize: AppFonts.text10px,
                        ),
                      ),
                    ],
                  ),
                ),
                Row(
                  children: List.generate(record['rating'] as int, (index) {
                    return Icon(
                      Icons.star,
                      size: AppIconSizes.size10,
                      color: AppColors.gold,
                    );
                  }),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }

  Widget _buildPrefsTab() {
    return Column(
      children: [
        GlassCard(
          padding: const EdgeInsets.all(AppSpacing.p4),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'DINING PREFERENCES',
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
                  fontSize: AppFonts.textXs,
                  letterSpacing: AppFonts.trackingWideLabel,
                ),
              ),
              const SizedBox(height: AppSpacing.mb3),
              Column(
                children: preferences.map((pref) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: AppSpacing.gap4),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              (pref['label'] as String).toUpperCase(),
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                color: AppColors.dim,
                                fontSize: AppFonts.text10px,
                                letterSpacing: AppFonts.trackingNormal,
                              ),
                            ),
                            const SizedBox(height: AppSpacing.mt0_5),
                            Text(
                              pref['value'] as String,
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
                          color: const Color(0x66C9A96E), // rgba(201,169,110,0.4)
                        ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        GlassCard(
          padding: const EdgeInsets.all(AppSpacing.p4),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'SPECIAL OCCASIONS',
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
                  fontSize: AppFonts.textXs,
                  letterSpacing: AppFonts.trackingWideLabel,
                ),
              ),
              const SizedBox(height: AppSpacing.mb3),
              Column(
                children: occasions.map((occasion) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              (occasion['label'] as String).toUpperCase(),
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                color: AppColors.dim,
                                fontSize: AppFonts.text10px,
                              ),
                            ),
                            const SizedBox(height: AppSpacing.mt0_5),
                            Text(
                              occasion['value'] as String,
                              style: TextStyle(
                                fontFamily: AppFonts.serif,
                                color: AppColors.foreground,
                                fontSize: AppFonts.textSm,
                              ),
                            ),
                          ],
                        ),
                        Icon(
                          Icons.favorite,
                          size: AppIconSizes.size14,
                          color: const Color(0x66C9A96E), // rgba(201,169,110,0.4)
                        ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildSettingsTab() {
    final settings = [
      {'icon': Icons.notifications_outlined, 'label': 'Notifications', 'sub': 'Reservation reminders on'},
      {'icon': Icons.credit_card_outlined, 'label': 'Payment Methods', 'sub': 'Visa ···· 4821'},
      {'icon': Icons.security_outlined, 'label': 'Privacy & Data', 'sub': 'Manage your data'},
      {'icon': Icons.settings_outlined, 'label': 'Preferences', 'sub': 'Language, region'},
    ];

    return Column(
      children: [
        ...settings.map((setting) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: GlassCard(
              padding: const EdgeInsets.all(AppSpacing.p4),
              child: Row(
                children: [
                  Container(
                    width: AppDimensions.locationListIconBox,
                    height: AppDimensions.locationListIconBox,
                    decoration: BoxDecoration(
                      color: AppColors.goldLight,
                      borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                    ),
                    child: Icon(
                      setting['icon'] as IconData,
                      size: AppIconSizes.size14,
                      color: AppColors.gold,
                    ),
                  ),
                  const SizedBox(width: AppSpacing.gap3),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          setting['label'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.serif,
                            color: AppColors.foreground,
                            fontSize: AppFonts.textSm,
                          ),
                        ),
                        const SizedBox(height: AppSpacing.mt0_5),
                        Text(
                          setting['sub'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.sans,
                            color: AppColors.dim,
                            fontSize: AppFonts.textXs,
                            fontWeight: AppFonts.fontWeightNormal,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Icon(
                    Icons.chevron_right,
                    size: AppIconSizes.size14,
                    color: const Color(0x66C9A96E), // rgba(201,169,110,0.4)
                  ),
                ],
              ),
            ),
          );
        }).toList(),
        Container(
          margin: const EdgeInsets.only(top: AppSpacing.mt1),
          padding: const EdgeInsets.all(AppSpacing.p4),
          decoration: BoxDecoration(
            color: const Color(0x1A9B3B3B), // rgba(155,59,59,0.1)
            borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
            border: Border.all(
              color: const Color(0x409B3B3B), // rgba(155,59,59,0.25)
            ),
          ),
          child: Row(
            children: [
              Icon(
                Icons.logout,
                size: AppIconSizes.size14,
                color: AppColors.errorRed,
              ),
              const SizedBox(width: AppSpacing.gap3),
              Text(
                'Sign out',
                style: TextStyle(
                  fontFamily: AppFonts.serif,
                  color: AppColors.errorRed,
                  fontSize: AppFonts.textSm,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
