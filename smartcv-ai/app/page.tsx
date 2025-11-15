import Link from "next/link";
import Navbar from "../src/components/Navbar";
import { ArrowRight, Sparkles, FileText, Eye, Zap, Star, Users, Award, Clock, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />

      {/* Hero Section */}
      <main className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-pink-400/20 to-blue-600/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-blue-200 text-sm font-medium mb-8 border border-blue-200/50 dark:border-blue-700/50">
              <Zap className="w-4 h-4 mr-2" />
              Powered by AI Technology
            </div>

            {/* Main Heading */}
            <h1 className="font-heading text-6xl lg:text-8xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight">
              Tạo CV Thông Minh
              <br />
              <span className="text-5xl lg:text-7xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Trong Vài Phút
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Sử dụng trí tuệ nhân tạo để tạo ra CV chuyên nghiệp, 
              tối ưu hóa cho từng vị trí công việc và thu hút nhà tuyển dụng.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Link
                href="/templates"
                className="group flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
              >
                <Sparkles className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
                Tạo CV với AI
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/templates"
                className="flex items-center px-10 py-5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-2xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:shadow-lg"
              >
                <Eye className="mr-3 w-5 h-5" />
                Xem Mẫu CV
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-20">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Mẫu CV Đẹp</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">AI</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Tối Ưu Hóa</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">100%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Miễn Phí</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">5min</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Hoàn Thành</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Tại sao chọn SmartCV AI?
            </h2>
            <p className="font-body text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Công nghệ AI tiên tiến giúp bạn tạo CV chuyên nghiệp và thu hút nhà tuyển dụng
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                AI Thông Minh
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                Sử dụng công nghệ AI tiên tiến để phân tích và tối ưu hóa CV của bạn cho từng vị trí cụ thể, tăng cơ hội được tuyển dụng.
              </p>
            </div>

            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Mẫu CV Đẹp Mắt
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                Hơn 10 mẫu CV được thiết kế chuyên nghiệp, hiện đại và phù hợp với nhiều ngành nghề khác nhau.
              </p>
            </div>

            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Nhanh Chóng & Dễ Dàng
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                Tạo CV hoàn chỉnh chỉ trong vài phút với giao diện thân thiện và hướng dẫn từng bước chi tiết.
              </p>
            </div>

            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Chuyên Nghiệp
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                CV được tối ưu hóa theo chuẩn quốc tế, phù hợp với yêu cầu của các công ty hàng đầu.
              </p>
            </div>

            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Được Tin Dùng
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                Hàng nghìn người dùng đã tin tưởng và sử dụng SmartCV AI để tạo CV thành công.
              </p>
            </div>

            <div className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Tiết Kiệm Thời Gian
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-300 leading-relaxed">
                Không cần mất hàng giờ để thiết kế CV, AI sẽ làm tất cả cho bạn trong vài phút.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Cách thức hoạt động
            </h2>
            <p className="font-body text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Chỉ với 3 bước đơn giản, bạn đã có CV chuyên nghiệp
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Chọn Mẫu CV
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-400">
                Chọn từ hơn 10 mẫu CV đẹp mắt, phù hợp với ngành nghề của bạn
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Nhập Thông Tin
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-400">
                Điền thông tin cá nhân, kinh nghiệm và kỹ năng của bạn
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                AI Tối Ưu Hóa
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-400">
                AI sẽ phân tích và tối ưu hóa CV của bạn, sau đó tải xuống PDF
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6">
            Sẵn sàng tạo CV chuyên nghiệp?
          </h2>
          <p className="font-body text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Tham gia hàng nghìn người dùng đã thành công với SmartCV AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/templates"
              className="flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
            >
              <Sparkles className="mr-2 w-5 h-5" />
              Bắt đầu ngay
            </Link>
            <Link
              href="/auth/signup"
              className="flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              <Users className="mr-2 w-5 h-5" />
              Đăng ký miễn phí
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">SmartCV AI</span>
              </div>
              <p className="text-gray-400">
                Tạo CV chuyên nghiệp với AI trong vài phút
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Sản phẩm</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/templates" className="hover:text-white transition-colors">Mẫu CV</Link></li>
                <li><Link href="/create" className="hover:text-white transition-colors">Tạo CV</Link></li>
                <li><Link href="/preview" className="hover:text-white transition-colors">Xem trước</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hỗ trợ</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Trợ giúp</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Liên hệ</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Tài khoản</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/auth/signin" className="hover:text-white transition-colors">Đăng nhập</Link></li>
                <li><Link href="/auth/signup" className="hover:text-white transition-colors">Đăng ký</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SmartCV AI. Tạo CV thông minh với AI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
