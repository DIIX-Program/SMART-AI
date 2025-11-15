import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET - Lấy danh sách CV công khai
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const search = searchParams.get('search') || '';
        const category = searchParams.get('category') || '';

        const skip = (page - 1) * limit;

        // Tạo điều kiện tìm kiếm
        const where: any = {
            isPublic: true
        };

        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { content: { path: ['personalInfo', 'fullName'], string_contains: search } }
            ];
        }

        // Lấy CV công khai
        const [cvs, total] = await Promise.all([
            prisma.cV.findMany({
                where,
                skip,
                take: limit,
                orderBy: { updatedAt: 'desc' },
                include: {
                    user: {
                        select: {
                            name: true,
                            email: true
                        }
                    }
                }
            }),
            prisma.cV.count({ where })
        ]);

        // Format dữ liệu trả về
        const formattedCVs = cvs.map(cv => ({
            id: cv.id,
            title: cv.title,
            summary: (cv.content as any)?.summary || '',
            personalInfo: (cv.content as any)?.personalInfo || {},
            createdAt: cv.createdAt,
            updatedAt: cv.updatedAt,
            user: cv.user
        }));

        return NextResponse.json({
            cvs: formattedCVs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error("Get public CVs error:", error);
        return NextResponse.json(
            { message: "Đã xảy ra lỗi khi lấy danh sách CV công khai" },
            { status: 500 }
        );
    }
}
