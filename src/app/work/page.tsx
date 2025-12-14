import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import Link from "next/link";

export default function WorkPage() {
    return (
        <div className="min-h-screen bg-white">
      <Navbar />
      <Hero /> {/* Optional: keep name/title here */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-16">
            <Link href={`/work/avocademy`}>
            <ProjectCard
            title="Avocademy Mentor Portal"
            description="UX Research, UX & UI Design: A CRM (Customer Relationship Management) Portal Project to bring smoother student management experience for mentors."
            image="/images/avocademy.jpg"
            alt="Mentors in a meeting"
            slug="avocademy"
          />
            </Link>
          <Link href={`/work/maysha`}>
          <ProjectCard
            title="Maysha"
            description="UX Research, UX Design, UI Design: A desktop-mobile responsive website for a fashion-forward brand specialized in chic hand-crocheted clothing."
            image="/images/maysha.jpg"
            alt="Fashion model portrait"
            slug="maysha"
          />
          </Link>
          {/* Add more projects here later */}
        </div>
      </main>
    </div>
    )
}