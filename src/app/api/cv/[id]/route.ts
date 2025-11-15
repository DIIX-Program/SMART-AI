import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET - Lấy CV theo ID
export async function GET(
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

    return NextResponse.json({ cv });
  } catch (error) {
    console.error("Get CV error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi" },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật CV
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

    const { title, content, isPublic } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { message: "Vui lòng điền đầy đủ thông tin" },
        { status: 400 }
      );
    }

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
      data: {
        title,
        content,
        isPublic: isPublic ?? cv.isPublic,
      },
    });

    return NextResponse.json({ cv: updatedCV });
  } catch (error) {
    console.error("Update CV error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi" },
      { status: 500 }
    );
  }
}

// DELETE - Xóa CV
export async function DELETE(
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

    await prisma.cV.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "CV đã được xóa thành công" });
  } catch (error) {
    console.error("Delete CV error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi" },
      { status: 500 }
    );
  }
}