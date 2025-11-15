import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Chưa đăng nhập" },
        { status: 401 }
      );
    }

    const cvData = await request.json();
    
    if (!cvData.personalInfo?.fullName || !cvData.personalInfo?.email) {
      return NextResponse.json(
        { message: "Vui lòng điền đầy đủ thông tin cá nhân" },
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

    // Tạo title từ tên và vị trí công việc
    const title = `${cvData.personalInfo.fullName} - ${cvData.jobTitle || 'CV'}`;

    const cv = await prisma.cV.create({
      data: {
        title,
        content: cvData,
        isPublic: false,
        userId: user.id,
      },
    });

    return NextResponse.json({ 
      message: "CV đã được lưu thành công!",
      cv 
    }, { status: 201 });
  } catch (error) {
    console.error("Save CV error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi khi lưu CV" },
      { status: 500 }
    );
  }
}
