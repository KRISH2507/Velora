import '../../../core/api/api_client.dart';

class ReservationsRepository {
  final ApiClient _client;
  ReservationsRepository({ApiClient? client}) : _client = client ?? ApiClient();

  Future<Map<String, dynamic>> submitReservation({
    required String guestName,
    required String phone,
    String? email,
    required String date,
    required String time,
    required int partySize,
    String? specialRequests,
  }) async {
    final response = await _client.post('/reservations/guest', {
      'guestName': guestName,
      'phone': phone,
      'email': email,
      'date': date,
      'time': time,
      'partySize': partySize,
      'specialRequests': specialRequests,
    });
    return response;
  }

  Future<Map<String, dynamic>?> lookupReservation({
    required String id,
    required String phone,
  }) async {
    try {
      final response = await _client.get('/reservations/lookup?id=$id&phone=$phone');
      return response;
    } catch (e) {
      return null;
    }
  }

  Future<void> cancelReservation({
    required String id,
    required String phone,
  }) async {
    await _client.delete('/reservations/guest/$id?phone=$phone');
  }
}
