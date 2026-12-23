
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0F2D6B] text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">

          {/* Company */}
          <div>
            <Image
              src="/logo.jpeg"
              alt="ApplyOrbitA Logo"
              width={180}
              height={60}
              className="bg-white rounded-lg p-2"
            />

            <p className="mt-6 text-gray-300 leading-7">
              ApplyOrbitA helps students and professionals discover
              internships, jobs, and career opportunities with ease.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li><Link href="/about" className="hover:text-orange-400">About</Link></li>
              <li><Link href="/services" className="hover:text-orange-400">Services</Link></li>
              <li><Link href="/careers" className="hover:text-orange-400">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-orange-400">Contact</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/privacy" className="hover:text-orange-400 transition">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms" className="hover:text-orange-400 transition">
                  Terms & Conditions
                </Link>
              </li>

              <li className="hover:text-orange-400 cursor-pointer">
                Support
              </li>

              <li className="hover:text-orange-400 cursor-pointer">
                FAQs
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Contact
            </h3>

            <p className="text-gray-300">
              applyorbita@gmail.com
            </p>

            <p className="mt-3 text-gray-300">
              India
            </p>

            <div className="flex gap-4 mt-8">
              {["F", "L", "I"].map((item) => (
                <div
                  key={item}
                  className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center cursor-pointer hover:scale-110 transition"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-14 pt-8 text-center text-gray-400">
          © 2026 ApplyOrbitA. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
