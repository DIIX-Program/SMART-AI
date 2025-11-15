import { NextRequest, NextResponse } from "next/server";

// Danh sách templates CV có sẵn (giống như trong route.ts)
const templates = [
  {
    id: 1,
    name: "Template Cổ điển",
    description: "Thiết kế đơn giản, chuyên nghiệp phù hợp với mọi ngành nghề",
    preview: "/templates/classic-preview.jpg",
    category: "Professional",
    color: "blue",
    layout: "single-column",
    structure: {
      sections: ["header", "summary", "experience", "education", "skills", "achievements"],
      order: ["header", "summary", "experience", "education", "skills", "achievements"]
    }
  },
  {
    id: 2,
    name: "Template Hiện đại",
    description: "Thiết kế năng động với màu sắc tươi sáng, phù hợp với ngành công nghệ",
    preview: "/templates/modern-preview.jpg",
    category: "Creative",
    color: "purple",
    layout: "two-column",
    structure: {
      sections: ["header", "summary", "experience", "education", "skills", "achievements"],
      order: ["header", "summary", "experience", "education", "skills", "achievements"]
    }
  },
  {
    id: 3,
    name: "Template Minimalist",
    description: "Thiết kế tối giản, tập trung vào nội dung",
    preview: "/templates/minimalist-preview.jpg",
    category: "Minimal",
    color: "gray",
    layout: "single-column",
    structure: {
      sections: ["header", "summary", "experience", "education", "skills"],
      order: ["header", "summary", "experience", "education", "skills"]
    }
  },
  {
    id: 4,
    name: "Template Executive",
    description: "Thiết kế sang trọng cho các vị trí quản lý cấp cao",
    preview: "/templates/executive-preview.jpg",
    category: "Executive",
    color: "dark",
    layout: "two-column",
    structure: {
      sections: ["header", "summary", "experience", "education", "skills", "achievements", "certifications"],
      order: ["header", "summary", "experience", "education", "skills", "achievements", "certifications"]
    }
  },
  {
    id: 5,
    name: "Template Creative",
    description: "Thiết kế sáng tạo cho các ngành nghệ thuật và thiết kế",
    preview: "/templates/creative-preview.jpg",
    category: "Creative",
    color: "green",
    layout: "creative",
    structure: {
      sections: ["header", "summary", "experience", "education", "skills", "portfolio", "achievements"],
      order: ["header", "summary", "experience", "education", "skills", "portfolio", "achievements"]
    }
  },
  {
    id: 6,
    name: "Template Academic",
    description: "Thiết kế phù hợp cho các vị trí nghiên cứu và học thuật",
    preview: "/templates/academic-preview.jpg",
    category: "Academic",
    color: "navy",
    layout: "single-column",
    structure: {
      sections: ["header", "summary", "education", "experience", "publications", "research", "skills"],
      order: ["header", "summary", "education", "experience", "publications", "research", "skills"]
    }
  }
];

// GET - Lấy template theo ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const templateId = parseInt(params.id);
    
    if (isNaN(templateId)) {
      return NextResponse.json(
        { message: "ID template không hợp lệ" },
        { status: 400 }
      );
    }

    const template = templates.find(t => t.id === templateId);

    if (!template) {
      return NextResponse.json(
        { message: "Không tìm thấy template" },
        { status: 404 }
      );
    }

    return NextResponse.json({ template });
  } catch (error) {
    console.error("Get template error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi khi lấy template" },
      { status: 500 }
    );
  }
}
