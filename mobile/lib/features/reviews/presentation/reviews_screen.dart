import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/widgets/glass_card.dart';

class ReviewsScreen extends StatefulWidget {
  const ReviewsScreen({super.key});

  @override
  State<ReviewsScreen> createState() => _ReviewsScreenState();
}

class _ReviewsScreenState extends State<ReviewsScreen> {
  String filter = 'all';
  final Set<int> helpfulClicked = <int>{};
  int? expandedReview;

  final reviews = [
    {
      'id': 1,
      'author': 'James H.',
      'avatar': 'JH',
      'rating': 5,
      'date': '28 Jun 2025',
      'title': 'Transcendent in every sense',
      'body': "From the amuse-bouche to the mignardises, not a single moment felt considered. The wagyu course alone was worth the journey — the truffle demi-glace was impossibly refined. Marcus's wine pairing was extraordinary. We will return for every anniversary henceforth.",
      'dish': 'Tasting Menu',
      'location': 'Mayfair',
      'helpful': 24,
      'verified': true,
    },
    {
      'id': 2,
      'author': 'Camille D.',
      'avatar': 'CD',
      'rating': 5,
      'date': '19 Jun 2025',
      'title': 'The Garden Room is a world of its own',
      'body': "Velora has perfected the art of quiet luxury. The space breathes — there's no other way to describe it. Chef Voss's soufflé timing was flawless and the service had this wonderful quality of anticipating without intruding. The cheese trolley was a revelation.",
      'dish': 'À la Carte',
      'location': 'Mayfair',
      'helpful': 19,
      'verified': true,
    },
    {
      'id': 3,
      'author': 'Oliver T.',
      'avatar': 'OT',
      'rating': 5,
      'date': '12 Jun 2025',
      'title': 'Two stars, earned twice over',
      'body': "I have dined at many Michelin restaurants across Europe and Velora stands comfortably among the finest. The cured sea bass was ethereal. What I appreciated most was the pacing — unhurried, intuitive, calibrated to our mood. Sommelier Marcus is a genuine artist.",
      'dish': 'Tasting Menu',
      'location': 'Knightsbridge',
      'helpful': 31,
      'verified': true,
    },
    {
      'id': 4,
      'author': 'Sophia R.',
      'avatar': 'SR',
      'rating': 4,
      'date': '4 Jun 2025',
      'title': 'Near perfection — minor slip on timing',
      'body': "The food is extraordinary — the millefeuille was the best dessert I have eaten this year. Service was warm and knowledgeable. My only note is that the third course arrived slightly rushed on a quiet Tuesday. That aside, we left genuinely moved by the experience.",
      'dish': 'Tasting Menu',
      'location': 'City',
      'helpful': 12,
      'verified': true,
    },
    {
      'id': 5,
      'author': 'Benedict W.',
      'avatar': 'BW',
      'rating': 5,
      'date': '28 May 2025',
      'title': 'Impeccable from start to finish',
      'body': "We celebrated a promotion dinner for six. Velora accommodated us in the Salon Privé and the private dining experience exceeded every expectation. The dry-aged duck was a triumph. Isabelle's dessert trolley caused a genuine moment of silence at our table.",
      'dish': 'Private Dining',
      'location': 'Mayfair',
      'helpful': 18,
      'verified': true,
    },
  ];

  final summary = {
    'overall': 4.9,
    'total': 312,
    'breakdown': [
      {'label': 'Food', 'score': 4.9},
      {'label': 'Service', 'score': 4.9},
      {'label': 'Ambience', 'score': 4.8},
      {'label': 'Value', 'score': 4.5},
    ],
    'distribution': [
      {'stars': 5, 'pct': 87},
      {'stars': 4, 'pct': 10},
      {'stars': 3, 'pct': 2},
      {'stars': 2, 'pct': 1},
      {'stars': 1, 'pct': 0},
    ],
  };

  @override
  Widget build(BuildContext context) {
    final filteredReviews = filter == 'all'
        ? reviews
        : reviews.where((r) => r['rating'] == int.parse(filter)).toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: AppSpacing.gap5),
        _buildHeader(),
        const SizedBox(height: AppSpacing.gap5),
        _buildSummaryCard(),
        const SizedBox(height: AppSpacing.gap5),
        _buildFilterPills(),
        const SizedBox(height: AppSpacing.gap5),
        ...filteredReviews.map((review) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gap3),
            child: _buildReviewCard(review),
          );
        }),
        const SizedBox(height: AppSpacing.gap5),
        _buildWriteReviewCTA(),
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
              const Text('Reviews'),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.mt2),
        Text(
          'What guests say',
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

  Widget _buildSummaryCard() {
    return GlassCard(
      glow: true,
      padding: const EdgeInsets.all(AppSpacing.p5),
      child: Column(
        children: [
          Row(
            children: [
              Column(
                children: [
                  Text(
                    '${summary['overall']}',
                    style: TextStyle(
                      fontFamily: AppFonts.serif,
                      color: AppColors.foreground,
                      fontSize: 48,
                      fontWeight: AppFonts.fontWeightNormal,
                      height: AppFonts.leadingNone,
                    ),
                  ),
                  const SizedBox(height: AppSpacing.mt1),
                  Row(
                    children: List.generate(5, (index) {
                      return Icon(
                        Icons.star,
                        size: AppIconSizes.size11,
                        color: AppColors.gold,
                      );
                    }),
                  ),
                  const SizedBox(height: AppSpacing.mt1),
                  Text(
                    '${summary['total']} reviews',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: AppColors.dim,
                      fontSize: AppFonts.text10px,
                    ),
                  ),
                ],
              ),
              const SizedBox(width: AppSpacing.gap5),
              Expanded(
                child: Column(
                  children: (summary['distribution'] as List).map((dist) {
                    return Padding(
                      padding: const EdgeInsets.only(bottom: AppSpacing.gap1_5),
                      child: Row(
                        children: [
                          SizedBox(
                            width: 8,
                            child: Text(
                              '${dist['stars']}',
                              textAlign: TextAlign.right,
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                color: AppColors.dim,
                                fontSize: AppFonts.text9px,
                              ),
                            ),
                          ),
                          const SizedBox(width: AppSpacing.gap2),
                          Expanded(
                            child: Container(
                              height: 6,
                              decoration: BoxDecoration(
                                color: const Color(0x14FFF8EB), // rgba(255,248,230,0.08)
                                borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                              ),
                              child: FractionallySizedBox(
                                widthFactor: (dist['pct'] as int) / 100,
                                alignment: Alignment.centerLeft,
                                child: Container(
                                  decoration: BoxDecoration(
                                    gradient: const LinearGradient(
                                      colors: [AppColors.gold, Color(0xFFE8C98A)],
                                    ),
                                    borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(width: AppSpacing.gap2),
                          SizedBox(
                            width: 24,
                            child: Text(
                              '${dist['pct']}%',
                              style: TextStyle(
                                fontFamily: AppFonts.mono,
                                color: AppColors.dim,
                                fontSize: AppFonts.text9px,
                              ),
                            ),
                          ),
                        ],
                      ),
                    );
                  }).toList(),
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.mt4),
          Container(
            height: 1,
            color: const Color(0x1FC9A96E), // rgba(201,169,110,0.12)
          ),
          const SizedBox(height: AppSpacing.mt4),
          Row(
            children: (summary['breakdown'] as List).map((item) {
              return Expanded(
                child: Column(
                  children: [
                    Text(
                      '${item['score']}',
                      style: TextStyle(
                        fontFamily: AppFonts.serif,
                        color: AppColors.foreground,
                        fontSize: AppFonts.textBase,
                      ),
                    ),
                    const SizedBox(height: AppSpacing.mt0_5),
                    Text(
                      (item['label'] as String).toUpperCase(),
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        color: AppColors.dim,
                        fontSize: AppFonts.text9px,
                        letterSpacing: AppFonts.trackingNormal,
                      ),
                    ),
                  ],
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterPills() {
    final filters = ['all', '5', '4', '3'];

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: filters.map((f) {
          final isActive = filter == f;
          return Padding(
            padding: const EdgeInsets.only(right: AppSpacing.gap2),
            child: InkWell(
              onTap: () => setState(() => filter = f),
              borderRadius: BorderRadius.circular(AppRadius.roundedFull),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: AppSpacing.p4,
                  vertical: AppSpacing.p2,
                ),
                decoration: BoxDecoration(
                  color: isActive ? AppColors.gold : AppColors.goldLight,
                  borderRadius: BorderRadius.circular(AppRadius.roundedFull),
                  border: Border.all(
                    color: isActive
                        ? Colors.transparent
                        : const Color(0x40C9A96E), // rgba(201,169,110,0.25)
                  ),
                ),
                child: Text(
                  f == 'all' ? 'ALL' : '$f ★',
                  style: TextStyle(
                    fontFamily: AppFonts.mono,
                    letterSpacing: AppFonts.trackingNormal,
                    color: isActive ? AppColors.bg : AppColors.gold,
                    fontSize: AppFonts.textXs,
                  ),
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildReviewCard(Map<String, dynamic> review) {
    final isExpanded = expandedReview == review['id'];
    final bodyPreview = (review['body'] as String).length > 140 && !isExpanded
        ? (review['body'] as String).substring(0, 140) + '…'
        : review['body'] as String;

    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p5),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: AppDimensions.reviewAvatar,
                height: AppDimensions.reviewAvatar,
                decoration: BoxDecoration(
                  color: AppColors.goldLight,
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: const Color(0x4DC9A96E), // rgba(201,169,110,0.3)
                  ),
                ),
                child: Center(
                  child: Text(
                    review['avatar'] as String,
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: AppColors.gold,
                      fontSize: AppFonts.text11px,
                      fontWeight: AppFonts.fontWeightMedium,
                    ),
                  ),
                ),
              ),
              const SizedBox(width: AppSpacing.gap3),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          review['author'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.serif,
                            color: AppColors.foreground,
                            fontSize: AppFonts.textSm,
                          ),
                        ),
                        Text(
                          review['date'] as String,
                          style: TextStyle(
                            fontFamily: AppFonts.mono,
                            color: AppColors.dim,
                            fontSize: AppFonts.text9px,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: AppSpacing.mt0_5),
                    Row(
                      children: [
                        ...List.generate(review['rating'] as int, (index) {
                          return Icon(
                            Icons.star,
                            size: AppIconSizes.size10,
                            color: AppColors.gold,
                          );
                        }),
                        if (review['verified'] as bool) ...[
                          const SizedBox(width: AppSpacing.gap2),
                          Text(
                            '✓ VERIFIED',
                            style: TextStyle(
                              fontFamily: AppFonts.mono,
                              color: const Color(0xB374C474), // rgba(74,180,74,0.7)
                              fontSize: AppFonts.text9px,
                              letterSpacing: AppFonts.trackingNormal,
                            ),
                          ),
                        ],
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.mb3),
          Row(
            children: [
              _buildTag(review['dish'] as String),
              const SizedBox(width: AppSpacing.gap2),
              _buildTag(review['location'] as String),
            ],
          ),
          const SizedBox(height: AppSpacing.mb3),
          Text(
            review['title'] as String,
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.foreground,
              fontSize: AppFonts.textSm,
              fontWeight: AppFonts.fontWeightMedium,
            ),
          ),
          const SizedBox(height: AppSpacing.mb2),
          Text(
            bodyPreview,
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.dim,
              fontSize: AppFonts.textXs,
              fontWeight: AppFonts.fontWeightNormal,
              height: AppFonts.leadingRelaxed,
            ),
          ),
          if ((review['body'] as String).length > 140)
            InkWell(
              onTap: () => setState(() {
                expandedReview = isExpanded ? null : review['id'] as int;
              }),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    isExpanded ? 'SHOW LESS' : 'READ MORE',
                    style: TextStyle(
                      fontFamily: AppFonts.mono,
                      color: const Color(0x99C9A96E), // rgba(201,169,110,0.6)
                      fontSize: AppFonts.text10px,
                      letterSpacing: AppFonts.trackingNormal,
                    ),
                  ),
                  const SizedBox(width: AppSpacing.gap1),
                  Icon(
                    Icons.expand_more,
                    size: AppIconSizes.size10,
                    color: const Color(0x99C9A96E),
                  ),
                ],
              ),
            ),
          const SizedBox(height: AppSpacing.mt3),
          Container(
            height: 1,
            color: const Color(0x1AC9A96E), // rgba(201,169,110,0.1)
          ),
          const SizedBox(height: AppSpacing.mt3),
          Row(
            children: [
              InkWell(
                onTap: () => setState(() {
                  if (helpfulClicked.contains(review['id'] as int)) {
                    helpfulClicked.remove(review['id'] as int);
                  } else {
                    helpfulClicked.add(review['id'] as int);
                  }
                }),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(
                      Icons.thumb_up_outlined,
                      size: AppIconSizes.size11,
                      color: helpfulClicked.contains(review['id'] as int)
                          ? AppColors.gold
                          : AppColors.dim,
                    ),
                    const SizedBox(width: AppSpacing.gap1_5),
                    Text(
                      'HELPFUL · ${review['helpful'] + (helpfulClicked.contains(review['id'] as int) ? 1 : 0)}',
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        color: helpfulClicked.contains(review['id'] as int)
                            ? AppColors.gold
                            : AppColors.dim,
                        fontSize: AppFonts.text10px,
                        letterSpacing: AppFonts.trackingNormal,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: AppSpacing.gap4),
              InkWell(
                onTap: () {},
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(
                      Icons.chat_bubble_outline,
                      size: AppIconSizes.size11,
                      color: AppColors.dim,
                    ),
                    const SizedBox(width: AppSpacing.gap1_5),
                    Text(
                      'REPLY',
                      style: TextStyle(
                        fontFamily: AppFonts.mono,
                        color: AppColors.dim,
                        fontSize: AppFonts.text10px,
                        letterSpacing: AppFonts.trackingNormal,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildTag(String text) {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.p1_5 * 1.5,
        vertical: 2,
      ),
      decoration: BoxDecoration(
        color: const Color(0x14C9A96E), // rgba(201,169,110,0.08)
        borderRadius: BorderRadius.circular(AppRadius.roundedFull),
        border: Border.all(
          color: const Color(0x26C9A96E), // rgba(201,169,110,0.15)
        ),
      ),
      child: Text(
        text.toUpperCase(),
        style: TextStyle(
          fontFamily: AppFonts.mono,
          color: const Color(0xA6C9A96E), // rgba(201,169,110,0.65)
          fontSize: AppFonts.text9px,
          letterSpacing: AppFonts.trackingNormal,
        ),
      ),
    );
  }

  Widget _buildWriteReviewCTA() {
    return GlassCard(
      padding: const EdgeInsets.all(AppSpacing.p5),
      child: Column(
        children: [
          Text(
            'Dined with us recently?',
            style: TextStyle(
              fontFamily: AppFonts.serif,
              color: AppColors.foreground,
              fontSize: AppFonts.textBase,
              fontStyle: FontStyle.italic,
            ),
          ),
          const SizedBox(height: AppSpacing.mb1),
          Text(
            'Share your experience and help us refine every detail.',
            style: TextStyle(
              fontFamily: AppFonts.sans,
              color: AppColors.dim,
              fontSize: AppFonts.textXs,
              fontWeight: AppFonts.fontWeightNormal,
            ),
          ),
          const SizedBox(height: AppSpacing.mb4),
          InkWell(
            onTap: () => Navigator.pushNamed(context, '/reviews/submit'),
            borderRadius: BorderRadius.circular(AppRadius.roundedXl),
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.p6,
                vertical: AppSpacing.p3,
              ),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [AppColors.gold, Color(0xFFB8924F)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(AppRadius.roundedXl),
              ),
              child: Text(
                'WRITE A REVIEW',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontFamily: AppFonts.mono,
                  color: AppColors.bg,
                  fontSize: AppFonts.text12px,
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
