import { NextRequest, NextResponse } from "next/server";
import verifyCollaboratorMiddleware from "./verifyCollaboratorMiddleware";
import authMiddleware from "./authMiddleware";

export interface Middleware {
  (req: NextRequest, res: NextResponse): Promise<{ res: NextResponse, stop: boolean}>;
}

export const middlewareList: Middleware[] = [
    authMiddleware,
    verifyCollaboratorMiddleware
];


