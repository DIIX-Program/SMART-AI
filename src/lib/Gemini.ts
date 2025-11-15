import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateResume(prompt: string, templateId?: number) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    // Template-specific instructions
    const templateInstructions = getTemplateInstructions(templateId);
    
    const result = await model.generateContent(`
      Bạn là một chuyên gia viết CV với kinh nghiệm 10 năm. Hãy tạo một CV chuyên nghiệp dựa trên thông tin sau:
      
      THÔNG TIN ĐẦU VÀO:
      ${prompt}
      
      YÊU CẦU CHUNG:
      - Viết bằng tiếng Việt
      - CV phải chuyên nghiệp, hấp dẫn và dễ đọc
      - Sử dụng ngôn ngữ tích cực và động từ hành động
      - Tối ưu hóa cho ATS (Applicant Tracking System)
      - Đảm bảo tính nhất quán về định dạng và phong cách
      - Thông tin phải chính xác và có tính thuyết phục
      
      ${templateInstructions}
      
      CẤU TRÚC JSON CHÍNH XÁC:
      {
        "personalInfo": {
          "fullName": "Họ và tên đầy đủ",
          "email": "email@example.com",
          "phone": "+84 xxx xxx xxx",
          "location": "Thành phố, Quốc gia",
          "linkedin": "linkedin.com/in/username",
          "website": "website.com"
        },
        "jobTitle": "Vị trí công việc mong muốn",
        "summary": "Tóm tắt ngắn gọn về kinh nghiệm, kỹ năng và mục tiêu nghề nghiệp (2-3 câu)",
        "experience": [
          {
            "title": "Chức vụ",
            "company": "Tên công ty",
            "period": "Thời gian làm việc",
            "description": "Mô tả chi tiết công việc và thành tựu"
          }
        ],
        "education": [
          {
            "degree": "Bằng cấp",
            "school": "Tên trường",
            "period": "Thời gian học",
            "gpa": "Điểm GPA (nếu có)"
          }
        ],
        "skills": [
          {
            "category": "Tên nhóm kỹ năng",
            "items": ["Kỹ năng 1", "Kỹ năng 2", "Kỹ năng 3"]
          }
        ],
        "achievements": [
          "Thành tích 1",
          "Thành tích 2",
          "Thành tích 3"
        ]
      }
      
      LƯU Ý QUAN TRỌNG:
      - Chỉ trả về JSON hợp lệ, không có text thêm
      - Đảm bảo tất cả các trường đều có giá trị
      - Nếu không có thông tin cụ thể, hãy tạo thông tin mẫu phù hợp
      - Ưu tiên chất lượng hơn số lượng
    `);
    
    const response = await result.response;
    const text = response.text();
    
    // Try to parse JSON from the response
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedData = JSON.parse(jsonMatch[0]);
        
        // Validate and clean the data
        return validateAndCleanCVData(parsedData);
      }
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
    }
    
    // Fallback: return structured data based on text
    return generateFallbackCV(prompt);
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Không thể tạo CV với AI. Vui lòng thử lại.");
  }
}

function getTemplateInstructions(templateId?: number): string {
  switch (templateId) {
    case 1: // Classic
      return `
      TEMPLATE CỔ ĐIỂN:
      - Thiết kế đơn giản, chuyên nghiệp
      - Tập trung vào nội dung
      - Phù hợp với mọi ngành nghề
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kinh nghiệm → Học vấn → Kỹ năng → Thành tích
      `;
    case 2: // Modern
      return `
      TEMPLATE HIỆN ĐẠI:
      - Thiết kế năng động, màu sắc tươi sáng
      - Phù hợp với ngành công nghệ và startup
      - Nhấn mạnh kỹ năng và dự án
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kỹ năng → Kinh nghiệm → Học vấn → Thành tích
      `;
    case 3: // Minimalist
      return `
      TEMPLATE MINIMALIST:
      - Thiết kế tối giản, tập trung vào nội dung
      - Loại bỏ các phần không cần thiết
      - Phù hợp với các vị trí tập trung vào kỹ năng chuyên môn
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kinh nghiệm → Học vấn → Kỹ năng
      `;
    case 4: // Executive
      return `
      TEMPLATE EXECUTIVE:
      - Thiết kế sang trọng cho các vị trí quản lý cấp cao
      - Nhấn mạnh thành tích và kinh nghiệm lãnh đạo
      - Phù hợp với CEO, CTO, Director
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kinh nghiệm → Học vấn → Kỹ năng → Thành tích → Chứng chỉ
      `;
    case 5: // Creative
      return `
      TEMPLATE CREATIVE:
      - Thiết kế sáng tạo cho các ngành nghệ thuật và thiết kế
      - Nhấn mạnh portfolio và dự án sáng tạo
      - Phù hợp với Designer, Artist, Creative Director
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kinh nghiệm → Portfolio → Học vấn → Kỹ năng → Thành tích
      `;
    case 6: // Academic
      return `
      TEMPLATE ACADEMIC:
      - Thiết kế phù hợp cho các vị trí nghiên cứu và học thuật
      - Nhấn mạnh học vấn, nghiên cứu và xuất bản
      - Phù hợp với Researcher, Professor, Scientist
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Học vấn → Kinh nghiệm → Xuất bản → Nghiên cứu → Kỹ năng
      `;
    default:
      return `
      TEMPLATE MẶC ĐỊNH:
      - Thiết kế cân bằng, phù hợp với đa số ngành nghề
      - Sắp xếp theo thứ tự: Thông tin cá nhân → Tóm tắt → Kinh nghiệm → Học vấn → Kỹ năng → Thành tích
      `;
  }
}

function validateAndCleanCVData(data: any) {
  // Ensure all required fields exist
  const cleanedData = {
    personalInfo: {
      fullName: data.personalInfo?.fullName || "Nguyễn Văn A",
      email: data.personalInfo?.email || "email@example.com",
      phone: data.personalInfo?.phone || "+84 123 456 789",
      location: data.personalInfo?.location || "Hà Nội, Việt Nam",
      linkedin: data.personalInfo?.linkedin || "",
      website: data.personalInfo?.website || ""
    },
    jobTitle: data.jobTitle || "Software Developer",
    summary: data.summary || "Chuyên viên phát triển phần mềm với kinh nghiệm trong việc xây dựng ứng dụng web và mobile.",
    experience: Array.isArray(data.experience) ? data.experience : [
      {
        title: "Software Developer",
        company: "Tech Company",
        period: "2022 - Hiện tại",
        description: "Phát triển ứng dụng web và mobile sử dụng các công nghệ hiện đại."
      }
    ],
    education: Array.isArray(data.education) ? data.education : [
      {
        degree: "Cử nhân Công nghệ Thông tin",
        school: "Đại học Bách Khoa",
        period: "2018 - 2022",
        gpa: "3.5/4.0"
      }
    ],
    skills: Array.isArray(data.skills) ? data.skills : [
      {
        category: "Programming Languages",
        items: ["JavaScript", "Python", "Java", "C++"]
      },
      {
        category: "Frameworks & Libraries",
        items: ["React", "Node.js", "Express", "Django"]
      }
    ],
    achievements: Array.isArray(data.achievements) ? data.achievements : [
      "Hoàn thành dự án lớn với team 5 người",
      "Đạt chứng chỉ chuyên môn về Cloud Computing",
      "Tối ưu hóa hiệu suất ứng dụng tăng 40%"
    ]
  };

  return cleanedData;
}

function generateFallbackCV(prompt: string) {
  return {
    personalInfo: {
      fullName: "Nguyễn Văn A",
      email: "nguyenvana@email.com",
      phone: "+84 123 456 789",
      location: "Hà Nội, Việt Nam",
      linkedin: "",
      website: ""
    },
    jobTitle: "Software Developer",
    summary: "Chuyên viên phát triển phần mềm với kinh nghiệm trong việc xây dựng ứng dụng web và mobile. Có khả năng làm việc nhóm và giải quyết vấn đề hiệu quả.",
    experience: [
      {
        title: "Software Developer",
        company: "Tech Company",
        period: "2022 - Hiện tại",
        description: "Phát triển ứng dụng web và mobile sử dụng React, Node.js và các công nghệ hiện đại. Tham gia vào quá trình thiết kế và triển khai hệ thống."
      }
    ],
    education: [
      {
        degree: "Cử nhân Công nghệ Thông tin",
        school: "Đại học Bách Khoa",
        period: "2018 - 2022",
        gpa: "3.5/4.0"
      }
    ],
    skills: [
      {
        category: "Programming Languages",
        items: ["JavaScript", "Python", "Java", "C++"]
      },
      {
        category: "Frameworks & Libraries",
        items: ["React", "Node.js", "Express", "Django"]
      },
      {
        category: "Tools & Technologies",
        items: ["Git", "Docker", "AWS", "MongoDB"]
      }
    ],
    achievements: [
      "Hoàn thành dự án lớn với team 5 người trong 6 tháng",
      "Đạt chứng chỉ chuyên môn về Cloud Computing",
      "Tối ưu hóa hiệu suất ứng dụng tăng 40%"
    ]
  };
}
