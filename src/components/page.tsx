import Navbar from "@/components/Navbar";
import ResumeForm from "@/components/ResumeForm";


export default function CreatePage() {
  return (
    <div>
      <Navbar />
      <main className="max-w-3xl mx-auto mt-6">
        <h2 className="text-2xl font-semibold mb-4">Tạo CV bằng AI</h2>
        <ResumeForm />
      </main>
    </div>
  );
}
