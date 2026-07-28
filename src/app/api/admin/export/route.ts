import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "data", "bmw-check.json");
  const raw = readFileSync(filePath, "utf-8");
  return new NextResponse(raw, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="bmw-check-export.json"',
    },
  });
}
