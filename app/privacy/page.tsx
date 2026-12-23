
export const metadata = {
  title: "Privacy Policy | ApplyOrbitA",
  description: "Learn how ApplyOrbitA handles personal information, resumes, and job application data.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you use ApplyOrbitA, we may collect information such as your name, email address, account credentials, resume files, and information related to your job applications.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use the information provided by users to create and manage accounts, provide job and internship opportunities, process applications, improve our platform, and communicate important service updates.",
  },
  {
    title: "3. Resume and Application Privacy",
    content:
      "Resumes and application information may contain personal details. Users should only upload documents they are authorized to share. Access to uploaded resumes and applications should be restricted to authorized personnel and relevant recipients.",
  },
  {
    title: "4. Information Sharing",
    content:
      "We do not treat personal information as publicly available. Information may be shared with relevant parties when necessary to provide requested services, comply with applicable laws, or protect the rights and security of the platform and its users.",
  },
  {
    title: "5. Data Storage and Security",
    content:
      "We take reasonable steps to protect information against unauthorized access, misuse, alteration, and disclosure. However, no online platform can guarantee absolute security.",
  },
  {
    title: "6. Data Retention",
    content:
      "Personal information is retained only for as long as necessary for the purposes for which it was collected, subject to applicable legal and operational requirements.",
  },
  {
    title: "7. Your Privacy Rights",
    content:
      "Depending on applicable law, you may have rights to access, correct, update, or request deletion of your personal information. You can contact us to submit a privacy-related request.",
  },
  {
    title: "8. Cookies and Website Technologies",
    content:
      "Our website may use cookies or similar technologies to support essential functionality and improve the user experience. Any non-essential tracking technologies should be used in accordance with applicable consent requirements.",
  },
  {
    title: "9. Third-Party Services",
    content:
      "ApplyOrbitA may rely on third-party services to operate its platform. Such services may process information as necessary to provide their functions, subject to their applicable privacy terms.",
  },
  {
    title: "10. Changes to This Policy",
    content:
      "We may update this Privacy Policy when our services or legal requirements change. Updated versions will be published on this page along with the revised effective date.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#F8FAFF]">

      {/* Hero Section */}
      <section className="bg-[#0F2D6B] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm text-orange-300 mb-6">
            <span>●</span>
            Your Privacy Matters
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Privacy <span className="text-orange-400">Policy</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-8">
            Your trust matters to us. Learn how ApplyOrbitA
            collects, uses, and protects your personal information.
          </p>

          <p className="text-gray-400 text-sm mt-8">
            Effective Date: December 23, 2026
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-5xl mx-auto px-6 pt-14">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-[#0F2D6B] mb-4">
            Introduction
          </h2>

          <p className="text-gray-600 leading-8">
            Welcome to ApplyOrbitA. We value your privacy and are
            committed to handling your personal information responsibly.
            This Privacy Policy explains what information may be
            collected when you use our website and how that information
            may be used.
          </p>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="space-y-5">

          {sections.map((section) => (
            <div
              key={section.title}
              className="bg-white rounded-2xl p-7 md:p-9 border border-gray-100 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl md:text-2xl font-bold text-[#0F2D6B] mb-4">
                {section.title}
              </h2>

              <p className="text-gray-600 leading-8">
                {section.content}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-[#0F2D6B] rounded-2xl p-9 md:p-12 text-center text-white">

          <h2 className="text-3xl font-bold mb-4">
            Have Privacy Questions?
          </h2>

          <p className="text-gray-300 leading-7 mb-7">
            If you have questions about this Privacy Policy or
            your personal information, contact our team.
          </p>

          <a
            href="mailto:applyorbita@gmail.com"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition"
          >
            Contact Us →
          </a>

          <p className="text-gray-400 text-sm mt-6">
            applyorbita@gmail.com
          </p>

        </div>
      </section>

    </main>
  );
}
