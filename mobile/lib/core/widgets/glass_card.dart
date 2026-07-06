import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class GlassCard extends StatelessWidget {
  final Widget child;
  final bool glow;
  final EdgeInsetsGeometry? padding;
  final EdgeInsetsGeometry? margin;
  final double? width;
  final double? height;
  final BoxDecoration? decoration;

  const GlassCard({
    super.key,
    required this.child,
    this.glow = false,
    this.padding,
    this.margin,
    this.width,
    this.height,
    this.decoration,
  });

  @override
  Widget build(BuildContext context) {
    final defaultDecoration = BoxDecoration(
      color: AppColors.surface,
      borderRadius: BorderRadius.circular(AppRadius.rounded2xl),
      border: Border.all(color: AppColors.goldBorder),
      boxShadow: glow ? AppShadows.glassGlowShadow : AppShadows.glassShadow,
    );

    return Container(
      width: width,
      height: height,
      margin: margin,
      padding: padding,
      decoration: decoration ?? defaultDecoration,
      child: Stack(
        children: [
          // Top highlight line
          Positioned(
            top: 0,
            left: 24,
            right: 24,
            child: Container(
              height: 1,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    Colors.transparent,
                    AppColors.gold.withOpacity(0.5),
                    AppColors.gold.withOpacity(0.5),
                    Colors.transparent,
                  ],
                  stops: const [0.0, 0.4, 0.6, 1.0],
                ),
              ),
            ),
          ),
          child,
        ],
      ),
    );
  }
}

class GoldPill extends StatelessWidget {
  final Widget child;

  const GoldPill({
    super.key,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 2),
      decoration: BoxDecoration(
        color: AppColors.goldLight,
        border: Border.all(color: const Color(0x4DC9A96E)), // rgba(201,169,110,0.3)
        borderRadius: BorderRadius.circular(AppRadius.roundedFull),
      ),
      child: DefaultTextStyle(
        style: TextStyle(
          fontFamily: AppFonts.mono,
          fontSize: AppFonts.textXs,
          letterSpacing: AppFonts.trackingWideButton,
          color: AppColors.gold,
          fontWeight: AppFonts.fontWeightMedium,
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            child,
          ],
        ),
      ),
    );
  }
}
