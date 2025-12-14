"use client";

import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import AnimateSection from '@/app/components/AnimateSection';

interface Project {
  title: string;
  role: string;
  description: string;
  heroImage: string;
  problem: string;
  research: string;
  results: string;
  learnings: string;
  researchImages?: string[];
  wireframeImages?: string[];
  finalImages?: string[];
}

const projects: Record<string, Project> = {
  avocademy: {
    title: 'Avocademy Mentor Portal',
    role: 'UX Research, UX & UI Design',
    description: 'A CRM Portal to bring smoother student management experience for mentors.',
    heroImage: '/images/avocademy.jpg',
    problem: 'Mentors at Avocademy were spending too much time on administrative tasks like tracking student progress, scheduling sessions, and communicating feedback. This reduced time for actual mentoring and led to mentor burnout.',
    research: 'Conducted user interviews with 12 mentors and 20 students. Created personas, empathy maps, and customer journey maps to identify key pain points in the current workflow.',
    results: 'Reduced administrative time by 40%, increased mentor satisfaction scores by 35%, and improved student-mentor communication efficiency.',
    learnings: 'Validating assumptions early through rapid prototyping saved significant rework. Close collaboration with developers ensured feasibility without compromising UX.',
    researchImages: [
      'https://assets.visme.co/templates/banners/thumbnails/i_Online-Learning-Platform-Customer-Persona_full.jpg',
      'https://www.uxdesigninstitute.com/blog/wp-content/uploads/2024/11/IMG_5106.jpeg',
      'http://gamestorming.com/wp-content/uploads/2017/07/Empathy-Map-006-PNG.png',
      'https://assets.justinmind.com/wp-content/uploads/2019/10/user-journey-map-example.png',
    ],
    wireframeImages: [
      'https://i.pinimg.com/736x/15/1e/91/151e91b106809e95949fdc02596aa6c7.jpg',
      'https://cdn.dribbble.com/userupload/42089783/file/original-909c52552cf324e26892a759ceaefa96.png?resize=400x0',
      'https://www.researchgate.net/publication/361968098/figure/fig5/AS:11431281095870821@1668051127498/Wireframe-Low-Fidelity-SIMAK-WEB.jpg',
    ],
    finalImages: [
      'https://limeup.io/wp-content/uploads/2022/08/CRM-high-fidelity-wireframe.webp',
      'https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/397901569/original/49a47eb77ea20d3c90c708de5308caa5a6f57e99/ui-ux-design-for-dashboard-web-application-saas-crm.png',
      'https://limeup.io/wp-content/uploads/2022/08/Important-features-highlight-example.webp',
      'https://mir-s3-cdn-cf.behance.net/project_modules/1400/8e427a83004519.5d2ef81a41825.png',
    ],
  },
  maysha: {
    title: 'Maysha',
    role: 'UX Research, UX Design, UI Design',
    description: 'Desktop-mobile responsive website for a fashion-forward brand specialized in chic hand-crocheted clothing.',
    heroImage: '/images/maysha.jpg',
    problem: 'The existing website had poor mobile experience, confusing navigation, and low conversion rates for a niche hand-crafted fashion brand targeting young women.',
    research: 'User surveys with 50 potential customers, competitive analysis, and card sorting to optimize information architecture.',
    results: '35% increase in mobile conversions, 25% lower bounce rate, and higher engagement with product stories.',
    learnings: 'Emphasizing craftsmanship through micro-interactions and storytelling significantly boosted emotional connection and sales for artisanal products.',
    researchImages: [
      'https://d1le3ohiuslpz1.cloudfront.net/skillcrush/wp-content/uploads/2022/10/Luca-Mellor-User-Persona-scaled.jpg.webp',
      'https://media.nngroup.com/media/editor/2022/12/08/empathy-map-with-coding.jpg',
    ],
    wireframeImages: [
      'https://cdn.logojoy.com/wp-content/uploads/20240521205831/fashion-ecommerce-website-wireframe-600x450.jpg',
      'https://d1tzxux72fvryy.cloudfront.net/Mb33f80552f9ecdb31a7f8bd61457574e1724331141208/preview/thumb/Mb33f80552f9ecdb31a7f8bd61457574e1724331141208.png',
      'https://d1tzxux72fvryy.cloudfront.net/M4727670360eaf1e1e930c63e28a483691724331095222/preview/M4727670360eaf1e1e930c63e28a483691724331095222.png',
      'http://www.sketchappsources.com/resources/source-image/ecomerce-app-ui-kit-ghevond.jpg',
    ],
    finalImages: [
      'https://s3-alpha.figma.com/hub/file/4874171204/c30c3b96-b33e-423c-961b-0b6ca23f64ce-cover.png',
      'https://miro.medium.com/v2/resize:fit:1400/1*VE_SUJMVmtP_oDzCuNIlPQ.png',
      'https://miro.medium.com/v2/resize:fit:1400/1*-0czmw_yvH15wNnYg57fvw.png',
      'https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/b572ca2fa1a424053d82d59984ecbffadf604149',
      'https://agentestudio.com/uploads/ckeditor/pictures/1807/atterley.jpg',
    ],
  },
};

export default function CaseStudy() {
  const params = useParams();
  const slug = params.slug as string;

  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Back Link */}
        <Link href="/work" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Work
        </Link>

        {/* Hero */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <p className="text-xl text-gray-600 mb-8">{project.role}</p>
        <p className="text-lg text-gray-700 mb-12 max-w-3xl">{project.description}</p>

        <div className="relative w-full h-96 md:h-[70vh] mb-16">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            className="object-cover rounded-lg"
            priority
          />
        </div>

        {/* Problem */}
        <AnimateSection>
          <h2 className="text-3xl font-bold mb-6">The Problem</h2>
          <p className="text-lg text-gray-700 max-w-3xl">{project.problem}</p>
        </AnimateSection>

        {/* Research & User Insights */}
        <AnimateSection delay={0.1}>
          <h2 className="text-3xl font-bold mb-6">Research & User Insights</h2>
          <p className="text-lg text-gray-700 max-w-3xl mb-12">{project.research}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.researchImages?.map((src, i) => (
              <div key={i} className="relative w-full h-96 md:h-125">
                <Image
                  src={src}
                  alt={`Research visual ${i + 1} - ${project.title}`}
                  fill
                  className="object-contain rounded-lg shadow-lg"
                />
              </div>
            ))}
          </div>
        </AnimateSection>

        {/* Wireframes & Prototypes */}
        <AnimateSection delay={0.3}>
          <h2 className="text-3xl font-bold mb-6">Wireframes & Prototypes</h2>
          <p className="text-sm text-gray-600 mb-8 italic">Low-fidelity to high-fidelity iteration process</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.wireframeImages?.map((src, i) => (
              <div key={i} className="relative w-full h-96">
                <Image
                  src={src}
                  alt={`Wireframe/Prototype ${i + 1}`}
                  fill
                  className="object-contain rounded-lg shadow-md"
                />
              </div>
            ))}
          </div>
        </AnimateSection>

        {/* Final Designs */}
        <AnimateSection delay={0.5}>
          <h2 className="text-3xl font-bold mb-6">Final Designs</h2>
          <p className="text-sm text-gray-600 mb-8 italic">Polished, responsive screens</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.finalImages?.map((src, i) => (
              <div key={i} className="relative w-full h-96 md:h-125">
                <Image
                  src={src}
                  alt={`Final design screen ${i + 1}`}
                  fill
                  className="object-contain rounded-lg shadow-lg"
                />
              </div>
            ))}
          </div>
        </AnimateSection>

        {/* Results & Learnings */}
        <AnimateSection delay={0.7}>
          <h2 className="text-3xl font-bold mb-6">Results & Learnings</h2>
          <p className="text-lg text-gray-700 max-w-3xl mb-8">{project.results}</p>
          <p className="text-lg text-gray-700 max-w-3xl">{project.learnings}</p>
        </AnimateSection>
      </main>
    </div>
  );
}