import { NextResponse } from 'next/server';

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

const query = `
query getUserProfile($username: String!) {
  matchedUser(username: $username) {
    username
    submitStats: submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
        submissions
      }
    }
    profile {
      ranking
      reputation
      starRating
    }
    languageProblemCount {
      languageName
      problemsSolved
    }
  }
  userContestRanking(username: $username) {
    attendedContestsCount
    rating
    globalRanking
    totalParticipants
    topPercentage
  }
  recentAcSubmissionList(username: $username, limit: 5) {
    title
    titleSlug
    timestamp
    lang
  }
  allQuestionsCount {
    difficulty
    count
  }
}`;


export const revalidate = 86400;

export async function GET() {
  const username = process.env.NEXT_PUBLIC_LEETCODE_USERNAME || 'Praveen_humnabade';

  try {
    const res = await fetch(
      LEETCODE_GRAPHQL,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Referer: 'https://leetcode.com',
          'User-Agent': 'Mozilla/5.0',
        },
        body: JSON.stringify({ query, variables: { username } }),
        next: { revalidate: 86400 },
      }
    );

    const json = await res.json();
    const user = json?.data?.matchedUser;
    const contest = json?.data?.userContestRanking;
    const recent = json?.data?.recentAcSubmissionList || [];
    const allQ = json?.data?.allQuestionsCount || [];

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const acStats = user.submitStats?.acSubmissionNum || [];
    const getCount = (diff: string) =>
      acStats.find((s: { difficulty: string }) => s.difficulty === diff)?.count || 0;
    const getTotal = (diff: string) =>
      allQ.find((q: { difficulty: string }) => q.difficulty === diff)?.count || 0;

    const totalSolved = getCount('All');
    const easySolved = getCount('Easy');
    const mediumSolved = getCount('Medium');
    const hardSolved = getCount('Hard');

    const allSubmissions = acStats.find((s: { difficulty: string }) => s.difficulty === 'All');
    const acceptanceRate =
      allSubmissions && allSubmissions.submissions > 0
        ? Math.round((allSubmissions.count / allSubmissions.submissions) * 100)
        : 0;

    const data = {
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      totalQuestions: getTotal('All'),
      easyTotal: getTotal('Easy'),
      mediumTotal: getTotal('Medium'),
      hardTotal: getTotal('Hard'),
      acceptanceRate,
      ranking: user.profile?.ranking || 0,
      reputation: user.profile?.reputation || 0,
      contestRating: Math.round(contest?.rating || 0),
      contestsAttended: contest?.attendedContestsCount || 0,
      globalRanking: contest?.globalRanking || 0,
      topPercentage: contest?.topPercentage || 0,
      recentSubmissions: recent.map((s: { title: string; titleSlug: string; timestamp: string; lang: string }) => ({
        title: s.title,
        titleSlug: s.titleSlug,
        timestamp: s.timestamp,
        statusDisplay: 'Accepted',
        lang: s.lang,
      })),
      languages: (user.languageProblemCount || [])
        .sort((a: { problemsSolved: number }, b: { problemsSolved: number }) => b.problemsSolved - a.problemsSolved)
        .slice(0, 5),
    };

    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600' },
    });
  } catch (err) {
    console.error('LeetCode API error:', err);
    return NextResponse.json({ error: 'Failed to fetch LeetCode data' }, { status: 500 });
  }
}
