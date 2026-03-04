import { NextResponse } from "next/server";

export async function POST(request) {
    let Data = await request.json()
    console.log(Data)
    return NextResponse.json({success: true, Data})
}
