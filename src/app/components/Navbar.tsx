import Link from 'next/link';



export default function Navbar() {
  return (
    <nav className="flex justify-center items-center py-8 border-b border-gray-200">
      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-base md:text-lg font-medium uppercase tracking-wider">
        <li>
          <Link href="/work" className="hover:text-blue-600 transition">
            Work
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-600 transition">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </li>
        <li>
          <Link href="/resume" className="hover:text-blue-600 transition">
            Resume
          </Link>
        </li>
        <li>
          <Link
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            LinkedIn
          </Link>
        </li>
      </ul>
    </nav>
  );
}