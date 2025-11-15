"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { Plus, Eye, Edit, Trash2, FileText, Calendar, Globe, Lock } from "lucide-react";

interface CV {
    id: string;
    title: string;
    content: any;
    isPublic: boolean;
    createdAt: string;
    updatedAt: string;
}

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [cvs, setCvs] = useState<CV[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/auth/signin");
            return;
        }

        if (status === "authenticated") {
            fetchCVs();
        }
    }, [status, router]);

    const fetchCVs = async () => {
        try {
            const response = await fetch("/api/cv");
            if (response.ok) {
                const data = await response.json();
                setCvs(data.cvs);
            }
        } catch (error) {
            console.error("Error fetching CVs:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteCV = async (id: string) => {
        if (!confirm("Bạn có chắc chắn muốn xóa CV này?")) return;

        try {
            const response = await fetch(`/api/cv/${id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                setCvs(cvs.filter(cv => cv.id !== id));
            } else {
                alert("Không thể xóa CV");
            }
        } catch (error) {
            console.error("Error deleting CV:", error);
            alert("Đã xảy ra lỗi khi xóa CV");
        }
    };

    if (status === "loading" || isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                <Navbar />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse mx-auto mb-4"></div>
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

            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Quản lý CV của bạn
                        </p>
                    </div>

                    <Link
                        href="/create"
                        className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Tạo CV mới
                    </Link>
                </div>

                {/* CV Grid */}
                {cvs.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FileText className="w-12 h-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            Chưa có CV nào
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Tạo CV đầu tiên của bạn để bắt đầu
                        </p>
                        <Link
                            href="/create"
                            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Tạo CV mới
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cvs.map((cv) => (
                            <div
                                key={cv.id}
                                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                            {cv.title}
                                        </h3>
                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            {new Date(cv.updatedAt).toLocaleDateString('vi-VN')}
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        {cv.isPublic ? (
                                            <Globe className="w-4 h-4 text-green-500" title="Công khai" />
                                        ) : (
                                            <Lock className="w-4 h-4 text-gray-400" title="Riêng tư" />
                                        )}
                                    </div>
                                </div>

                                <div className="flex space-x-2">
                                    <Link
                                        href={`/preview?cv=${cv.id}`}
                                        className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                    >
                                        <Eye className="w-4 h-4 mr-1" />
                                        Xem
                                    </Link>
                                    <Link
                                        href={`/create?edit=${cv.id}`}
                                        className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                                    >
                                        <Edit className="w-4 h-4 mr-1" />
                                        Sửa
                                    </Link>
                                    <button
                                        onClick={() => deleteCV(cv.id)}
                                        className="flex items-center justify-center px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
