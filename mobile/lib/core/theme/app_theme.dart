import 'package:flutter/material.dart';

// Design tokens extracted from DESIGN_TOKENS.md
// All values are literal from React source - no approximations

class AppColors {
  // Theme Colors (from theme.css)
  static const Color background = Color(0xFF0D0B08);
  static const Color foreground = Color(0xFFF0E8D8);
  static const Color card = Color(0x0BFFF8EB); // rgba(255, 248, 235, 0.07)
  static const Color cardForeground = Color(0xFFF0E8D8);
  static const Color popover = Color(0xFF1A1710);
  static const Color popoverForeground = Color(0xFFF0E8D8);
  static const Color primary = Color(0xFFC9A96E);
  static const Color primaryForeground = Color(0xFF0D0B08);
  static const Color secondary = Color(0x1EC9A96E); // rgba(201, 169, 110, 0.12)
  static const Color secondaryForeground = Color(0xFFC9A96E);
  static const Color muted = Color(0x0AFFF8EB); // rgba(255, 248, 235, 0.06)
  static const Color mutedForeground = Color(0x73F0E8D8); // rgba(240, 232, 216, 0.45)
  static const Color accent = Color(0xFFC9A96E);
  static const Color accentForeground = Color(0xFF0D0B08);
  static const Color destructive = Color(0xFF9B3B3B);
  static const Color destructiveForeground = Color(0xFFF0E8D8);
  static const Color border = Color(0x2DC9A96E); // rgba(201, 169, 110, 0.18)
  static const Color input = Color(0x0AFFF8EB); // rgba(255, 248, 235, 0.06)
  static const Color inputBackground = Color(0x0AFFF8EB); // rgba(255, 248, 235, 0.06)
  static const Color switchBackground = Color(0x33FFF8EB); // rgba(255, 248, 235, 0.2)
  static const Color ring = Color(0x66C9A96E); // rgba(201, 169, 110, 0.4)

  // Additional Theme Constants (from theme.ts)
  static const Color gold = Color(0xFFC9A96E);
  static const Color goldLight = Color(0x21C9A96E); // rgba(201, 169, 110, 0.13)
  static const Color goldBorder = Color(0x38C9A96E); // rgba(201, 169, 110, 0.22)
  static const Color surface = Color(0x0EFFF8EB); // rgba(255, 248, 230, 0.055)
  static const Color dim = Color(0x6BF0E8D8); // rgba(240, 232, 216, 0.42)
  static const Color bg = Color(0xFF0D0B08);

  // Status Colors
  static const Color successGreen = Color(0xFF74C474);
  static const Color successGreenBg = Color(0x334AB44E); // rgba(74, 180, 74, 0.2)
  static const Color successGreenBorder = Color(0x4D4AB44E); // rgba(74, 180, 74, 0.3)
  static const Color errorRed = Color(0xFFC97070);
  static const Color errorRedBg = Color(0x339B3B3B); // rgba(155, 59, 59, 0.2)
  static const Color errorRedBorder = Color(0x4D9B3B3B); // rgba(155, 59, 59, 0.3)
  static const Color locationBlue = Color(0xFF4A9EFF);
  static const Color locationBlueBorder = Color(0x664A9EFF); // rgba(74, 158, 255, 0.4)
}

class AppFonts {
  // Font Families
  static const String serif = 'Playfair Display';
  static const String sans = 'DM Sans';
  static const String mono = 'DM Mono';

  // Font Sizes (from theme.css)
  static const double text2xl = 24.0;
  static const double textXl = 20.0;
  static const double textLg = 18.0;
  static const double textBase = 16.0;
  static const double textSm = 14.0;
  static const double textXs = 12.0;
  static const double text8px = 8.0;
  static const double text9px = 9.0;
  static const double text10px = 10.0;
  static const double text11px = 11.0;
  static const double text12px = 12.0;
  static const double text13px = 13.0;

  // Font Weights
  static const FontWeight fontWeightNormal = FontWeight.w300;
  static const FontWeight fontWeightNormalDark = FontWeight.w400;
  static const FontWeight fontWeightMedium = FontWeight.w500;

  // Letter Spacing (from inline styles)
  static const double trackingWidest = 0.2;
  static const double trackingWide = 0.14;
  static const double trackingWider = 0.13;
  static const double trackingWideButton = 0.12;
  static const double trackingWideLabel = 0.1;
  static const double trackingWideTab = 0.08;
  static const double trackingNormal = 0.06;
  static const double trackingTight = 0.05;

  // Line Heights
  static const double leadingTight = 1.25;
  static const double leadingSnug = 1.375;
  static const double leadingRelaxed = 1.625;
  static const double leadingNone = 1.0;
  static const double leadingDefault = 1.5;
}

class AppSpacing {
  // Padding
  static const double p0 = 0.0;
  static const double p0_5 = 2.0;
  static const double p1 = 4.0;
  static const double p1_5 = 6.0;
  static const double p2 = 8.0;
  static const double p3 = 12.0;
  static const double p4 = 16.0;
  static const double p5 = 20.0;
  static const double p6 = 24.0;
  static const double p10 = 40.0;

  // Gap
  static const double gap0_5 = 2.0;
  static const double gap1 = 4.0;
  static const double gap1_5 = 6.0;
  static const double gap2 = 8.0;
  static const double gap3 = 12.0;
  static const double gap4 = 16.0;
  static const double gap5 = 20.0;
  static const double gap6 = 24.0;

  // Margin
  static const double mt0_5 = 2.0;
  static const double mt1 = 4.0;
  static const double mt2 = 8.0;
  static const double mt3 = 12.0;
  static const double mt4 = 16.0;
  static const double mt5 = 20.0;
  static const double mb0_5 = 2.0;
  static const double mb1 = 4.0;
  static const double mb1_5 = 6.0;
  static const double mb2 = 8.0;
  static const double mb3 = 12.0;
  static const double mb4 = 16.0;
  static const double pb1 = 4.0;
  static const double pb2 = 8.0;
  static const double pb4 = 16.0;
  static const double pt0_5 = 2.0;
  static const double pt5 = 20.0;
}

class AppRadius {
  // Radius Values (from theme.css)
  static const double radiusSm = 12.0;
  static const double radiusMd = 14.0;
  static const double radiusLg = 16.0;
  static const double radiusXl = 20.0;

  // Specific Component Radii
  static const double roundedXl = 12.0;
  static const double rounded2xl = 16.0;
  static const double rounded3xl = 24.0;
  static const double roundedLg = 8.0;
  static const double roundedFull = 9999.0;
}

class AppShadows {
  // Glass Card Shadow (from theme.ts)
  static const List<BoxShadow> glassShadow = [
    BoxShadow(
      color: Color(0x66000000), // rgba(0,0,0,0.4)
      offset: Offset(0, 8),
      blurRadius: 32,
      spreadRadius: 0,
    ),
  ];

  static const List<BoxShadow> glassGlowShadow = [
    BoxShadow(
      color: Color(0x73000000), // rgba(0,0,0,0.45)
      offset: Offset(0, 8),
      blurRadius: 48,
      spreadRadius: 0,
    ),
    BoxShadow(
      color: Color(0x0FC9A96E), // rgba(201,169,110,0.06)
      offset: Offset(0, 0),
      blurRadius: 60,
      spreadRadius: 0,
    ),
  ];

  // Button Shadow
  static const List<BoxShadow> buttonShadow = [
    BoxShadow(
      color: Color(0x40C9A96E), // rgba(201,169,110,0.25)
      offset: Offset(0, 8),
      blurRadius: 32,
      spreadRadius: 0,
    ),
  ];

  // Location Pin Shadow
  static const List<BoxShadow> locationShadow = [
    BoxShadow(
      color: Color(0x804A9EFF), // rgba(74,158,255,0.5)
      offset: Offset(0, 0),
      blurRadius: 12,
      spreadRadius: 0,
    ),
  ];
}

class AppDimensions {
  // Specific Dimensions
  static const double heroImageHeight = 260.0;
  static const double reservationIconBox = 48.0;
  static const double dishThumbnail = 64.0;
  static const double dishIconBadge = 20.0;
  static const double mapPlaceholderHeight = 180.0;
  static const double locationDetailImageHeight = 112.0;
  static const double locationListIconBox = 32.0;
  static const double avatarSize = 64.0;
  static const double avatarBadge = 20.0;
  static const double menuIconBox = 28.0;
  static const double dessertImageHeight = 128.0;
  static const double reviewAvatar = 36.0;
  static const double dateButtonMinWidth = 48.0;
  static const double guestButtonSize = 36.0;
  static const double savedImageHeight = 112.0;
  static const double heartButtonSize = 32.0;
  static const double navIconSize = 18.0;
  static const double notificationBellSize = 36.0;
  static const double notificationDotSize = 6.0;

  // Layout
  static const double maxContentWidth = 384.0; // max-w-sm
  static const double pageHorizontalPadding = 16.0; // px-4
  static const double pageTopPadding = 20.0; // pt-5
  static const double pageBottomPadding = 8.0; // pb-2
}

class AppIconSizes {
  static const double size9 = 9.0;
  static const double size10 = 10.0;
  static const double size11 = 11.0;
  static const double size12 = 12.0;
  static const double size13 = 13.0;
  static const double size14 = 14.0;
  static const double size15 = 15.0;
  static const double size18 = 18.0;
  static const double size20 = 20.0;
  static const double size28 = 28.0;
  static const double size32 = 32.0;
}

class AppStrokeWidths {
  static const double stroke1 = 1.0;
  static const double stroke1_2 = 1.2;
  static const double stroke1_4 = 1.4;
  static const double stroke1_8 = 1.8;
}

class AppZIndex {
  static const int background = 0;
  static const int content = 10;
  static const int topBar = 40;
  static const int bottomNav = 50;
}
