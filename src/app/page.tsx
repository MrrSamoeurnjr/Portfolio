import Image from "next/image";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <Hero />
      <main className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProjectCard
          title="Avocademy Mentor Portal"
          description="UX Research, UX & Ui Design: A CRM (Customer Relationship Management) Portal Project to bring smoother student management experience for mentors."
          image="/images/avocademy.jpg"
          alt="Mentors in a meeting" slug={""}        />
        <ProjectCard
          title="Maysha"
          description="UX Research, UX Design, Ui Design: A desktop-mobile responsive website for a fashion-forward brand specialized in chic hand-crocheted clothing."
          image="/images/maysha.jpg"
          alt="Woman portrait" slug={""}        />
      </main>
    </div>
  );
}
