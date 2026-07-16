import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';
import '../data/reservations_repository.dart';
import '../../../core/api/api_exception.dart';

class ReserveScreen extends StatefulWidget {
  const ReserveScreen({super.key});

  @override
  State<ReserveScreen> createState() => _ReserveScreenState();
}

class _ReserveScreenState extends State<ReserveScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _phoneController = TextEditingController();
  final _emailController = TextEditingController();
  final _specialRequestsController = TextEditingController();
  final _repository = ReservationsRepository();

  int selectedGuests = 2;
  String selectedTime = '20:30';
  int selectedDate = 12;

  final times = ['18:00', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  bool _isSubmitting = false;
  bool _isSuccess = false;
  String? _confirmationCode;
  String? _errorMessage;

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _specialRequestsController.dispose();
    super.dispose();
  }

  Future<void> _submitReservation() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isSubmitting = true;
      _errorMessage = null;
    });

    try {
      final date = DateTime(2025, 6, selectedDate);
      final dateStr = '${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';

      final response = await _repository.submitReservation(
        guestName: _nameController.text.trim(),
        phone: _phoneController.text.trim(),
        email: _emailController.text.trim().isEmpty ? null : _emailController.text.trim(),
        date: dateStr,
        time: selectedTime,
        partySize: selectedGuests,
        specialRequests: _specialRequestsController.text.trim().isEmpty ? null : _specialRequestsController.text.trim(),
      );

      setState(() {
        _isSuccess = true;
        _isSubmitting = false;
        _confirmationCode = response['id'] as String;
      });

      // Clear form after success
      _nameController.clear();
      _phoneController.clear();
      _emailController.clear();
      _specialRequestsController.clear();

      // Show success message
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Reservation confirmed'),
            backgroundColor: AppColors.successGreen,
          ),
        );
      }
    } catch (e) {
      setState(() {
        _isSubmitting = false;
        _errorMessage = e is ApiException ? e.message : 'Failed to create reservation';
      });

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(_errorMessage ?? 'Failed to create reservation'),
            backgroundColor: AppColors.errorRed,
          ),
        );
      }
    }
  }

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
        if (_isSuccess) _buildSuccessState() else _buildForm(),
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

  Widget _buildSuccessState() {
    return GlassCard(
      glow: true,
      padding: const EdgeInsets.all(AppSpacing.p10),
      child: Column(
        children: [
          Icon(
            Icons.check_circle,
            size: AppIconSizes.size32,
            color: AppColors.successGreen,
          ),
          const SizedBox(height: AppSpacing.gap3),
          Text(
            'Reservation Confirmed!',
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.foreground,
              fontSize: AppFonts.textXl,
            ),
          ),
          const SizedBox(height: AppSpacing.mt1),
          Text(
            'Confirmation Code',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: AppColors.gold,
              fontSize: AppFonts.textXs,
              letterSpacing: AppFonts.trackingWideLabel,
            ),
          ),
          const SizedBox(height: AppSpacing.mt1),
          Text(
            _confirmationCode ?? '',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: AppColors.foreground,
              fontSize: AppFonts.textLg,
              fontWeight: AppFonts.fontWeightMedium,
            ),
          ),
          const SizedBox(height: AppSpacing.mt3),
          Text(
            'Save this code — you\'ll need it with your phone number to view or cancel your reservation.',
            textAlign: TextAlign.center,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.dim,
              fontSize: AppFonts.textSm,
              fontWeight: AppFonts.fontWeightNormal,
            ),
          ),
          const SizedBox(height: AppSpacing.mt4),
          ElevatedButton(
            onPressed: () => setState(() => _isSuccess = false),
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
              'BOOK ANOTHER',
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

  Widget _buildForm() {
    return Form(
      key: _formKey,
      child: Column(
        children: [
          _buildContactInfoCard(),
          const SizedBox(height: AppSpacing.gap5),
          _buildDateSelector(),
          const SizedBox(height: AppSpacing.gap5),
          _buildGuestsSelector(),
          const SizedBox(height: AppSpacing.gap5),
          _buildTimeSelector(),
          const SizedBox(height: AppSpacing.gap5),
          _buildConfirmButton(),
        ],
      ),
    );
  }

  Widget _buildContactInfoCard() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p5),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'CONTACT INFORMATION',
            style: TextStyle(
              fontFamily: AppFonts.mono,
              color: AppColors.dim,
              fontSize: AppFonts.text10px,
              letterSpacing: AppFonts.trackingNormal,
            ),
          ),
          const SizedBox(height: AppSpacing.mb3),
          TextFormField(
            controller: _nameController,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.foreground,
              fontSize: AppFonts.textSm,
            ),
            decoration: InputDecoration(
              labelText: 'Guest Name',
              labelStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textXs,
              ),
              hintText: 'Enter your name',
              hintStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textSm,
              ),
              filled: true,
              fillColor: const Color(0x0DFFF8EB),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: AppColors.gold,
                ),
              ),
              contentPadding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p4,
                vertical: AppSpacing.p3,
              ),
            ),
            validator: (value) {
              if (value == null || value.trim().isEmpty) {
                return 'Name is required';
              }
              return null;
            },
          ),
          const SizedBox(height: AppSpacing.mb4),
          TextFormField(
            controller: _phoneController,
            keyboardType: TextInputType.phone,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.foreground,
              fontSize: AppFonts.textSm,
            ),
            decoration: InputDecoration(
              labelText: 'Phone Number',
              labelStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textXs,
              ),
              hintText: 'Enter your phone number',
              hintStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textSm,
              ),
              filled: true,
              fillColor: const Color(0x0DFFF8EB),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: AppColors.gold,
                ),
              ),
              contentPadding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p4,
                vertical: AppSpacing.p3,
              ),
            ),
            validator: (value) {
              if (value == null || value.trim().isEmpty) {
                return 'Phone number is required';
              }
              return null;
            },
          ),
          const SizedBox(height: AppSpacing.mb4),
          TextFormField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.foreground,
              fontSize: AppFonts.textSm,
            ),
            decoration: InputDecoration(
              labelText: 'Email (Optional)',
              labelStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textXs,
              ),
              hintText: 'Enter your email',
              hintStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textSm,
              ),
              filled: true,
              fillColor: const Color(0x0DFFF8EB),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: AppColors.gold,
                ),
              ),
              contentPadding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p4,
                vertical: AppSpacing.p3,
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.mb4),
          TextFormField(
            controller: _specialRequestsController,
            maxLines: 3,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.foreground,
              fontSize: AppFonts.textSm,
            ),
            decoration: InputDecoration(
              labelText: 'Special Requests (Optional)',
              labelStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textXs,
              ),
              hintText: 'Any dietary restrictions or preferences?',
              hintStyle: TextStyle(
                fontFamily: AppFonts.sans,
                color: AppColors.dim,
                fontSize: AppFonts.textSm,
              ),
              filled: true,
              fillColor: const Color(0x0DFFF8EB),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: Color(0x26C9A96E),
                ),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                borderSide: const BorderSide(
                  color: AppColors.gold,
                ),
              ),
              contentPadding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p4,
                vertical: AppSpacing.p3,
              ),
            ),
          ),
        ],
      ),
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
    return InkWell(
      onTap: _isSubmitting ? null : _submitReservation,
      borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
      child: Container(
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
        child: _isSubmitting
            ? const SizedBox(
                height: 20,
                width: 20,
                child: Center(
                  child: CircularProgressIndicator(
                    strokeWidth: 2,
                    valueColor: AlwaysStoppedAnimation<Color>(AppColors.bg),
                  ),
                ),
              )
            : Text(
                'CONFIRM RESERVATION · ${selectedGuests} GUEST${selectedGuests > 1 ? 'S' : ''}',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: AppColors.bg,
                  fontSize: AppFonts.text13px,
                  letterSpacing: AppFonts.trackingWideLabel,
                ),
              ),
      ),
    );
  }
}
