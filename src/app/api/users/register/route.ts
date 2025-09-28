import { createResponse } from "@/core/domain/standardResponse";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  // Example: registration success
  const response = createResponse(
    "2000",
    "Berhasil mengirim kode OTP",
    { id: "1", email: body.email, name: body.name }
  );
  return NextResponse.json(response);
}