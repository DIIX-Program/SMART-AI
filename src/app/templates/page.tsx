"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "../../components/Navbar";
import CVForm from "../../components/CVForm";
import AIGenerator from "../../components/AIGenerator";
import { Loader2, Sparkles, FileText, Brain } from "lucide-react";

export default function TemplatesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [showAI, setShowAI] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }
  }, [status, router]);

  const templates = [
    {
      id: 1,
      name: "Modern Professional",
      description: "Thiết kế hiện đại, chuyên nghiệp phù hợp với các ngành công nghệ",
      color: "from-blue-500 to-blue-600",
      features: ["Thiết kế sạch sẽ", "Tối ưu ATS", "Responsive"]
    },
    {
      id: 2,
      name: "Creative Designer",
      description: "Phong cách sáng tạo, phù hợp với designer và nghệ thuật",
      color: "from-purple-500 to-purple-600",
      features: ["Màu sắc nổi bật", "Layout sáng tạo", "Portfolio tích hợp"]
    },
    {
      id: 3,
      name: "Executive Classic",
      description: "Phong cách cổ điển, trang trọng cho các vị trí quản lý",
      color: "from-gray-600 to-gray-700",
      features: ["Trang trọng", "Chuyên nghiệp", "Dễ đọc"]
    },
    {
      id: 4,
      name: "Tech Specialist",
      description: "Tối ưu cho các chuyên gia công nghệ và kỹ thuật",
      color: "from-green-500 to-green-600",
      features: ["Tập trung kỹ năng", "Dự án nổi bật", "Certifications"]
    },
    {
      id: 5,
      name: "Marketing Pro",
      description: "Phù hợp với marketing, sales và truyền thông",
      color: "from-orange-500 to-orange-600",
      features: ["Thống kê thành tích", "Campaigns", "Social proof"]
    }
  ];

  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplate(templateId);
  };

  const handleAIGenerate = (cvData: any) => {
    // Handle AI generated CV data
    console.log("AI Generated CV:", cvData);
    // You can save this to database or redirect to preview
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Đang tải...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Chọn Mẫu CV
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Chọn mẫu CV phù hợp với ngành nghề và phong cách của bạn. 
            Tất cả mẫu đều được tối ưu hóa cho ATS và có thể tùy chỉnh dễ dàng.
          </p>
        </div>

        {/* AI Generator Section */}
        <div className="mb-12">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Tạo CV với AI
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Để AI giúp bạn tạo CV hoàn hảo chỉ trong vài phút
              </p>
            </div>
            
            <div className="flex justify-center">
              <button
                onClick={() => setShowAI(!showAI)}
                className="flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                {showAI ? 'Ẩn AI Generator' : 'Sử dụng AI Generator'}
              </button>
            </div>

            {showAI && (
              <div className="mt-8">
                <AIGenerator onGenerate={handleAIGenerate} />
              </div>
            )}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-6 border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                selectedTemplate === template.id
                  ? 'border-blue-500 shadow-lg scale-105'
                  : 'border-white/20 dark:border-slate-700/50 hover:border-blue-300 dark:hover:border-blue-600'
              }`}
              onClick={() => handleTemplateSelect(template.id)}
            >
              {/* Template Preview */}
              <div className={`w-full h-32 bg-gradient-to-r ${template.color} rounded-xl mb-4 flex items-center justify-center`}>
                <FileText className="w-12 h-12 text-white" />
              </div>

              {/* Template Info */}
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {template.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {template.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {template.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Select Button */}
                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    selectedTemplate === template.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {selectedTemplate === template.id ? 'Đã chọn' : 'Chọn mẫu này'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center mt-12 space-x-4">
          <button
            onClick={() => router.push('/create')}
            className="flex items-center px-8 py-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <FileText className="w-5 h-5 mr-2" />
            Tạo CV thủ công
          </button>
          
          <button
            onClick={() => router.push('/create')}
            className="flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Bắt đầu với mẫu đã chọn
          </button>
        </div>

        {/* Template Preview */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Xem trước mẫu đã chọn
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Mẫu {templates.find(t => t.id === selectedTemplate)?.name}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <div className="max-w-2xl mx-auto">
              {/* Mock CV Preview */}
              <div className={`bg-gradient-to-r ${templates.find(t => t.id === selectedTemplate)?.color} p-6 rounded-xl text-white mb-6`}>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold">JD</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">John Doe</h3>
                  <p className="text-lg opacity-90">Software Developer</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Tóm tắt</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Chuyên viên phát triển phần mềm với 3+ năm kinh nghiệm...
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Kinh nghiệm</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    • Software Developer tại TechCorp (2022 - Hiện tại)
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Kỹ năng</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs">
                      JavaScript
                    </span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs">
                      React
                    </span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs">
                      Node.js
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}