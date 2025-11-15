"use client";
import { useState, useEffect } from "react";
import { Download, Eye, Edit, Share, Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award, Calendar } from "lucide-react";

interface CVPreviewProps {
  cvData?: any;
  cvId?: string;
  template?: number;
}

export default function CVPreview({ cvData, cvId, template = 1 }: CVPreviewProps) {
  const [cv, setCv] = useState(cvData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (cvId && !cvData) {
      fetchCV();
    }
  }, [cvId]);

  const fetchCV = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/cv/${cvId}`);
      if (response.ok) {
        const data = await response.json();
        setCv(data.cv);
      }
    } catch (error) {
      console.error("Error fetching CV:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadPDF = async () => {
    try {
      const response = await fetch(`/api/cv/${cvId}/pdf`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${cv?.title || 'CV'}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error("Error downloading PDF:", error);
    }
  };

  const shareCV = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: cv?.title || 'CV',
          text: 'Xem CV của tôi',
          url: window.location.href
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link đã được sao chép vào clipboard!");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Đang tải CV...</p>
        </div>
      </div>
    );
  }

  if (!cv) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Không tìm thấy CV
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            CV này có thể đã bị xóa hoặc bạn không có quyền truy cập
          </p>
        </div>
      </div>
    );
  }

  const cvContent = typeof cv.content === 'string' ? JSON.parse(cv.content) : cv.content;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {cv.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Cập nhật lần cuối: {new Date(cv.updatedAt).toLocaleDateString('vi-VN')}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={shareCV}
                className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Share className="w-4 h-4 mr-2" />
                Chia sẻ
              </button>
              
              <button
                onClick={downloadPDF}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Tải PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CV Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
          {/* CV Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="text-center">
              <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {cvContent.personalInfo?.fullName?.charAt(0) || 'U'}
                  </span>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold mb-2">
                {cvContent.personalInfo?.fullName || 'Họ và tên'}
              </h1>
              
              <p className="text-xl text-blue-100 mb-6">
                {cvContent.jobTitle || 'Vị trí công việc'}
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 text-blue-100">
                {cvContent.personalInfo?.email && (
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    <span>{cvContent.personalInfo.email}</span>
                  </div>
                )}
                
                {cvContent.personalInfo?.phone && (
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    <span>{cvContent.personalInfo.phone}</span>
                  </div>
                )}
                
                {cvContent.personalInfo?.location && (
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{cvContent.personalInfo.location}</span>
                  </div>
                )}
                
                {cvContent.personalInfo?.linkedin && (
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    <a 
                      href={cvContent.personalInfo.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Summary */}
            {cvContent.summary && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  Tóm tắt
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {cvContent.summary}
                </p>
              </div>
            )}

            {/* Experience */}
            {cvContent.experience && cvContent.experience.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  Kinh nghiệm làm việc
                </h2>
                
                <div className="space-y-6">
                  {cvContent.experience.map((exp: any, index: number) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex items-center text-gray-500 dark:text-gray-400">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {cvContent.education && cvContent.education.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  Học vấn
                </h2>
                
                <div className="space-y-4">
                  {cvContent.education.map((edu: any, index: number) => (
                    <div key={index} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {edu.degree}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">
                            {edu.school}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-gray-500 dark:text-gray-400 mb-1">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="text-sm">{edu.period}</span>
                          </div>
                          {edu.gpa && (
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              GPA: {edu.gpa}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {cvContent.skills && cvContent.skills.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  Kỹ năng
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {cvContent.skills.map((skill: any, index: number) => (
                    <div key={index} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        {skill.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {skill.items.map((item: string, itemIndex: number) => (
                          <span
                            key={itemIndex}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Achievements */}
            {cvContent.achievements && cvContent.achievements.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  Thành tựu
                </h2>
                
                <ul className="space-y-3">
                  {cvContent.achievements.map((achievement: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
