import { NextRequest, NextResponse } from "next/server";

// Danh sách templates CV có sẵn
const templates = [
  {
    id: 1,
    name: "Template Cổ điển",
    description: "Thiết kế đơn giản, chuyên nghiệp phù hợp với mọi ngành nghề",
    preview: "/templates/classic-preview.jpg",
    category: "Professional",
    color: "blue",
    layout: "single-column"
  },
  {
    id: 2,
    name: "Template Hiện đại",
    description: "Thiết kế năng động với màu sắc tươi sáng, phù hợp với ngành công nghệ",
    preview: "/templates/modern-preview.jpg",
    category: "Creative",
    color: "purple",
    layout: "two-column"
  },
  {
    id: 3,
    name: "Template Minimalist",
    description: "Thiết kế tối giản, tập trung vào nội dung",
    preview: "/templates/minimalist-preview.jpg",
    category: "Minimal",
    color: "gray",
    layout: "single-column"
  },
  {
    id: 4,
    name: "Template Executive",
    description: "Thiết kế sang trọng cho các vị trí quản lý cấp cao",
    preview: "/templates/executive-preview.jpg",
    category: "Executive",
    color: "dark",
    layout: "two-column"
  },
  {
    id: 5,
    name: "Template Creative",
    description: "Thiết kế sáng tạo cho các ngành nghệ thuật và thiết kế",
    preview: "/templates/creative-preview.jpg",
    category: "Creative",
    color: "green",
    layout: "creative"
  },
  {
    id: 6,
    name: "Template Academic",
    description: "Thiết kế phù hợp cho các vị trí nghiên cứu và học thuật",
    preview: "/templates/academic-preview.jpg",
    category: "Academic",
    color: "navy",
    layout: "single-column"
  }
];

// GET - Lấy danh sách templates
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const color = searchParams.get('color');

    let filteredTemplates = templates;

    // Lọc theo category
    if (category) {
      filteredTemplates = filteredTemplates.filter(template => 
        template.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Lọc theo color
    if (color) {
      filteredTemplates = filteredTemplates.filter(template => 
        template.color.toLowerCase() === color.toLowerCase()
      );
    }

    return NextResponse.json({ 
      templates: filteredTemplates,
      total: filteredTemplates.length 
    });
  } catch (error) {
    console.error("Get templates error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi khi lấy danh sách templates" },
      { status: 500 }
    );
  }
}

// POST - Tạo template mới (chỉ admin)
export async function POST(request: NextRequest) {
  try {
    const templateData = await request.json();
    
    if (!templateData.name || !templateData.description) {
      return NextResponse.json(
        { message: "Vui lòng điền đầy đủ thông tin template" },
        { status: 400 }
      );
    }

    // Tạo ID mới
    const newId = Math.max(...templates.map(t => t.id)) + 1;
    
    const newTemplate = {
      id: newId,
      name: templateData.name,
      description: templateData.description,
      preview: templateData.preview || "/templates/default-preview.jpg",
      category: templateData.category || "Custom",
      color: templateData.color || "blue",
      layout: templateData.layout || "single-column"
    };

    templates.push(newTemplate);

    return NextResponse.json({ 
      message: "Template đã được tạo thành công",
      template: newTemplate 
    }, { status: 201 });
  } catch (error) {
    console.error("Create template error:", error);
    return NextResponse.json(
      { message: "Đã xảy ra lỗi khi tạo template" },
      { status: 500 }
    );
  }
}
