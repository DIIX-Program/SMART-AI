import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET - Lấy CV công khai theo slug
export async function GET(
    request: NextRequest,
    { params }: { params: { slug: string } }
) {
    try {
        const cv = await prisma.cV.findFirst({
            where: {
                id: params.slug,
                isPublic: true
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
            }
        });

        if (!cv) {
            return NextResponse.json(
                { message: "CV không tồn tại hoặc không được chia sẻ công khai" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            cv: {
                id: cv.id,
                title: cv.title,
                content: cv.content,
                createdAt: cv.createdAt,
                updatedAt: cv.updatedAt,
                user: cv.user
            }
        });
    } catch (error) {
        console.error("Get public CV error:", error);
        return NextResponse.json(
            { message: "Đã xảy ra lỗi khi lấy CV" },
            { status: 500 }
        );
    }
}
