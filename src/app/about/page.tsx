import Navbar from "../components/Navbar";
import AnimateSection from "@/app/components/AnimateSection";
export default function AboutPage() {
    return (
      <AnimateSection>
        <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-8">About Me</h1>
        <div className="prose prose-lg text-gray-700 space-y-6">
          <p>
            I'm a Product Designer based in Baku, Azerbaijan with 6+ years of experience in the UX/UI industry. 
            I previously graduated from the World Economics faculty.
          </p>
          <p>
            While studying for my master's, I started learning graphic design & 3D in 2016. 
            In early 2017, I got my first design job in graphics at an agency, but at the same time, 
            the UX/UI design field began inspiring me deeply.
          </p>
          <p>
            That was the beginning of the adventure — I took a range of online UX/UI design courses 
            to improve my skill set and worked on projects in different studios, remote teams, 
            and freelance gigs with amazing development teams.
          </p>
          <p>
            Now I'm looking for enthusiastic, energetic teams that can create a new path in the modern tech industry 
            and contribute to each other's growth.
          </p>
          <p className="font-semibold">
            Let's build meaningful products together.
          </p>
        </div>
      </main>
    </div>
      </AnimateSection>
    )
}
   