import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// PUT - Toggle trạng thái public của CV
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json(
                { message: "Chưa đăng nhập" },
                { status: 401 }
            );
        }

        const { isPublic } = await request.json();

        const cv = await prisma.cV.findFirst({
            where: {
                id: params.id,
                user: {
                    email: session.user.email
                }
            }
        });

        if (!cv) {
            return NextResponse.json(
                { message: "Không tìm thấy CV" },
                { status: 404 }
            );
        }

        const updatedCV = await prisma.cV.update({
            where: { id: params.id },
            data: { isPublic: isPublic ?? !cv.isPublic },
        });

        return NextResponse.json({
            cv: updatedCV,
            message: updatedCV.isPublic
                ? "CV đã được chia sẻ công khai"
                : "CV đã được ẩn khỏi công khai"
        });
    } catch (error) {
        console.error("Toggle public CV error:", error);
        return NextResponse.json(
            { message: "Đã xảy ra lỗi khi cập nhật trạng thái CV" },
            { status: 500 }
        );
    }
}
