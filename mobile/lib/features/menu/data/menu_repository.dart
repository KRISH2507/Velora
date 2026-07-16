import '../../../core/api/api_client.dart';
import '../../../core/api/api_exception.dart';

class MenuRepository {
  final ApiClient _client;
  MenuRepository({ApiClient? client}) : _client = client ?? ApiClient();

  Future<List<Map<String, dynamic>>> fetchMenu() async {
    final response = await _client.get('/menu/public');
    final items = response['data'];

    if (items is! List) {
      throw ApiException('Unexpected menu response');
    }

    return items
        .whereType<Map>()
        .map((item) => Map<String, dynamic>.from(item))
        .toList();
  }
}
