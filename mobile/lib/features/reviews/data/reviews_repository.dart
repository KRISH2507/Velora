import '../../../core/api/api_client.dart';

class ReviewsRepository {
  final ApiClient _client;
  ReviewsRepository({ApiClient? client}) : _client = client ?? ApiClient();

  Future<void> submitReview({
    required String guestName,
    required int rating,
    required String comment,
  }) async {
    await _client.post('/reviews/public', {
      'guestName': guestName,
      'rating': rating,
      'comment': comment,
    });
  }
}
