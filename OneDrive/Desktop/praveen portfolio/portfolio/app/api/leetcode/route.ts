import { NextResponse } from "next/server";

const LEETCODE_API = "https://leetcode.com/graphql";
const USERNAME = process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "Praveen_humnabade";

const queries = {
  userProfile: `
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
        userCalendar {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
      allQuestionsCount {
        difficulty
        count
      }
    }
  `,
  recentSubmissions: `
    query getRecentSubmissions($username: String!, $limit: Int!) {
      recentSubmissionList(username: $username, limit: $limit) {
        title
        titleSlug
        timestamp
        statusDisplay
        lang
      }
    }
  `,
  contestInfo: `
    query getUserContestRanking($username: String!) {
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
        totalParticipants
        topPercentage
      }
    }
  `,
};

async function fetchGraphQL(query: string, variables: object) {
  const response = await fetch(LEETCODE_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Referer": "https://leetcode.com",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 86400 },
  });
  if (!response.ok) throw new Error(`LeetCode API error: ${response.status}`);
  return response.json();
}

export async function GET() {
  try {
    const [profileData, recentData, contestData] = await Promise.allSettled([
      fetchGraphQL(queries.userProfile, { username: USERNAME }),
      fetchGraphQL(queries.recentSubmissions, { username: USERNAME, limit: 5 }),
      fetchGraphQL(queries.contestInfo, { username: USERNAME }),
    ]);

    const profile = profileData.status === "fulfilled" ? profileData.value?.data : null;
    const recent = recentData.status === "fulfilled" ? recentData.value?.data : null;
    const contest = contestData.status === "fulfilled" ? contestData.value?.data : null;

    const user = profile?.matchedUser;
    const submitStats = user?.submitStats?.acSubmissionNum || [];

    const totalSolved = submitStats.find((s: { difficulty: string }) => s.difficulty === "All")?.count ?? 0;
    const easySolved = submitStats.find((s: { difficulty: string }) => s.difficulty === "Easy")?.count ?? 0;
    const mediumSolved = submitStats.find((s: { difficulty: string }) => s.difficulty === "Medium")?.count ?? 0;
    const hardSolved = submitStats.find((s: { difficulty: string }) => s.difficulty === "Hard")?.count ?? 0;

    const allQ = profile?.allQuestionsCount || [];
    const totalEasy = allQ.find((q: { difficulty: string }) => q.difficulty === "Easy")?.count ?? 0;
    const totalMedium = allQ.find((q: { difficulty: string }) => q.difficulty === "Medium")?.count ?? 0;
    const totalHard = allQ.find((q: { difficulty: string }) => q.difficulty === "Hard")?.count ?? 0;

    const recentSubmissions = recent?.recentSubmissionList ?? [];
    const contestInfo = contest?.userContestRanking;

    return NextResponse.json({
      success: true,
      data: {
        username: USERNAME,
        totalSolved,
        easySolved,
        mediumSolved,
        hardSolved,
        totalEasy,
        totalMedium,
        totalHard,
        ranking: user?.profile?.ranking ?? 0,
        streak: user?.userCalendar?.streak ?? 0,
        totalActiveDays: user?.userCalendar?.totalActiveDays ?? 0,
        submissionCalendar: user?.userCalendar?.submissionCalendar ?? "{}",
        contestRating: Math.round(contestInfo?.rating ?? 0),
        contestCount: contestInfo?.attendedContestsCount ?? 0,
        contestGlobalRank: contestInfo?.globalRanking ?? 0,
        topPercentage: contestInfo?.topPercentage ?? 0,
        recentSubmissions: recentSubmissions.slice(0, 5),
        profileUrl: `https://leetcode.com/${USERNAME}`,
      },
    });
  } catch (error) {
    console.error("LeetCode API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch LeetCode data",
        data: null,
      },
      { status: 500 }
    );
  }
}
