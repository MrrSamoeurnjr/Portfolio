import Navbar from "../components/Navbar";
import AnimateSection from "@/app/components/AnimateSection";

export default function ResumePage() {
  return (
     <AnimateSection>
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 px-6 py-8">
        <iframe
          src="/resume.pdf"
          className="w-full h-screen border-0"
          title="Resume"
        />
      </main>
    </div>
      </AnimateSection>
  );
}