import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.projectId || !body?.format) {
    return NextResponse.json({ error: "projectId and format are required" }, { status: 400 });
  }

  return NextResponse.json({
    status: "ready",
    projectId: body.projectId,
    format: body.format,
    url: `/exports/${body.projectId}.${body.format}`
  });
}
