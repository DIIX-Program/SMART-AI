import type { Metadata } from "next";
import { Inter, Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import AuthProvider from "../src/components/AuthProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SmartCV AI - Tạo CV Thông Minh với AI",
  description: "Sử dụng trí tuệ nhân tạo để tạo ra CV chuyên nghiệp, tối ưu hóa cho từng vị trí công việc và thu hút nhà tuyển dụng.",
  keywords: "CV, resume, AI, trí tuệ nhân tạo, tạo CV, CV online, CV miễn phí",
  authors: [{ name: "SmartCV AI Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "SmartCV AI - Tạo CV Thông Minh với AI",
    description: "Sử dụng trí tuệ nhân tạo để tạo ra CV chuyên nghiệp, tối ưu hóa cho từng vị trí công việc và thu hút nhà tuyển dụng.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${inter.variable} ${poppins.variable} ${playfair.variable} font-sans antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
