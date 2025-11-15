"use client";
import { useState } from "react";
import { Sparkles, Loader2, CheckCircle, AlertCircle } from "lucide-react";

interface AIGeneratorProps {
  onGenerate: (cvData: any) => void;
  jobTitle?: string;
  experience?: string;
  skills?: string[];
}

export default function AIGenerator({ onGenerate, jobTitle, experience, skills }: AIGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    jobTitle: jobTitle || "",
    experience: experience || "",
    skills: skills?.join(', ') || "",
    summary: ""
  });

  const generateCV = async () => {
    setIsGenerating(true);
    setError(null);
    setSuccess(false);

    try {
      const prompt = `
        Tạo CV cho vị trí: ${formData.jobTitle}
        Kinh nghiệm: ${formData.experience}
        Kỹ năng: ${formData.skills}
        Tóm tắt: ${formData.summary}
        
        Hãy tạo một CV chuyên nghiệp với đầy đủ thông tin.
      `;

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: prompt
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate CV");
      }

      const data = await response.json();
      setSuccess(true);
      onGenerate(data.resume);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          AI CV Generator
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Sử dụng AI để tạo CV chuyên nghiệp dựa trên thông tin của bạn
        </p>
      </div>

      <div className="space-y-6">
        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Vị trí công việc
            </label>
            <input
              type="text"
              placeholder="Ví dụ: Frontend Developer"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              value={formData.jobTitle}
              onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kinh nghiệm
            </label>
            <select 
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              value={formData.experience}
              onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
            >
              <option value="0-1">0-1 năm</option>
              <option value="1-2">1-2 năm</option>
              <option value="2-3">2-3 năm</option>
              <option value="3-5">3-5 năm</option>
              <option value="5+">5+ năm</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kỹ năng chính
            </label>
            <input
              type="text"
              placeholder="Ví dụ: JavaScript, React, Node.js"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              value={formData.skills}
              onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Mô tả về bản thân (tùy chọn)
            </label>
            <textarea
              rows={3}
              placeholder="Mô tả ngắn gọn về kinh nghiệm và mục tiêu nghề nghiệp..."
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
              value={formData.summary}
              onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
            />
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="flex items-center p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
            <span className="text-red-700 dark:text-red-400">{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
            <span className="text-green-700 dark:text-green-400">
              CV đã được tạo thành công!
            </span>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={generateCV}
          disabled={isGenerating}
          className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Đang tạo CV...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Tạo CV với AI
            </>
          )}
        </button>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">AI</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Tối ưu hóa</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5min</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Hoàn thành</div>
          </div>
        </div>
      </div>
    </div>
  );
}

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          AI CV Generator
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Sử dụng AI để tạo CV chuyên nghiệp dựa trên thông tin của bạn
        </p>
      </div>

      <div className="space-y-6">
        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Vị trí công việc
            </label>
            <input
              type="text"
              placeholder="Ví dụ: Frontend Developer"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              value={jobTitle || ""}
              onChange={(e) => {
                // This would be handled by parent component
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kinh nghiệm
            </label>
            <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white">
              <option value="0-1">0-1 năm</option>
              <option value="1-2">1-2 năm</option>
              <option value="2-3">2-3 năm</option>
              <option value="3-5">3-5 năm</option>
              <option value="5+">5+ năm</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kỹ năng chính
            </label>
            <input
              type="text"
              placeholder="Ví dụ: JavaScript, React, Node.js"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="flex items-center p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
            <span className="text-red-700 dark:text-red-400">{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
            <span className="text-green-700 dark:text-green-400">
              CV đã được tạo thành công!
            </span>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={generateCV}
          disabled={isGenerating}
          className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Đang tạo CV...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Tạo CV với AI
            </>
          )}
        </button>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">AI</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Tối ưu hóa</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5min</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Hoàn thành</div>
          </div>
        </div>
      </div>
    </div>
  );
}
