import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET - Lấy danh sách CV của user
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Chưa đăng nhập" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        cvs: {
          orderBy: { updatedAt: 'desc' }
        }
      }
    });

    if (!user) {
      return NextResponse.json(
        { message: "Không tìm thấy người dùng" },
        { status: 404 }
      );
    }

    return NextResponse.json({ cvs: user.cvs });
  } catch (error) {
    console.error("Get CVs error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi" },
      { status: 500 }
    );
  }
}

// POST - Tạo CV mới
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Chưa đăng nhập" },
        { status: 401 }
      );
    }

    const { title, content, isPublic = false } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { message: "Vui lòng điền đầy đủ thông tin" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json(
        { message: "Không tìm thấy người dùng" },
        { status: 404 }
      );
    }

    const cv = await prisma.cV.create({
      data: {
        title,
        content,
        isPublic,
        userId: user.id,
      },
    });

    return NextResponse.json({ cv }, { status: 201 });
  } catch (error) {
    console.error("Create CV error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi" },
      { status: 500 }
    );
  }
}
