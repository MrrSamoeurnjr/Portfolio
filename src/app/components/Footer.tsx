import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-8 text-center sm:text-left">
          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/work" className="text-gray-600 hover:text-black transition">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-black transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-black transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-gray-600 hover:text-black transition">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.linkedin.com/in/your-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://dribbble.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition"
                >
                  Dribbble
                </a>
              </li>
              <li>
                <a
                  href="https://behance.net/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition"
                >
                  Behance
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition"
                >
                  Twitter / X
                </a>
              </li>
            </ul>
          </div>

          {/* Location / Availability */}
          <div className="sm:text-left lg:text-right">
            <p className="text-sm text-gray-500">
              Open to new opportunities<br />
              Based in Baku, Azerbaijan
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Benny Sun. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}