import { NextResponse } from "next/server";
import { generateResume } from "@/lib/Gemini";

export async function POST(req: Request) {
    try {
        const { content, templateId } = await req.json();
        
        if (!content) {
            return NextResponse.json(
                { error: "Nội dung không được để trống" }, 
                { status: 400 }
            );
        }
        
        const resume = await generateResume(content, templateId);
        return NextResponse.json({ 
            resume,
            message: "CV đã được tạo thành công!"
        });
    } catch (error) {
        console.error("AI generation error:", error);
        return NextResponse.json(
            { error: "Không thể tạo CV với AI. Vui lòng thử lại." }, 
            { status: 500 }
        );
    }
}
