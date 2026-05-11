import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    status: "queued",
    message: "Connect this route to your preferred image AI provider for production background removal."
  });
}
