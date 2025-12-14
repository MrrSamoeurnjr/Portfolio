import { div } from "framer-motion/client";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    description: string;
    // imageUrl: string;
    image: string;
    alt: string;
    slug: string;
}
export default function ProjectCard({ title, description, image, alt }: ProjectCardProps) {
    return (
        <div className="border border-gray-300 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Image src={image} alt={alt} width={400} height={250} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h2 className="text-2xl font-semibold mb-2">{title}</h2>
                <p className="text-gray-700">{description}</p>
            </div>
        </div>
    );
}