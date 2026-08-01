import { NextResponse } from "next/server";

const USERNAME = process.env.NEXT_PUBLIC_GFG_USERNAME || "praveenhumnabade2";
const GFG_API = `https://geeks-for-geeks-stats-api.vercel.app/?raw=y&userName=${USERNAME}`;

interface GFGApiResponse {
  totalProblemsSolved?: number;
  codingScore?: number;
  monthlyScore?: number;
  school?: number;
  basic?: number;
  easy?: number;
  medium?: number;
  hard?: number;
  info?: {
    userName?: string;
    fullName?: string;
    institute?: string;
    instituteRank?: string;
    currentStreak?: string;
    maxStreak?: string;
    languages?: string;
    globalRank?: string;
  };
}

export async function GET() {
  let gfgData: GFGApiResponse = {};
  let apiSuccess = false;

  // Attempt 1: GFG Stats API
  try {
    const res = await fetch(GFG_API, {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: 86400 },
    });
    if (res.ok) {
      const json = await res.json();
      if (json && !json.error) {
        gfgData = json;
        apiSuccess = true;
      }
    }
  } catch (e) {
    console.warn("GFG Stats API failed, trying fallback...", e);
  }

  // Attempt 2: GFG Auth API
  if (!apiSuccess) {
    try {
      const res = await fetch(
        `https://auth.geeksforgeeks.org/user/${USERNAME}/practice/`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            Accept: "application/json, text/html",
          },
          next: { revalidate: 86400 },
        }
      );
      if (res.ok) {
        const text = await res.text();
        // Extract JSON data embedded in page
        const match = text.match(/__NEXT_DATA__\s*=\s*([\s\S]*?)\s*<\/script>/);
        if (match) {
          const pageData = JSON.parse(match[1]);
          const userData = pageData?.props?.pageProps?.userInfo;
          if (userData) {
            gfgData = {
              totalProblemsSolved: userData.total_problems_solved,
              codingScore: userData.score,
              info: {
                userName: USERNAME,
                fullName: userData.handle,
                institute: userData.college || "Parul University",
                instituteRank: String(userData.institution_rank || "N/A"),
                currentStreak: String(userData.current_streak || 0),
                maxStreak: String(userData.max_streak || 0),
              },
            };
            apiSuccess = true;
          }
        }
      }
    } catch (e) {
      console.warn("GFG fallback scraper also failed:", e);
    }
  }

  const info = gfgData.info || {};

  return NextResponse.json({
    success: apiSuccess,
    data: {
      username: USERNAME,
      fullName: info.fullName || "Praveen Humnabade",
      institute: info.institute || "Parul University",
      totalSolved: gfgData.totalProblemsSolved ?? 0,
      codingScore: gfgData.codingScore ?? 0,
      monthlyScore: gfgData.monthlyScore ?? 0,
      instituteRank: info.instituteRank ?? "N/A",
      globalRank: info.globalRank ?? "N/A",
      currentStreak: info.currentStreak ?? "0",
      maxStreak: info.maxStreak ?? "0",
      languages: info.languages ?? "Python, Java, C",
      schoolSolved: gfgData.school ?? 0,
      basicSolved: gfgData.basic ?? 0,
      easySolved: gfgData.easy ?? 0,
      mediumSolved: gfgData.medium ?? 0,
      hardSolved: gfgData.hard ?? 0,
      profileUrl: `https://www.geeksforgeeks.org/profile/${USERNAME}`,
    },
  });
}
