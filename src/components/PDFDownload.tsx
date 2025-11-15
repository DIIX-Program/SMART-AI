"use client";
import { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface PDFDownloadProps {
    cvData: any;
    template: number;
}

export default function PDFDownload({ cvData, template }: PDFDownloadProps) {
    const cvRef = useRef<HTMLDivElement>(null);

    const downloadPDF = async () => {
        if (!cvRef.current) return;

        try {
            const canvas = await html2canvas(cvRef.current, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
            });

            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4");

            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save(`${cvData.personalInfo.fullName || "CV"}_SmartCV.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
        }
    };

    return (
        <div>
            {/* Hidden CV for PDF generation */}
            <div ref={cvRef} className="hidden">
                <div className="bg-white p-8 max-w-4xl mx-auto">
                    {/* CV Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white rounded-t-lg">
                        <div className="flex items-center space-x-6">
                            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 font-bold text-lg">
                                        {cvData.personalInfo.fullName?.charAt(0) || "U"}
                                    </span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h1 className="text-3xl font-bold mb-2">{cvData.personalInfo.fullName || "Họ và tên"}</h1>
                                <p className="text-xl text-blue-100 mb-2">{cvData.jobTitle || "Vị trí công việc"}</p>
                                <div className="flex flex-wrap gap-4 text-blue-100">
                                    {cvData.personalInfo.email && (
                                        <span>{cvData.personalInfo.email}</span>
                                    )}
                                    {cvData.personalInfo.phone && (
                                        <span>{cvData.personalInfo.phone}</span>
                                    )}
                                    {cvData.personalInfo.location && (
                                        <span>{cvData.personalInfo.location}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CV Content */}
                    <div className="p-8 space-y-8">
                        {/* Summary */}
                        {cvData.summary && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                                    Tóm tắt
                                </h2>
                                <p className="text-gray-700 leading-relaxed">
                                    {cvData.summary}
                                </p>
                            </div>
                        )}

                        {/* Experience */}
                        {cvData.experience && cvData.experience.length > 0 && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                                    Kinh nghiệm làm việc
                                </h2>
                                <div className="space-y-6">
                                    {cvData.experience.map((exp: any, index: number) => (
                                        <div key={index} className="border-l-4 border-blue-200 pl-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {exp.title}
                                                </h3>
                                                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                                    {exp.period}
                                                </span>
                                            </div>
                                            <p className="text-blue-600 font-medium mb-2">
                                                {exp.company}
                                            </p>
                                            <p className="text-gray-700">
                                                {exp.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Education */}
                        {cvData.education && cvData.education.length > 0 && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                                    Học vấn
                                </h2>
                                <div className="space-y-4">
                                    {cvData.education.map((edu: any, index: number) => (
                                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {edu.degree}
                                                </h3>
                                                <span className="text-sm text-gray-500">
                                                    {edu.period}
                                                </span>
                                            </div>
                                            <p className="text-blue-600 font-medium mb-1">
                                                {edu.school}
                                            </p>
                                            {edu.gpa && (
                                                <p className="text-sm text-gray-600">
                                                    GPA: {edu.gpa}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Skills */}
                        {cvData.skills && cvData.skills.length > 0 && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                                    Kỹ năng
                                </h2>
                                <div className="space-y-4">
                                    {cvData.skills.map((skillGroup: any, index: number) => (
                                        <div key={index}>
                                            <h3 className="font-semibold text-gray-900 mb-2">
                                                {skillGroup.category}
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {skillGroup.items.map((skill: string, skillIndex: number) => (
                                                    <span
                                                        key={skillIndex}
                                                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Achievements */}
                        {cvData.achievements && cvData.achievements.length > 0 && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                                    Thành tích
                                </h2>
                                <ul className="space-y-2">
                                    {cvData.achievements.map((achievement: string, index: number) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-green-500 mr-2">•</span>
                                            <span className="text-gray-700">{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <button
                onClick={downloadPDF}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Tải PDF
            </button>
        </div>
    );
}

