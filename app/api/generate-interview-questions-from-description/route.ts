import { aj } from "@/lib/arcjet";
import { currentUser } from "@clerk/nextjs/server";
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const user = await currentUser();
        const decision = await aj.protect(req, { userId: user?.emailAddresses[0]?.emailAddress ?? '', requested: 5 });

        if (decision.isDenied()) {
            return NextResponse.json(
                { error: "Too Many Requests", reason: decision.reason },
                { status: 429 },
            );
        }
        const result = await axios.post('http://localhost:5678/webhook/generate-interview-question', { ...body })
        return NextResponse.json({ interviewResult: result.data, resumeUrl: null }, { status: 200 })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}