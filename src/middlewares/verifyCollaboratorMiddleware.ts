import { NextRequest, NextResponse } from "next/server";

const baseUrl = "http://localhost:3000"

export default async function verifyCollaboratorMiddleware(
    req: NextRequest,
    res: NextResponse
): Promise<{ res: NextResponse, stop: boolean }> {
    const cookieValue = req.cookies.get("X-COLLABORATOR")?.value;
    const uidCode = req.nextUrl.searchParams.get("collab");

    if (!uidCode || cookieValue || uidCode === cookieValue) {
        return { res: res, stop: false };
    }

    await fetch(baseUrl + "/api/statistic/visit", {
        method: "POST",
        body: JSON.stringify({
            uidCode: uidCode
        }),
    });

    const date = new Date();
    date.setDate(date.getDate() + 1);

    res.cookies.set({
        name: "X-COLLABORATOR",
        value: uidCode,
        expires: date
    })

    return { res: res, stop: false };
}
