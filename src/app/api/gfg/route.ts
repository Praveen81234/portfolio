import { NextResponse } from 'next/server';

const extract = (html: string, key: string): number => {
  const m = html.match(new RegExp(`${key}[^0-9]+(\\d+)`));
  return m ? parseInt(m[1], 10) : 0;
};

export const revalidate = 86400;

export async function GET() {
  const username = process.env.NEXT_PUBLIC_GFG_USERNAME || 'praveenhumnabade2';

  try {
    const res = await fetch(`https://www.geeksforgeeks.org/profile/${username}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      next: { revalidate: 86400 }, // cache 24h
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const html = await res.text();

    const totalProblemsSolved = extract(html, 'total_problems_solved');
    const codingScore        = extract(html, '"score"');
    const monthlyScore       = extract(html, 'monthly_score');
    const instituteRank      = extract(html, 'institute_rank');
    const currentStreak      = extract(html, 'pod_solved_current_streak"');
    const maxStreak          = extract(html, 'pod_solved_longest_streak');

    return NextResponse.json({
      userName: username,
      profileUrl: `https://www.geeksforgeeks.org/profile/${username}`,
      totalProblemsSolved,
      codingScore,
      monthlyScore,
      instituteRank,
      currentStreak,
      maxStreak,
    }, {
      headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600' },
    });
  } catch {
    // fallback — return zeros so UI still renders
    return NextResponse.json({
      userName: username,
      profileUrl: `https://www.geeksforgeeks.org/profile/${username}`,
      totalProblemsSolved: 0,
      codingScore: 0,
      monthlyScore: 0,
      instituteRank: 0,
      currentStreak: 0,
      maxStreak: 0,
      _fallback: true,
    });
  }
}
