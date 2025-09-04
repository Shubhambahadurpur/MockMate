import { aj } from "@/lib/arcjet";
import { currentUser } from "@clerk/nextjs/server";
import axios from "axios";
import ImageKit from "imagekit";
import { NextRequest, NextResponse } from "next/server";

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT as string
});

export async function POST(req: NextRequest) {
    try {
        const user = await currentUser();
        const formData = await req.formData();
        const file = formData.get('file') as File;

        const byte = await file.arrayBuffer();
        const buffer = Buffer.from(byte);

        const decision = await aj.protect(req, { userId: user?.emailAddresses[0]?.emailAddress ?? '', requested: 5 });

        if (decision.isDenied()) {
            return NextResponse.json( { error: "Too Many Requests", reason: decision.reason }, { status: 429 }, );
        }

        const uploadPdf = await imagekit.upload({
            file: buffer,
            fileName: Date.now().toString() + ".pdf",
            isPublished: true
        })
        const result = await axios.post('http://localhost:5678/webhook/generate-interview-question', { resume: uploadPdf.url })

        return NextResponse.json({ interviewResult: result.data, resumeUrl: uploadPdf.url }, { status: 200 })

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}