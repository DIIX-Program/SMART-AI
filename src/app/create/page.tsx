"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import CVForm from "../../components/CVForm";
import CVPreview from "../../components/CVPreview";
import AIGenerator from "../../components/AIGenerator";
import { ArrowLeft, Sparkles, User, Briefcase, GraduationCap, Award, Brain, Save, Eye, Download, Loader2 } from "lucide-react";

export default function CreatePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('edit');
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [generatedCV, setGeneratedCV] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: ""
    },
    jobTitle: "",
    targetJob: "",
    experience: [],
    education: [],
    skills: [],
    summary: "",
    achievements: []
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }

    if (editId && status === "authenticated") {
      fetchCVForEdit();
    }
  }, [status, editId, router]);

  const fetchCVForEdit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/cv/${editId}`);
      if (response.ok) {
        const data = await response.json();
        const cvContent = typeof data.cv.content === 'string' ? JSON.parse(data.cv.content) : data.cv.content;
        setFormData(cvContent);
        setGeneratedCV(cvContent);
        setShowPreview(true);
      }
    } catch (error) {
      console.error("Error fetching CV:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { id: 1, title: "Thông tin cá nhân", icon: User },
    { id: 2, title: "Kinh nghiệm", icon: Briefcase },
    { id: 3, title: "Học vấn", icon: GraduationCap },
    { id: 4, title: "Kỹ năng", icon: Award },
    { id: 5, title: "AI Tạo CV", icon: Brain }
  ];

  const templates = [
    { id: 1, name: "Modern Professional", color: "from-blue-500 to-blue-600" },
    { id: 2, name: "Creative Designer", color: "from-purple-500 to-purple-600" },
    { id: 3, name: "Executive Classic", color: "from-gray-600 to-gray-700" },
    { id: 4, name: "Tech Specialist", color: "from-green-500 to-green-600" },
    { id: 5, name: "Marketing Pro", color: "from-orange-500 to-orange-600" }
  ];

  const handleInputChange = (section: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        title: "",
        company: "",
        period: "",
        description: ""
      }]
    }));
  };

  const updateExperience = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map((exp: any, i: number) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (index: number) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_: any, i: number) => i !== index)
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, {
        degree: "",
        school: "",
        period: "",
        gpa: ""
      }]
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu: any, i: number) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_: any, i: number) => i !== index)
    }));
  };

  const addSkill = () => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, {
        category: "",
        items: []
      }]
    }));
  };

  const updateSkill = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.map((skill: any, i: number) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const removeSkill = (index: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_: any, i: number) => i !== index)
    }));
  };

  const addAchievement = () => {
    setFormData(prev => ({
      ...prev,
      achievements: [...prev.achievements, ""]
    }));
  };

  const updateAchievement = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      achievements: prev.achievements.map((ach: string, i: number) => 
        i === index ? value : ach
      )
    }));
  };

  const removeAchievement = (index: number) => {
    setFormData(prev => ({
      ...prev,
      achievements: prev.achievements.filter((_: string, i: number) => i !== index)
    }));
  };

  const generateCVWithAI = async () => {
    setIsGenerating(true);
    
    try {
      const prompt = `
        Tên: ${formData.personalInfo.fullName}
        Vị trí hiện tại: ${formData.jobTitle}
        Vị trí mục tiêu: ${formData.targetJob}
        Email: ${formData.personalInfo.email}
        Số điện thoại: ${formData.personalInfo.phone}
        Địa chỉ: ${formData.personalInfo.location}
        Tóm tắt: ${formData.summary}
        Kinh nghiệm: ${JSON.stringify(formData.experience)}
        Học vấn: ${JSON.stringify(formData.education)}
        Kỹ năng: ${JSON.stringify(formData.skills)}
      `;

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: prompt }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate CV");
      }

      const data = await response.json();
      setGeneratedCV(data.resume);
      setShowPreview(true);
    } catch (error) {
      console.error("AI generation failed:", error);
      alert("Không thể tạo CV với AI. Vui lòng thử lại.");
    } finally {
      setIsGenerating(false);
    }
  };

  const saveCV = async () => {
    setIsSaving(true);
    try {
      const cvData = generatedCV || formData;
      const title = `${formData.personalInfo.fullName || 'CV'} - ${formData.jobTitle || 'Professional'}`;
      
      const response = await fetch(editId ? `/api/cv/${editId}` : '/api/cv', {
        method: editId ? 'PUT' : 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content: cvData,
          isPublic: false
        }),
      });

      if (response.ok) {
        const data = await response.json();
        alert(editId ? "CV đã được cập nhật thành công!" : "CV đã được lưu thành công!");
        router.push(`/preview?cv=${data.cv.id}`);
      } else {
        throw new Error("Failed to save CV");
      }
    } catch (error) {
      console.error("Save CV error:", error);
      alert("Không thể lưu CV. Vui lòng thử lại.");
    } finally {
      setIsSaving(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  if (status === "loading" || isLoading) {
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Quay lại
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {editId ? 'Chỉnh sửa CV' : 'Tạo CV Thông Minh'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {editId ? 'Cập nhật thông tin CV của bạn' : 'Điền thông tin để tạo CV chuyên nghiệp'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {showPreview && (
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Eye className="w-4 h-4 mr-2" />
                {showPreview ? 'Ẩn xem trước' : 'Xem trước'}
              </button>
            )}
            
            <button
              onClick={saveCV}
              disabled={isSaving}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isSaving ? 'Đang lưu...' : (editId ? 'Cập nhật' : 'Lưu CV')}
            </button>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300
                    ${isActive ? 'bg-blue-600 border-blue-600 text-white' : 
                      isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                      'border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'}
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-2 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <User className="w-6 h-6 mr-3 text-blue-600" />
                  Thông tin cá nhân
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      value={formData.personalInfo.fullName}
                      onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      placeholder="Nhập họ và tên đầy đủ"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Vị trí hiện tại
                      </label>
                      <input
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="Software Developer"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Vị trí mục tiêu
                      </label>
                      <input
                        type="text"
                        value={formData.targetJob}
                        onChange={(e) => setFormData(prev => ({ ...prev, targetJob: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="Senior Software Engineer"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.personalInfo.email}
                        onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Số điện thoại
                      </label>
                      <input
                        type="tel"
                        value={formData.personalInfo.phone}
                        onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="+84 123 456 789"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Địa chỉ
                    </label>
                    <input
                      type="text"
                      value={formData.personalInfo.location}
                      onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      placeholder="Hà Nội, Việt Nam"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        LinkedIn
                      </label>
                      <input
                        type="url"
                        value={formData.personalInfo.linkedin}
                        onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="linkedin.com/in/username"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Website
                      </label>
                      <input
                        type="url"
                        value={formData.personalInfo.website}
                        onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                        placeholder="www.example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                    <Briefcase className="w-6 h-6 mr-3 text-blue-600" />
                    Kinh nghiệm làm việc
                  </h2>
                  <button
                    onClick={addExperience}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Briefcase className="w-4 h-4 mr-2" />
                    Thêm kinh nghiệm
                  </button>
                </div>
                
                {formData.experience.map((exp: any, index: number) => (
                  <div key={index} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Kinh nghiệm {index + 1}
                      </h3>
                      <button
                        onClick={() => removeExperience(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        Xóa
                      </button>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Vị trí công việc
                        </label>
                        <input
                          type="text"
                          value={exp.title}
                          onChange={(e) => updateExperience(index, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="Software Developer"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Công ty
                        </label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, 'company', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="Tech Company"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Thời gian
                        </label>
                        <input
                          type="text"
                          value={exp.period}
                          onChange={(e) => updateExperience(index, 'period', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="2022 - Hiện tại"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Mô tả công việc
                      </label>
                      <textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(index, 'description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white resize-none"
                        placeholder="Mô tả chi tiết về công việc và thành tựu..."
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                    <GraduationCap className="w-6 h-6 mr-3 text-blue-600" />
                    Học vấn
                  </h2>
                  <button
                    onClick={addEducation}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4 mr-2" />
                    Thêm học vấn
                  </button>
                </div>
                
                {formData.education.map((edu: any, index: number) => (
                  <div key={index} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Học vấn {index + 1}
                      </h3>
                      <button
                        onClick={() => removeEducation(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        Xóa
                      </button>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bằng cấp
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="Cử nhân Công nghệ Thông tin"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Trường học
                        </label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => updateEducation(index, 'school', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="Đại học Bách Khoa"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Thời gian
                        </label>
                        <input
                          type="text"
                          value={edu.period}
                          onChange={(e) => updateEducation(index, 'period', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="2018 - 2022"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          GPA
                        </label>
                        <input
                          type="text"
                          value={edu.gpa}
                          onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="3.5/4.0"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                    <Award className="w-6 h-6 mr-3 text-blue-600" />
                    Kỹ năng
                  </h2>
                  <button
                    onClick={addSkill}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Award className="w-4 h-4 mr-2" />
                    Thêm kỹ năng
                  </button>
                </div>
                
                {formData.skills.map((skill: any, index: number) => (
                  <div key={index} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Nhóm kỹ năng {index + 1}
                      </h3>
                      <button
                        onClick={() => removeSkill(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        Xóa
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Danh mục kỹ năng
                        </label>
                        <input
                          type="text"
                          value={skill.category}
                          onChange={(e) => updateSkill(index, 'category', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="Programming Languages"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Kỹ năng (cách nhau bởi dấu phẩy)
                        </label>
                        <input
                          type="text"
                          value={skill.items.join(', ')}
                          onChange={(e) => updateSkill(index, 'items', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                          placeholder="JavaScript, Python, Java"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Thành tựu
                    </h3>
                    <button
                      onClick={addAchievement}
                      className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Thêm thành tựu
                    </button>
                  </div>
                  
                  {formData.achievements.map((achievement: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={achievement}
                        onChange={(e) => updateAchievement(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-600 dark:text-white"
                        placeholder="Mô tả thành tựu..."
                      />
                      <button
                        onClick={() => removeAchievement(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        Xóa
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Brain className="w-6 h-6 mr-3 text-blue-600" />
                  AI Tạo CV Thông Minh
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tóm tắt về bản thân (Tùy chọn)
                  </label>
                  <textarea
                    value={formData.summary}
                    onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
                    placeholder="Mô tả ngắn gọn về kinh nghiệm, kỹ năng và mục tiêu nghề nghiệp của bạn... (AI sẽ tự động tạo nếu để trống)"
                  />
                </div>

                {/* Template Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Chọn mẫu CV
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {templates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setSelectedTemplate(template.id)}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          selectedTemplate === template.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                      >
                        <div className={`w-full h-16 bg-gradient-to-r ${template.color} rounded-lg mb-2 flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">{template.name}</span>
                        </div>
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{template.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2 flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    🚀 AI sẽ làm gì cho bạn?
                  </h3>
                  <ul className="text-blue-700 dark:text-blue-200 text-sm space-y-2 mb-4">
                    <li>• Phân tích và tối ưu hóa nội dung CV</li>
                    <li>• Tạo mô tả công việc chuyên nghiệp</li>
                    <li>• Đề xuất kỹ năng phù hợp với vị trí</li>
                    <li>• Tối ưu hóa từ khóa cho ATS</li>
                  </ul>
                  
                  <button 
                    onClick={generateCVWithAI}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 inline mr-2 animate-spin" />
                        AI đang tạo CV...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5 inline mr-2" />
                        Tạo CV với AI
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  currentStep === 1
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}
              >
                Quay lại
              </button>
              
              {currentStep < 5 && (
                <button
                  onClick={nextStep}
                  className="px-6 py-3 rounded-xl font-semibold transition-all bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105"
                >
                  Tiếp theo
                </button>
              )}
            </div>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Xem trước CV
                </h3>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setShowPreview(false)}
                    className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg max-h-96 overflow-y-auto">
                <CVPreview cvData={generatedCV || formData} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCV, setGeneratedCV] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: ""
    },
    jobTitle: "",
    targetJob: "",
    experience: [],
    education: [],
    skills: [],
    summary: "",
    achievements: []
  });

  const steps = [
    { id: 1, title: "Thông tin cá nhân", icon: User },
    { id: 2, title: "Kinh nghiệm", icon: Briefcase },
    { id: 3, title: "Học vấn", icon: GraduationCap },
    { id: 4, title: "Kỹ năng", icon: Award },
    { id: 5, title: "AI Tạo CV", icon: Brain }
  ];

  const templates = [
    { id: 1, name: "Modern Professional", color: "from-blue-500 to-blue-600" },
    { id: 2, name: "Creative Designer", color: "from-purple-500 to-purple-600" },
    { id: 3, name: "Executive Classic", color: "from-gray-600 to-gray-700" },
    { id: 4, name: "Tech Specialist", color: "from-green-500 to-green-600" },
    { id: 5, name: "Marketing Pro", color: "from-orange-500 to-orange-600" }
  ];

  const handleInputChange = (section: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const generateCVWithAI = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate CV data based on form input
      const aiGeneratedCV = {
        personalInfo: formData.personalInfo,
        jobTitle: formData.jobTitle || "Professional",
        targetJob: formData.targetJob || "Software Developer",
        summary: formData.summary || generateAISummary(),
        experience: formData.experience.length > 0 ? formData.experience : generateAIExperience(),
        education: formData.education.length > 0 ? formData.education : generateAIEducation(),
        skills: formData.skills.length > 0 ? formData.skills : generateAISkills(),
        achievements: generateAIAchievements(),
        template: selectedTemplate
      };
      
      setGeneratedCV(aiGeneratedCV);
      setCurrentStep(6); // Move to preview step
    } catch (error) {
      console.error("AI generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateAISummary = () => {
    const summaries = [
      "Chuyên viên phát triển phần mềm với kinh nghiệm trong việc xây dựng ứng dụng web và mobile. Có khả năng làm việc độc lập và trong team, luôn học hỏi công nghệ mới.",
      "Chuyên gia marketing với kinh nghiệm trong digital marketing và quản lý dự án. Có khả năng phân tích dữ liệu và tối ưu hóa chiến dịch quảng cáo.",
      "Kỹ sư phần mềm với chuyên môn về phát triển backend và database. Có kinh nghiệm làm việc với các công nghệ hiện đại và agile methodology."
    ];
    return summaries[Math.floor(Math.random() * summaries.length)];
  };

  const generateAIExperience = () => {
    return [
      {
        title: "Senior Developer",
        company: "TechCorp Vietnam",
        period: "2022 - Hiện tại",
        description: "Phát triển và duy trì các ứng dụng web sử dụng React, Node.js và MongoDB. Lãnh đạo team 3 developers và tham gia vào quá trình thiết kế kiến trúc hệ thống."
      },
      {
        title: "Frontend Developer",
        company: "StartupXYZ",
        period: "2020 - 2022",
        description: "Phát triển giao diện người dùng cho ứng dụng mobile và web. Hợp tác chặt chẽ với team UX/UI để tạo ra trải nghiệm người dùng tốt nhất."
      }
    ];
  };

  const generateAIEducation = () => {
    return [
      {
        degree: "Cử nhân Công nghệ Thông tin",
        school: "Đại học Bách Khoa Hà Nội",
        period: "2016 - 2020",
        gpa: "3.8/4.0"
      }
    ];
  };

  const generateAISkills = () => {
    return [
      { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Vue.js", "HTML/CSS"] },
      { category: "Backend", items: ["Node.js", "Express", "MongoDB", "PostgreSQL"] },
      { category: "Tools", items: ["Git", "Docker", "AWS", "Figma", "Jest"] }
    ];
  };

  const generateAIAchievements = () => {
    return [
      "Tăng hiệu suất ứng dụng web lên 40% thông qua tối ưu hóa code",
      "Lãnh đạo team 5 người hoàn thành dự án lớn đúng hạn",
      "Đạt chứng chỉ AWS Solutions Architect",
      "Xuất bản 3 bài viết kỹ thuật trên Medium"
    ];
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Tạo CV Thông Minh
            </h1>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Bước {currentStep} / 5
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300
                    ${isActive ? 'bg-blue-600 border-blue-600 text-white' : 
                      isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                      'border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'}
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-2 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <User className="w-6 h-6 mr-3 text-blue-600" />
                  Thông tin cá nhân
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      value={formData.personalInfo.fullName}
                      onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all font-body"
                      placeholder="Nhập họ và tên đầy đủ"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Vị trí hiện tại
                      </label>
                      <input
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all font-body"
                        placeholder="Software Developer"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Vị trí mục tiêu
                      </label>
                      <input
                        type="text"
                        value={formData.targetJob}
                        onChange={(e) => setFormData(prev => ({ ...prev, targetJob: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all font-body"
                        placeholder="Senior Software Engineer"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          value={formData.personalInfo.email}
                          onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Số điện thoại
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={formData.personalInfo.phone}
                          onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                          placeholder="+84 123 456 789"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Địa chỉ
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.personalInfo.location}
                        onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                        placeholder="Hà Nội, Việt Nam"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        LinkedIn
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          value={formData.personalInfo.linkedin}
                          onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                          placeholder="linkedin.com/in/username"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Website
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          value={formData.personalInfo.website}
                          onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                          placeholder="www.example.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Briefcase className="w-6 h-6 mr-3 text-blue-600" />
                  Kinh nghiệm làm việc
                </h2>
                
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Briefcase className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Tính năng đang được phát triển</p>
                  <p className="text-sm">Sẽ có sớm trong phiên bản tiếp theo</p>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <GraduationCap className="w-6 h-6 mr-3 text-blue-600" />
                  Học vấn
                </h2>
                
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <GraduationCap className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Tính năng đang được phát triển</p>
                  <p className="text-sm">Sẽ có sớm trong phiên bản tiếp theo</p>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Award className="w-6 h-6 mr-3 text-blue-600" />
                  Kỹ năng
                </h2>
                
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Award className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Tính năng đang được phát triển</p>
                  <p className="text-sm">Sẽ có sớm trong phiên bản tiếp theo</p>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Brain className="w-6 h-6 mr-3 text-blue-600" />
                  AI Tạo CV Thông Minh
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tóm tắt về bản thân (Tùy chọn)
                  </label>
                  <textarea
                    value={formData.summary}
                    onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all resize-none font-body"
                    placeholder="Mô tả ngắn gọn về kinh nghiệm, kỹ năng và mục tiêu nghề nghiệp của bạn... (AI sẽ tự động tạo nếu để trống)"
                  />
                </div>

                {/* Template Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Chọn mẫu CV
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {templates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setSelectedTemplate(template.id)}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          selectedTemplate === template.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                      >
                        <div className={`w-full h-16 bg-gradient-to-r ${template.color} rounded-lg mb-2 flex items-center justify-center`}>
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{template.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                  <h3 className="font-heading font-semibold text-blue-900 dark:text-blue-100 mb-2 flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    🚀 AI sẽ làm gì cho bạn?
                  </h3>
                  <ul className="text-blue-700 dark:text-blue-200 text-sm space-y-2 mb-4">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      Phân tích và tối ưu hóa nội dung CV
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      Tạo mô tả công việc chuyên nghiệp
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      Đề xuất kỹ năng phù hợp với vị trí
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      Tối ưu hóa từ khóa cho ATS
                    </li>
                  </ul>
                  
                  <button 
                    onClick={generateCVWithAI}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 inline mr-2 animate-spin" />
                        AI đang tạo CV...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5 inline mr-2" />
                        Tạo CV với AI
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {currentStep === 6 && generatedCV && (
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
                  CV đã được tạo thành công!
                </h2>
                
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
                  <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    AI đã hoàn thành CV của bạn
                  </h3>
                  <p className="text-green-700 dark:text-green-200 text-sm mb-4">
                    CV đã được tối ưu hóa và sẵn sàng để tải xuống hoặc chỉnh sửa thêm.
                  </p>
                  
                  <div className="flex gap-3">
                    <Link
                      href="/preview"
                      className="flex-1 flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Xem CV
                    </Link>
                    <button className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                      <Download className="w-4 h-4 mr-2" />
                      Tải PDF
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={prevStep}
                disabled={currentStep === 1 || currentStep === 6}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  currentStep === 1 || currentStep === 6
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}
              >
                Quay lại
              </button>
              
              {currentStep < 5 && (
                <button
                  onClick={nextStep}
                  className="px-6 py-3 rounded-xl font-semibold transition-all bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105"
                >
                  Tiếp theo
                </button>
              )}
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Xem trước CV
              </h3>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formData.personalInfo.fullName || "Họ và tên"}
                </h2>
                <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {formData.personalInfo.email && (
                    <span className="flex items-center">
                      <Mail className="w-4 h-4 mr-1" />
                      {formData.personalInfo.email}
                    </span>
                  )}
                  {formData.personalInfo.phone && (
                    <span className="flex items-center">
                      <Phone className="w-4 h-4 mr-1" />
                      {formData.personalInfo.phone}
                    </span>
                  )}
                  {formData.personalInfo.location && (
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {formData.personalInfo.location}
                    </span>
                  )}
                </div>
              </div>
              
              {formData.summary && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Tóm tắt
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {formData.summary}
                  </p>
                </div>
              )}
              
              {generatedCV ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {generatedCV.personalInfo.fullName || "Họ và tên"}
                    </h2>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                      {generatedCV.jobTitle} • {generatedCV.targetJob}
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      {generatedCV.personalInfo.email && (
                        <span className="flex items-center">
                          <Mail className="w-4 h-4 mr-1" />
                          {generatedCV.personalInfo.email}
                        </span>
                      )}
                      {generatedCV.personalInfo.phone && (
                        <span className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {generatedCV.personalInfo.phone}
                        </span>
                      )}
                      {generatedCV.personalInfo.location && (
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {generatedCV.personalInfo.location}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {generatedCV.summary && (
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Tóm tắt
                      </h3>
                      <p className="font-body text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        {generatedCV.summary}
                      </p>
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      CV đã được tạo bởi AI
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-400 dark:text-gray-500 py-8">
                  <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">CV sẽ được tạo tự động khi bạn hoàn thành form</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
