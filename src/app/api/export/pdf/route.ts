import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import puppeteer from "puppeteer";

const prisma = new PrismaClient();

// POST - Export CV thành PDF
export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json(
                { message: "Chưa đăng nhập" },
                { status: 401 }
            );
        }

        const { cvId, templateId = 1 } = await request.json();

        if (!cvId) {
            return NextResponse.json(
                { message: "Vui lòng cung cấp ID CV" },
                { status: 400 }
            );
        }

        // Lấy CV từ database
        const cv = await prisma.cV.findFirst({
            where: {
                id: cvId,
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

        // Tạo HTML cho CV
        const htmlContent = generateCVHTML(cv.content as any, templateId);

        // Tạo PDF
        const pdfBuffer = await generatePDF(htmlContent);

        // Trả về PDF
        return new NextResponse(pdfBuffer, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="${cv.title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf"`,
            },
        });
    } catch (error) {
        console.error("Export PDF error:", error);
        return NextResponse.json(
            { message: "Đã xảy ra lỗi khi export PDF" },
            { status: 500 }
        );
    }
}

function generateCVHTML(cvData: any, templateId: number): string {
    const template = getTemplateHTML(templateId);

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CV - ${cvData.personalInfo?.fullName || 'CV'}</title>
        <style>
            ${getTemplateCSS(templateId)}
        </style>
    </head>
    <body>
        ${template(cvData)}
    </body>
    </html>
  `;
}

function getTemplateHTML(templateId: number) {
    switch (templateId) {
        case 1: // Classic
            return (cvData: any) => `
        <div class="cv-container classic">
          <!-- Header -->
          <div class="header">
            <h1 class="name">${cvData.personalInfo?.fullName || 'Họ và tên'}</h1>
            <p class="job-title">${cvData.jobTitle || 'Vị trí công việc'}</p>
            <div class="contact-info">
              ${cvData.personalInfo?.email ? `<span>📧 ${cvData.personalInfo.email}</span>` : ''}
              ${cvData.personalInfo?.phone ? `<span>📱 ${cvData.personalInfo.phone}</span>` : ''}
              ${cvData.personalInfo?.location ? `<span>📍 ${cvData.personalInfo.location}</span>` : ''}
            </div>
          </div>

          <!-- Summary -->
          ${cvData.summary ? `
            <div class="section">
              <h2>Tóm tắt</h2>
              <p>${cvData.summary}</p>
            </div>
          ` : ''}

          <!-- Experience -->
          ${cvData.experience && cvData.experience.length > 0 ? `
            <div class="section">
              <h2>Kinh nghiệm làm việc</h2>
              ${cvData.experience.map((exp: any) => `
                <div class="experience-item">
                  <h3>${exp.title}</h3>
                  <p class="company">${exp.company}</p>
                  <p class="period">${exp.period}</p>
                  <p class="description">${exp.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- Education -->
          ${cvData.education && cvData.education.length > 0 ? `
            <div class="section">
              <h2>Học vấn</h2>
              ${cvData.education.map((edu: any) => `
                <div class="education-item">
                  <h3>${edu.degree}</h3>
                  <p class="school">${edu.school}</p>
                  <p class="period">${edu.period}</p>
                  ${edu.gpa ? `<p class="gpa">GPA: ${edu.gpa}</p>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- Skills -->
          ${cvData.skills && cvData.skills.length > 0 ? `
            <div class="section">
              <h2>Kỹ năng</h2>
              ${cvData.skills.map((skillGroup: any) => `
                <div class="skill-group">
                  <h3>${skillGroup.category}</h3>
                  <div class="skills">
                    ${skillGroup.items.map((skill: string) => `<span class="skill">${skill}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- Achievements -->
          ${cvData.achievements && cvData.achievements.length > 0 ? `
            <div class="section">
              <h2>Thành tích</h2>
              <ul class="achievements">
                ${cvData.achievements.map((achievement: string) => `<li>${achievement}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      `;

        case 2: // Modern
            return (cvData: any) => `
        <div class="cv-container modern">
          <div class="left-column">
            <!-- Header -->
            <div class="header">
              <h1 class="name">${cvData.personalInfo?.fullName || 'Họ và tên'}</h1>
              <p class="job-title">${cvData.jobTitle || 'Vị trí công việc'}</p>
            </div>

            <!-- Contact -->
            <div class="section">
              <h2>Liên hệ</h2>
              <div class="contact-info">
                ${cvData.personalInfo?.email ? `<p>📧 ${cvData.personalInfo.email}</p>` : ''}
                ${cvData.personalInfo?.phone ? `<p>📱 ${cvData.personalInfo.phone}</p>` : ''}
                ${cvData.personalInfo?.location ? `<p>📍 ${cvData.personalInfo.location}</p>` : ''}
              </div>
            </div>

            <!-- Skills -->
            ${cvData.skills && cvData.skills.length > 0 ? `
              <div class="section">
                <h2>Kỹ năng</h2>
                ${cvData.skills.map((skillGroup: any) => `
                  <div class="skill-group">
                    <h3>${skillGroup.category}</h3>
                    <div class="skills">
                      ${skillGroup.items.map((skill: string) => `<span class="skill">${skill}</span>`).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="right-column">
            <!-- Summary -->
            ${cvData.summary ? `
              <div class="section">
                <h2>Tóm tắt</h2>
                <p>${cvData.summary}</p>
              </div>
            ` : ''}

            <!-- Experience -->
            ${cvData.experience && cvData.experience.length > 0 ? `
              <div class="section">
                <h2>Kinh nghiệm làm việc</h2>
                ${cvData.experience.map((exp: any) => `
                  <div class="experience-item">
                    <h3>${exp.title}</h3>
                    <p class="company">${exp.company}</p>
                    <p class="period">${exp.period}</p>
                    <p class="description">${exp.description}</p>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Education -->
            ${cvData.education && cvData.education.length > 0 ? `
              <div class="section">
                <h2>Học vấn</h2>
                ${cvData.education.map((edu: any) => `
                  <div class="education-item">
                    <h3>${edu.degree}</h3>
                    <p class="school">${edu.school}</p>
                    <p class="period">${edu.period}</p>
                    ${edu.gpa ? `<p class="gpa">GPA: ${edu.gpa}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Achievements -->
            ${cvData.achievements && cvData.achievements.length > 0 ? `
              <div class="section">
                <h2>Thành tích</h2>
                <ul class="achievements">
                  ${cvData.achievements.map((achievement: string) => `<li>${achievement}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      `;

        default:
            return getTemplateHTML(1); // Fallback to classic
    }
}

function getTemplateCSS(templateId: number): string {
    switch (templateId) {
        case 1: // Classic
            return `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
        }
        
        .cv-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 2px solid #2563eb;
          padding-bottom: 20px;
        }
        
        .name {
          font-size: 2.5em;
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 10px;
        }
        
        .job-title {
          font-size: 1.2em;
          color: #666;
          margin-bottom: 15px;
        }
        
        .contact-info {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .contact-info span {
          color: #666;
        }
        
        .section {
          margin-bottom: 30px;
        }
        
        .section h2 {
          font-size: 1.5em;
          color: #2563eb;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 5px;
          margin-bottom: 15px;
        }
        
        .experience-item, .education-item {
          margin-bottom: 20px;
          padding-left: 20px;
          border-left: 3px solid #2563eb;
        }
        
        .experience-item h3, .education-item h3 {
          font-size: 1.2em;
          color: #333;
          margin-bottom: 5px;
        }
        
        .company, .school {
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 5px;
        }
        
        .period {
          color: #666;
          font-style: italic;
          margin-bottom: 10px;
        }
        
        .description {
          color: #555;
        }
        
        .skill-group {
          margin-bottom: 15px;
        }
        
        .skill-group h3 {
          font-size: 1.1em;
          color: #333;
          margin-bottom: 8px;
        }
        
        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        
        .skill {
          background: #2563eb;
          color: white;
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 0.9em;
        }
        
        .achievements {
          list-style: none;
          padding-left: 0;
        }
        
        .achievements li {
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
        }
        
        .achievements li:before {
          content: "•";
          color: #2563eb;
          font-weight: bold;
          position: absolute;
          left: 0;
        }
      `;

        case 2: // Modern
            return `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
        }
        
        .cv-container {
          display: flex;
          min-height: 100vh;
        }
        
        .left-column {
          width: 35%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 40px 30px;
        }
        
        .right-column {
          width: 65%;
          padding: 40px;
          background: white;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .name {
          font-size: 2.2em;
          font-weight: bold;
          margin-bottom: 10px;
        }
        
        .job-title {
          font-size: 1.1em;
          opacity: 0.9;
        }
        
        .section {
          margin-bottom: 25px;
        }
        
        .section h2 {
          font-size: 1.3em;
          margin-bottom: 15px;
          border-bottom: 2px solid rgba(255,255,255,0.3);
          padding-bottom: 5px;
        }
        
        .contact-info p {
          margin-bottom: 8px;
          opacity: 0.9;
        }
        
        .skill-group {
          margin-bottom: 15px;
        }
        
        .skill-group h3 {
          font-size: 1em;
          margin-bottom: 8px;
          opacity: 0.9;
        }
        
        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        
        .skill {
          background: rgba(255,255,255,0.2);
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.85em;
          border: 1px solid rgba(255,255,255,0.3);
        }
        
        .right-column .section h2 {
          color: #667eea;
          border-bottom: 2px solid #e5e7eb;
        }
        
        .experience-item, .education-item {
          margin-bottom: 20px;
          padding: 15px;
          background: #f8fafc;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }
        
        .experience-item h3, .education-item h3 {
          font-size: 1.1em;
          color: #333;
          margin-bottom: 5px;
        }
        
        .company, .school {
          font-weight: bold;
          color: #667eea;
          margin-bottom: 5px;
        }
        
        .period {
          color: #666;
          font-style: italic;
          margin-bottom: 10px;
        }
        
        .achievements {
          list-style: none;
          padding-left: 0;
        }
        
        .achievements li {
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
        }
        
        .achievements li:before {
          content: "✓";
          color: #667eea;
          font-weight: bold;
          position: absolute;
          left: 0;
        }
      `;

        default:
            return getTemplateCSS(1); // Fallback to classic
    }
}

async function generatePDF(htmlContent: string): Promise<Buffer> {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20mm',
                right: '20mm',
                bottom: '20mm',
                left: '20mm'
            }
        });

        return pdfBuffer;
    } finally {
        await browser.close();
    }
}
