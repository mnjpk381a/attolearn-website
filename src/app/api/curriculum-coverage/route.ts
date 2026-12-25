import { NextResponse } from "next/server";

const apiBase = (process.env.ATTOLEARN_GUEST_API_BASE ??
  "https://al.attolearn.com/api/attolearn/public/sample-session").replace(/\/$/, "");

type ApiEnvelope<T> = { success?: boolean; data?: T };
type GuestSkill = { name?: string; description?: string; questionCount?: number };
type GuestTopic = { name?: string; free?: boolean; skills?: GuestSkill[] };
type GuestSubject = { subjectId?: string; name?: string };
type GuestGrade = { name?: string; code?: string; subjects?: GuestSubject[] };
type GuestCurriculum = { curriculumId?: string; name?: string; available?: boolean; grades?: GuestGrade[] };

async function readGuest<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBase}/${path}`, {
    headers: { "x-attolearn-guest-renderer": "learner-web-v1" },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error("Guest catalogue request failed");
  const body = await response.json() as ApiEnvelope<T>;
  if (body.success !== true || !body.data) throw new Error("Invalid guest catalogue response");
  return body.data;
}

async function australianCurriculum(): Promise<GuestCurriculum | null> {
  const data = await readGuest<{ curricula?: GuestCurriculum[] }>("options");
  return (data.curricula ?? []).find(item =>
    item.available === true &&
    typeof item.curriculumId === "string" &&
    /australian curriculum/i.test(item.name ?? "") &&
    /v\s*9/i.test(item.name ?? ""),
  ) ?? null;
}

function yearNumber(grade: GuestGrade): number | null {
  const name = grade.name ?? "";
  const match = name.match(/(?:year|grade)\s*(\d{1,2})/i);
  if (match) return Number(match[1]);
  if (/^(foundation|kindergarten|prep|reception|fy)$/i.test(name) || grade.code === "FY") return 0;
  return null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") ?? "options";
  if (mode !== "options" && mode !== "guest") return NextResponse.json({ error: "Invalid mode" }, { status: 400 });

  try {
    const curriculum = await australianCurriculum();
    if (!curriculum) return NextResponse.json({ error: "No verified Australian guest catalogue" }, { status: 503 });
    if (mode === "options") {
      return NextResponse.json({ curriculum: { id: curriculum.curriculumId, name: curriculum.name } });
    }

    const subject = url.searchParams.get("subject");
    const curriculumId = url.searchParams.get("curriculumId");
    if (curriculumId !== curriculum.curriculumId || !["Mathematics", "English", "Science"].includes(subject ?? "")) {
      return NextResponse.json({ error: "Invalid curriculum or subject" }, { status: 400 });
    }

    const matchingGrades = (curriculum.grades ?? []).map(grade => ({
      year: yearNumber(grade),
      subject: (grade.subjects ?? []).find(item => item.name === subject),
    })).filter((item): item is { year: number; subject: GuestSubject } =>
      item.year !== null && item.year >= 0 && item.year <= 10 && Boolean(item.subject?.subjectId),
    );

    const results = await Promise.allSettled(matchingGrades.map(async ({ year, subject: entry }) => {
      const data = await readGuest<{ topics?: GuestTopic[] }>(`subjects/${encodeURIComponent(entry.subjectId!)}/topics`);
      const topics = (data.topics ?? []).filter(topic => topic.free === true).map(topic => ({
        name: topic.name ?? "Topic",
        subtopics: (topic.skills ?? []).filter(skill => Number(skill.questionCount) > 0)
          .map(skill => skill.name ?? skill.description ?? "Practice activity"),
      })).filter(topic => topic.subtopics.length > 0);
      return { year, playable: topics.length > 0, topics };
    }));
    if (results.length > 0 && results.every(result => result.status === "rejected")) {
      throw new Error("Guest topics are unavailable");
    }
    return NextResponse.json({
      years: results.filter((result): result is PromiseFulfilledResult<{ year: number; playable: boolean; topics: { name: string; subtopics: string[] }[] }> => result.status === "fulfilled")
        .map(result => result.value),
      incomplete: results.some(result => result.status === "rejected"),
    });
  } catch {
    return NextResponse.json({ error: "Guest catalogue is temporarily unavailable" }, { status: 502 });
  }
}
