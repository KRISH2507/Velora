import 'package:flutter/material.dart';
import '../../features/home/presentation/home_screen.dart';
import '../../features/menu/presentation/menu_screen.dart';
import '../../features/reserve/presentation/reserve_screen.dart';
import '../../features/saved/presentation/saved_screen.dart';
import '../../features/profile/presentation/profile_screen.dart';
import '../../features/locations/presentation/locations_screen.dart';
import '../../features/reviews/presentation/reviews_screen.dart';
import '../../features/reviews/presentation/submit_review_screen.dart';

class AppRouter {
  static Route<dynamic> generateRoute(RouteSettings settings) {
    switch (settings.name) {
      case '/':
        return MaterialPageRoute(
          builder: (_) => const HomeScreen(),
        );
      case '/menu':
        return MaterialPageRoute(
          builder: (_) => const MenuScreen(),
        );
      case '/reserve':
        return MaterialPageRoute(
          builder: (_) => const ReserveScreen(),
        );
      case '/saved':
        return MaterialPageRoute(
          builder: (_) => const SavedScreen(),
        );
      case '/profile':
        return MaterialPageRoute(
          builder: (_) => const ProfileScreen(),
        );
      case '/locations':
        return MaterialPageRoute(
          builder: (_) => const LocationsScreen(),
        );
      case '/reviews':
        return MaterialPageRoute(
          builder: (_) => const ReviewsScreen(),
        );
      case '/reviews/submit':
        return MaterialPageRoute(
          builder: (_) => const SubmitReviewScreen(),
        );
      default:
        return MaterialPageRoute(
          builder: (_) => const HomeScreen(),
        );
    }
  }
}
