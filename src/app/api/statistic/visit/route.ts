import { inscreaseCollaboratorVisitStat } from "@/actions/collaborator.action";
import { NextRequest, NextResponse } from "next/server";

type Payload = {
    uidCode: string
}

export async function POST(req: NextRequest) {
    try {
        const reqBody: Payload =  await req.json();

        await inscreaseCollaboratorVisitStat(reqBody.uidCode);

        return NextResponse.json({}, {status: 200})
    } catch(e) {
        console.error(e)
        return NextResponse.json({}, {status: 400})
    }
}

