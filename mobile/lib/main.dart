import 'package:flutter/material.dart';
import 'core/theme/app_theme.dart';
import 'core/widgets/root_layout.dart';
import 'core/router/app_router.dart';
import 'features/home/presentation/home_screen.dart';
import 'features/menu/presentation/menu_screen.dart';
import 'features/reserve/presentation/reserve_screen.dart';
import 'features/saved/presentation/saved_screen.dart';
import 'features/profile/presentation/profile_screen.dart';
import 'features/locations/presentation/locations_screen.dart';
import 'features/reviews/presentation/reviews_screen.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  int _currentIndex = 0;

  final _screens = [
    const HomeScreen(),
    const MenuScreen(),
    const ReserveScreen(),
    const SavedScreen(),
    const ProfileScreen(),
  ];

  void _onNavigate(int index) {
    setState(() {
      _currentIndex = index;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Velora',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        fontFamily: AppFonts.sans,
        scaffoldBackgroundColor: AppColors.bg,
        colorScheme: ColorScheme.dark(
          primary: AppColors.gold,
          background: AppColors.bg,
          surface: AppColors.surface,
        ),
      ),
      home: RootLayout(
        currentIndex: _currentIndex,
        onNavigate: _onNavigate,
        child: _screens[_currentIndex],
      ),
      onGenerateRoute: AppRouter.generateRoute,
    );
  }
}
