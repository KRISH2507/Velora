import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';
import '../data/reviews_repository.dart';
import '../../../core/api/api_exception.dart';

class SubmitReviewScreen extends StatefulWidget {
  const SubmitReviewScreen({super.key});

  @override
  State<SubmitReviewScreen> createState() => _SubmitReviewScreenState();
}

class _SubmitReviewScreenState extends State<SubmitReviewScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _commentController = TextEditingController();
  final _repository = ReviewsRepository();

  int _rating = 0;
  bool _isSubmitting = false;
  bool _isSuccess = false;
  String? _errorMessage;

  @override
  void dispose() {
    _nameController.dispose();
    _commentController.dispose();
    super.dispose();
  }

  Future<void> _submitReview() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isSubmitting = true;
      _errorMessage = null;
    });

    try {
      await _repository.submitReview(
        guestName: _nameController.text.trim(),
        rating: _rating,
        comment: _commentController.text.trim(),
      );

      setState(() {
        _isSuccess = true;
        _isSubmitting = false;
      });

      // Clear form after success
      _nameController.clear();
      _commentController.clear();
      setState(() {
        _rating = 0;
      });

      // Show success message
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Review submitted successfully'),
            backgroundColor: AppColors.successGreen,
          ),
        );
      }
    } catch (e) {
      setState(() {
        _isSubmitting = false;
        _errorMessage = e is ApiException ? e.message : 'Failed to submit review';
      });

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(_errorMessage ?? 'Failed to submit review'),
            backgroundColor: AppColors.errorRed,
          ),
        );
      }
    }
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
                Icons.star,
                size: AppIconSizes.size9,
                color: AppColors.gold,
              ),
              const SizedBox(width: AppSpacing.gap1_5),
              const Text('Write Review'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'Share your experience',
          style: TextStyle(
            fontFamily: AppFonts.serif,
            color: AppColors.foreground,
            fontSize: AppFonts.text2xl,
            fontWeight: AppFonts.fontWeightNormal,
          ),
        ),
        const SizedBox(height: AppSpacing.mt1),
        Text(
          'Your feedback helps us refine every detail.',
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
            'Thank you!',
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.foreground,
              fontSize: AppFonts.textXl,
            ),
          ),
          const SizedBox(height: AppSpacing.mt1),
          Text(
            'Your review has been submitted successfully.',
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
              'WRITE ANOTHER REVIEW',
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
          GlassCard(
            padding: const EdgeInsets.all(AppSpacing.p5),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'YOUR NAME',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: AppColors.dim,
                    fontSize: AppFonts.text10px,
                    letterSpacing: AppFonts.trackingNormal,
                  ),
                ),
                const SizedBox(height: AppSpacing.mb2),
                TextFormField(
                  controller: _nameController,
                  style: TextStyle(
                    fontFamily: AppFonts.sans,
                    color: AppColors.foreground,
                    fontSize: AppFonts.textSm,
                  ),
                  decoration: InputDecoration(
                    hintText: 'Enter your name',
                    hintStyle: TextStyle(
                      fontFamily: AppFonts.sans,
                      color: AppColors.dim,
                      fontSize: AppFonts.textSm,
                    ),
                    filled: true,
                    fillColor: const Color(0x0DFFF8EB), // rgba(255,248,230,0.05)
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(AppRadius.roundedXl),
                      borderSide: const BorderSide(
                        color: Color(0x26C9A96E), // rgba(201,169,110,0.15)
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
                Text(
                  'RATING',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: AppColors.dim,
                    fontSize: AppFonts.text10px,
                    letterSpacing: AppFonts.trackingNormal,
                  ),
                ),
                const SizedBox(height: AppSpacing.mb2),
                Row(
                  children: List.generate(5, (index) {
                    final starValue = index + 1;
                    return GestureDetector(
                      onTap: () => setState(() => _rating = starValue),
                      child: Icon(
                        Icons.star,
                        size: AppIconSizes.size28,
                        color: starValue <= _rating ? AppColors.gold : const Color(0x4DC9A96E),
                      ),
                    );
                  }),
                ),
                if (_rating == 0)
                  Padding(
                    padding: const EdgeInsets.only(top: AppSpacing.mt1),
                    child: Text(
                      'Please select a rating',
                      style: TextStyle(
                        fontFamily: AppFonts.sans,
                        color: AppColors.errorRed,
                        fontSize: AppFonts.textXs,
                      ),
                    ),
                  ),
                const SizedBox(height: AppSpacing.mb4),
                Text(
                  'YOUR REVIEW',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    color: AppColors.dim,
                    fontSize: AppFonts.text10px,
                    letterSpacing: AppFonts.trackingNormal,
                  ),
                ),
                const SizedBox(height: AppSpacing.mb2),
                TextFormField(
                  controller: _commentController,
                  maxLines: 5,
                  style: TextStyle(
                    fontFamily: AppFonts.sans,
                    color: AppColors.foreground,
                    fontSize: AppFonts.textSm,
                  ),
                  decoration: InputDecoration(
                    hintText: 'Share your experience (min. 10 characters)',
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
                      return 'Review is required';
                    }
                    if (value.trim().length < 10) {
                      return 'Review must be at least 10 characters';
                    }
                    return null;
                  },
                ),
              ],
            ),
          ),
          const SizedBox(height: AppSpacing.gap5),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _isSubmitting ? null : _submitReview,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.gold,
                foregroundColor: AppColors.bg,
                padding: const EdgeInsets.symmetric(vertical: AppSpacing.p4),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
                ),
                disabledBackgroundColor: const Color(0x4DC9A96E),
              ),
              child: _isSubmitting
                  ? const SizedBox(
                      height: 20,
                      width: 20,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        valueColor: AlwaysStoppedAnimation<Color>(AppColors.bg),
                      ),
                    )
                  : Text(
                      'SUBMIT REVIEW',
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        fontSize: AppFonts.text13px,
                        letterSpacing: AppFonts.trackingWideLabel,
                      ),
                    ),
            ),
          ),
        ],
      ),
    );
  }
}
