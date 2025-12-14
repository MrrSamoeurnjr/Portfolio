import Navbar from "../components/Navbar";
import AnimateSection from "@/app/components/AnimateSection";
export default function ContactPage() {
    return (
      <AnimateSection>
        <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-8">Get in Touch</h1>
        <p className="text-xl text-gray-700 mb-12">
          I'm always open to discussing new opportunities, collaborations, or just chatting about design.
        </p>
        <div className="space-y-6 text-lg">
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:your.email@gmail.com" className="text-blue-600 hover:underline">
              your.email@gmail.com
            </a>
          </p>
          <p>
            <strong>LinkedIn:</strong>{' '}
            <a 
              href="https://www.linkedin.com/in/your-profile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              linkedin.com/in/your-profile
            </a>
          </p>
          <p>
            <strong>Location:</strong> Baku, Azerbaijan
          </p>
        </div>
      </main>
    </div>
      </AnimateSection>
    )
}