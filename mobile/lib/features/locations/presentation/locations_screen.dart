import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class LocationsScreen extends StatefulWidget {
  const LocationsScreen({super.key});

  @override
  State<LocationsScreen> createState() => _LocationsScreenState();
}

class _LocationsScreenState extends State<LocationsScreen> {
  int? selectedLocationId = 1;

  final locations = [
    {
      'id': 1,
      'name': 'Velora Mayfair',
      'address': '14 Mount Street, London W1K 2RH',
      'distance': '0.3 mi',
      'status': 'Open',
      'closes': 'Closes 23:00',
      'rating': 4.9,
      'reviews': 312,
      'tags': ['Flagship', 'Private Dining', 'Bar'],
      'chef': 'Aurélien Voss',
      'lat': 51.5094,
      'lng': -0.1490,
    },
    {
      'id': 2,
      'name': 'Velora Knightsbridge',
      'address': 'Sloane Square, London SW1X 9BZ',
      'distance': '1.1 mi',
      'status': 'Open',
      'closes': 'Closes 22:30',
      'rating': 4.8,
      'reviews': 201,
      'tags': ['Terrace', 'Tasting Menu'],
      'chef': 'Sophie Laurent',
      'lat': 51.4933,
      'lng': -0.1568,
    },
    {
      'id': 3,
      'name': 'Velora City',
      'address': '1 Cornhill, London EC3V 3ND',
      'distance': '3.4 mi',
      'status': 'Open',
      'closes': 'Closes 22:00',
      'rating': 4.7,
      'reviews': 158,
      'tags': ['Lunch Menu', 'Wine Bar'],
      'chef': 'Thomas Reid',
      'lat': 51.5133,
      'lng': -0.0859,
    },
  ];

  final mapPins = [
    {'id': 1, 'x': 0.35, 'y': 0.48},
    {'id': 2, 'x': 0.55, 'y': 0.62},
    {'id': 3, 'x': 0.72, 'y': 0.38},
  ];

  @override
  Widget build(BuildContext context) {
    final activeLocation = locations.firstWhere(
      (l) => l['id'] == selectedLocationId,
      orElse: () => locations.first,
    );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        _buildMapPlaceholder(),
        const SizedBox(height: AppSpacing.gap5),
        _buildSelectedLocationDetail(activeLocation),
        const SizedBox(height: AppSpacing.gap5),
        _buildLocationList(),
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
                Icons.location_on_outlined,
                size: AppIconSizes.size9,
                color: AppColors.gold,
              ),
              const SizedBox(width: AppSpacing.gap1_5),
              const Text('Nearby'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'Velora Locations',
          style: TextStyle(
            fontFamily: AppFonts.serif,
            color: AppColors.foreground,
            fontSize: AppFonts.text2xl,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
        const SizedBox(height: AppSpacing.mt1),
        Text(
          'Near Mayfair, London · 3 venues within 5 miles',
          style: TextStyle(
            fontFamily: AppFonts.sans,
            color: AppColors.dim,
            fontSize: AppFonts.textXs,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
      ],
    );
  }

  Widget _buildMapPlaceholder() {
    return Container(
      height: AppDimensions.mapPlaceholderHeight,
      decoration: BoxDecoration(
        color: const Color(0xFF111009),
        borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
        border: Border.all(
          color: const Color(0x2DC9A96E), // rgba(201,169,110,0.18)
        ),
      ),
      child: Stack(
        children: [
          // Stylised map grid (simplified as placeholder)
          const Center(
            child: Icon(
              Icons.map_outlined,
              size: 64,
              color: AppColors.gold,
            ),
          ),
          // Location pins
          ...mapPins.map((pin) {
            final isSelected = pin['id'] == selectedLocationId;
            return Positioned(
              left: (pin['x'] as double) * MediaQuery.of(context).size.width,
              top: (pin['y'] as double) * AppDimensions.mapPlaceholderHeight,
              child: GestureDetector(
                onTap: () => setState(() => selectedLocationId = pin['id'] as int),
                child: Column(
                  children: [
                    Container(
                      width: 20,
                      height: 20,
                      decoration: BoxDecoration(
                        color: isSelected ? AppColors.gold : const Color(0x4DC9A96E),
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
                          width: 2,
                        ),
                        boxShadow: isSelected
                            ? [
                                const BoxShadow(
                                  color: Color(0x99C9A96E), // rgba(201,169,110,0.6)
                                  blurRadius: 8,
                                  spreadRadius: 0,
                                ),
                              ]
                            : null,
                      ),
                      child: Icon(
                        Icons.location_on,
                        size: 9,
                        color: isSelected ? AppColors.bg : AppColors.gold,
                      ),
                    ),
                    Container(
                      width: 1,
                      height: 8,
                      color: const Color(0x80C9A96E), // rgba(201,169,110,0.5)
                    ),
                  ],
                ),
              ),
            );
          }).toList(),
          // Your location
          Positioned(
            left: MediaQuery.of(context).size.width * 0.38,
            top: AppDimensions.mapPlaceholderHeight * 0.5,
            child: Container(
              width: 12,
              height: 12,
              decoration: BoxDecoration(
                color: AppColors.locationBlue,
                shape: BoxShape.circle,
                border: Border.all(
                  color: AppColors.locationBlueBorder,
                  width: 2,
                ),
                boxShadow: AppShadows.locationShadow,
              ),
            ),
          ),
          // Label
          Positioned(
            bottom: AppSpacing.p3,
            right: AppSpacing.p3,
            child: Container(
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p2,
                vertical: AppSpacing.p1,
              ),
              decoration: BoxDecoration(
                color: const Color(0xCC0D0B08), // rgba(13,11,8,0.8)
                borderRadius: BorderRadius.circular(AppRadius.roundedLg),
              ),
              child: Text(
                'LONDON · W1',
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: AppColors.dim,
                  fontSize: AppFonts.text9px,
                  letterSpacing: AppFonts.trackingNormal,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSelectedLocationDetail(Map<String, dynamic> location) {
    final isOpen = location['status'] == 'Open';

    return GlassCard(
      glow: true,
      child: Column(
        children: [
          SizedBox(
            height: AppDimensions.locationDetailImageHeight,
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
                        Color(0xE60D0B08), // rgba(13,11,8,0.9) at 40%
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
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: AppSpacing.p2,
                              vertical: 2,
                            ),
                            decoration: BoxDecoration(
                              color: isOpen
                                  ? AppColors.successGreenBg
                                  : AppColors.errorRedBg,
                              borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                              border: Border.all(
                                color: isOpen
                                    ? AppColors.successGreenBorder
                                    : AppColors.errorRedBorder,
                              ),
                            ),
                            child: Text(
                              (location['status'] as String).toUpperCase(),
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                fontSize: AppFonts.text9px,
                                letterSpacing: AppFonts.trackingWideLabel,
                                color: isOpen
                                    ? AppColors.successGreen
                                    : AppColors.errorRed,
                              ),
                            ),
                          ),
                          const SizedBox(width: AppSpacing.gap2),
                          Text(
                            location['closes'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              color: AppColors.dim,
                              fontSize: AppFonts.text10px,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: AppSpacing.mt1),
                      Text(
                        location['name'] as String,
                        style: TextStyle(
                          fontFamily: AppFonts.serif,
                          color: AppColors.foreground,
                          fontSize: AppFonts.textBase,
                        ),
                      ),
                      const SizedBox(height: AppSpacing.mt0_5),
                      Text(
                        location['address'] as String,
                        style: TextStyle(
                          fontFamily: AppFonts.sans,
                          color: const Color(0x80F0E8D8), // rgba(240,232,216,0.5)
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
          Padding(
            padding: const EdgeInsets.all(AppSpacing.p4),
            child: Column(
              children: [
                Row(
                  children: [
                    _buildDetailItem(Icons.star, '${location['rating']} (${location['reviews']})'),
                    const SizedBox(width: AppSpacing.gap4),
                    _buildDetailItem(Icons.navigation_outlined, location['distance'] as String),
                    const SizedBox(width: AppSpacing.gap4),
                    _buildDetailItem(Icons.phone, 'Call'),
                  ],
                ),
                const SizedBox(height: AppSpacing.gap3),
                Wrap(
                  spacing: AppSpacing.gap2,
                  runSpacing: AppSpacing.gap2,
                  children: (location['tags'] as List<String>).map((tag) {
                    return Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: AppSpacing.p1_5 * 1.5, // px-2.5
                        vertical: AppSpacing.p1,
                      ),
                      decoration: BoxDecoration(
                        color: AppColors.goldLight,
                        borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                        border: Border.all(
                          color: const Color(0x38C9A96E), // rgba(201,169,110,0.22)
                        ),
                      ),
                      child: Text(
                        tag.toUpperCase(),
                        style: TextStyle(
                          fontFamily: AppFonts.mono,
                          fontSize: AppFonts.text9px,
                          letterSpacing: AppFonts.trackingNormal,
                          color: AppColors.gold,
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: AppSpacing.gap3),
                Container(
                  height: 1,
                  color: const Color(0x1FC9A96E), // rgba(201,169,110,0.12)
                ),
                const SizedBox(height: AppSpacing.gap3),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'HEAD CHEF',
                          style: TextStyle(
                            fontFamily: AppFonts.mono,
                            color: AppColors.dim,
                            fontSize: AppFonts.text9px,
                            letterSpacing: AppFonts.trackingNormal,
                          ),
                        ),
                        const SizedBox(height: AppSpacing.mt0_5),
                        Text(
                          location['chef'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.serif,
                            color: AppColors.foreground,
                            fontSize: AppFonts.textSm,
                          ),
                        ),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: AppSpacing.p4,
                        vertical: AppSpacing.p2,
                      ),
                      decoration: BoxDecoration(
                        color: AppColors.gold,
                        borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            'RESERVE',
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              color: AppColors.bg,
                              fontSize: AppFonts.text10px,
                              letterSpacing: AppFonts.trackingNormal,
                            ),
                          ),
                          const SizedBox(width: AppSpacing.gap2),
                          Icon(
                            Icons.chevron_right,
                            size: AppIconSizes.size10,
                            color: AppColors.bg,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDetailItem(IconData icon, String text) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(
          icon,
          size: AppIconSizes.size11,
          color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
        ),
        const SizedBox(width: AppSpacing.gap1_5),
        Text(
          text,
          style: TextStyle(
            fontFamily: AppFonts.mono,
            color: AppColors.dim,
            fontSize: AppFonts.text10px,
          ),
        ),
      ],
    );
  }

  Widget _buildLocationList() {
    return Column(
      children: locations.map((location) {
        final isSelected = location['id'] == selectedLocationId;
        return Padding(
          padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
          child: GlassCard(
            padding: const EdgeInsets.all(AppSpacing.p4),
            decoration: BoxDecoration(
              border: isSelected
                  ? Border.all(
                      color: const Color(0x66C9A96E), // rgba(201,169,110,0.4)
                    )
                  : null,
            ),
            child: Column(
              children: [
                InkWell(
                  onTap: () => setState(() => selectedLocationId = location['id'] as int),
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
                          Icons.location_on_outlined,
                          size: AppIconSizes.size13,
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
                                    location['name'] as String,
                                    style: TextStyle(
                                      fontFamily: AppFonts.serif,
                                      color: AppColors.foreground,
                                      fontSize: AppFonts.textSm,
                                    ),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                                Text(
                                  location['distance'] as String,
                                  style: TextStyle(
                                    fontFamily: AppFonts.mono,
                                    color: AppColors.dim,
                                    fontSize: AppFonts.text10px,
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: AppSpacing.mt0_5),
                            Text(
                              (location['address'] as String).split(',')[0],
                              style: TextStyle(
                                fontFamily: AppFonts.sans,
                                color: AppColors.dim,
                                fontSize: AppFonts.text11px,
                                fontWeight: AppFonts.fontWeightNormal,
                              ),
                            ),
                          ],
                        ),
                      ),
                      Icon(
                        Icons.chevron_right,
                        size: AppIconSizes.size14,
                        color: const Color(0x4DC9A96E), // rgba(201,169,110,0.3)
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: AppSpacing.gap3),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () => _launchDirections(
                      location['lat'] as double,
                      location['lng'] as double,
                    ),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.gold,
                      foregroundColor: AppColors.bg,
                      padding: const EdgeInsets.symmetric(vertical: AppSpacing.p2),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                      ),
                    ),
                    child: Text(
                      'GET DIRECTIONS',
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        fontSize: AppFonts.text10px,
                        letterSpacing: AppFonts.trackingNormal,
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }

  Future<void> _launchDirections(double lat, double lng) async {
    final url = Uri.parse('https://www.google.com/maps/search/?api=1&query=$lat,$lng');
    if (!await launchUrl(url, mode: LaunchMode.externalApplication)) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Could not open maps')),
        );
      }
    }
  }
}
