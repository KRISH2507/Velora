import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class ReserveScreen extends StatefulWidget {
  const ReserveScreen({super.key});

  @override
  State<ReserveScreen> createState() => _ReserveScreenState();
}

class _ReserveScreenState extends State<ReserveScreen> {
  int selectedGuests = 2;
  String selectedTime = '20:30';
  int selectedDate = 12;

  final times = ['18:00', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  List<Map<String, dynamic>> get dates {
    final dates = <Map<String, dynamic>>[];
    for (int i = 0; i < 7; i++) {
      final date = DateTime(2025, 6, 10 + i);
      dates.add({
        'day': date.weekday == DateTime.monday
            ? 'MON'
            : date.weekday == DateTime.tuesday
                ? 'TUE'
                : date.weekday == DateTime.wednesday
                    ? 'WED'
                    : date.weekday == DateTime.thursday
                        ? 'THU'
                        : date.weekday == DateTime.friday
                            ? 'FRI'
                            : date.weekday == DateTime.saturday
                                ? 'SAT'
                                : 'SUN',
        'date': date.day,
      });
    }
    return dates;
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        _buildDateSelector(),
        const SizedBox(height: AppSpacing.gap5),
        _buildGuestsSelector(),
        const SizedBox(height: AppSpacing.gap5),
        _buildTimeSelector(),
        const SizedBox(height: AppSpacing.gap5),
        _buildConfirmButton(),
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
                Icons.calendar_today_outlined,
                size: AppIconSizes.size9,
                color: AppColors.gold,
              ),
              const SizedBox(width: AppSpacing.gap1_5),
              const Text('Reserve'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'Secure your table',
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

  Widget _buildDateSelector() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p4),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'SELECT DATE · JULY 2025',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
              fontSize: AppFonts.textXs,
              letterSpacing: AppFonts.trackingWideLabel,
            ),
          ),
          const SizedBox(height: AppSpacing.mb3),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: dates.map((dateData) {
                final isSelected = selectedDate == dateData['date'];
                return Padding(
                  padding: const EdgeInsets.only(right: AppSpacing.gap2),
                  child: InkWell(
                    onTap: () => setState(() => selectedDate = dateData['date'] as int),
                    borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                    child: Container(
                      constraints: const BoxConstraints(minWidth: AppDimensions.dateButtonMinWidth),
                      padding: const EdgeInsets.symmetric(
                        horizontal: AppSpacing.p3,
                        vertical: AppSpacing.p2,
                      ),
                      decoration: BoxDecoration(
                        color: isSelected ? AppColors.gold : const Color(0x0DFFF8EB), // rgba(255,248,230,0.05)
                        borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                        border: Border.all(
                          color: isSelected
                              ? Colors.transparent
                              : const Color(0x26C9A96E), // rgba(201,169,110,0.15)
                        ),
                      ),
                      child: Column(
                        children: [
                          Text(
                            dateData['day'] as String,
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              fontSize: AppFonts.text9px,
                              letterSpacing: AppFonts.trackingNormal,
                              color: isSelected ? AppColors.bg : const Color(0x66F0E8D8), // rgba(240,232,216,0.4)
                            ),
                          ),
                          const SizedBox(height: AppSpacing.gap1),
                          Text(
                            '${dateData['date']}',
                            style: TextStyle(
                              color: isSelected ? AppColors.bg : AppColors.foreground,
                              fontWeight: AppFonts.fontWeightMedium,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                );
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildGuestsSelector() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p4),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'GUESTS',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
              fontSize: AppFonts.textXs,
              letterSpacing: AppFonts.trackingWideLabel,
            ),
          ),
          const SizedBox(height: AppSpacing.mb3),
          Wrap(
            spacing: AppSpacing.gap2,
            runSpacing: AppSpacing.gap2,
            children: List.generate(8, (index) {
              final n = index + 1;
              final isSelected = selectedGuests == n;
              return InkWell(
                onTap: () => setState(() => selectedGuests = n),
                borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                child: Container(
                  width: AppDimensions.guestButtonSize,
                  height: AppDimensions.guestButtonSize,
                  decoration: BoxDecoration(
                    color: isSelected ? AppColors.gold : const Color(0x0DFFF8EB), // rgba(255,248,230,0.05)
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: isSelected
                          ? Colors.transparent
                          : const Color(0x26C9A96E), // rgba(201,169,110,0.15)
                    ),
                  ),
                  child: Center(
                    child: Text(
                      '$n',
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        fontSize: AppFonts.text13px,
                        color: isSelected ? AppColors.bg : const Color(0x8CF0E8D8), // rgba(240,232,216,0.55)
                      ),
                    ),
                  ),
                ),
              );
            }),
          ),
        ],
      ),
    );
  }

  Widget _buildTimeSelector() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p4),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'TIME',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: const Color(0xB3C9A96E), // rgba(201,169,110,0.7)
              fontSize: AppFonts.textXs,
              letterSpacing: AppFonts.trackingWideLabel,
            ),
          ),
          const SizedBox(height: AppSpacing.mb3),
          Wrap(
            spacing: AppSpacing.gap2,
            runSpacing: AppSpacing.gap2,
            children: times.map((time) {
              final isSelected = selectedTime == time;
              return InkWell(
                onTap: () => setState(() => selectedTime = time),
                borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: AppSpacing.p4,
                    vertical: AppSpacing.p2,
                  ),
                  decoration: BoxDecoration(
                    color: isSelected ? AppColors.gold : const Color(0x0DFFF8EB), // rgba(255,248,230,0.05)
                    borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                    border: Border.all(
                      color: isSelected
                          ? Colors.transparent
                          : const Color(0x26C9A96E), // rgba(201,169,110,0.15)
                    ),
                  ),
                  child: Text(
                    time,
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      fontSize: AppFonts.textXs,
                      letterSpacing: AppFonts.trackingTight,
                      color: isSelected ? AppColors.bg : const Color(0x8CF0E8D8), // rgba(240,232,216,0.55)
                    ),
                  ),
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }

  Widget _buildConfirmButton() {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(vertical: AppSpacing.p4),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [AppColors.gold, Color(0xFFB8924F)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
        boxShadow: AppShadows.buttonShadow,
      ),
      child: Text(
        'CONFIRM RESERVATION · ${selectedGuests} GUEST${selectedGuests > 1 ? 'S' : ''}',
        textAlign: TextAlign.center,
        style: TextStyle(
          fontFamily: AppFonts.mono,
          color: AppColors.bg,
          fontSize: AppFonts.text13px,
          letterSpacing: AppFonts.trackingWideLabel,
        ),
      ),
    );
  }
}
