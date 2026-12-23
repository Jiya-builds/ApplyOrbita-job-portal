
export const metadata = {
  title: "Terms & Conditions | ApplyOrbitA",
  description: "Read the terms and conditions for using ApplyOrbitA's job and internship platform.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using ApplyOrbitA, you agree to these Terms and Conditions. If you do not agree with these terms, please discontinue using the platform.",
  },
  {
    title: "2. About ApplyOrbitA",
    content:
      "ApplyOrbitA is an online platform designed to help students and professionals discover internship and job opportunities and manage their applications.",
  },
  {
    title: "3. Account Registration",
    content:
      "Users may need to create an account to access certain platform features. You are responsible for providing accurate information and maintaining the confidentiality of your login credentials.",
  },
  {
    title: "4. User Responsibilities",
    content:
      "You agree to provide truthful, accurate, and updated information. You must not impersonate another person, submit misleading information, misuse the platform, or attempt unauthorized access to other accounts or systems.",
  },
  {
    title: "5. Resume and Profile Information",
    content:
      "Users are responsible for ensuring that their uploaded resumes and profile information are accurate and that they have permission to share the information contained in those documents.",
  },
  {
    title: "6. Job and Internship Applications",
    content:
      "ApplyOrbitA provides access to job and internship opportunities. Submitting an application does not guarantee an interview, selection, internship, or employment. Recruitment decisions remain with the respective employers or organizations.",
  },
  {
    title: "7. Platform Usage",
    content:
      "Users must not use ApplyOrbitA for fraudulent activities, distribute harmful content, interfere with platform functionality, or violate applicable laws while using our services.",
  },
  {
    title: "8. Intellectual Property",
    content:
      "The ApplyOrbitA brand, website design, original content, and platform materials are protected by applicable intellectual property laws. Users must not reproduce or commercially exploit these materials without appropriate permission.",
  },
  {
    title: "9. Account Suspension or Termination",
    content:
      "We may restrict or suspend access to accounts where misuse, security concerns, violations of these terms, or legal requirements make such action necessary, subject to applicable law.",
  },
  {
    title: "10. Third-Party Services and Links",
    content:
      "Our platform may contain links to external websites or third-party services. ApplyOrbitA does not control those services and users should review their respective terms and privacy policies.",
  },
  {
    title: "11. Limitation of Liability",
    content:
      "To the extent permitted by applicable law, ApplyOrbitA is not responsible for employment decisions made by third parties, inaccurate information provided by users or external organizations, or interruptions beyond our reasonable control.",
  },
  {
    title: "12. Changes to These Terms",
    content:
      "We may update these Terms and Conditions from time to time. Changes will be published on this page. Continued use of the platform after applicable changes take effect will be subject to the updated terms.",
  },
  {
    title: "13. Contact Information",
    content:
      "For questions regarding these Terms and Conditions, please contact us at applyorbita@gmail.com.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFF]">

      {/* Hero Section */}
      <section className="bg-[#0F2D6B] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm text-orange-300 mb-6">
            <span>●</span>
            Clear & Transparent Guidelines
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Terms & <span className="text-orange-400">Conditions</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-8">
            Please read these terms carefully before using
            ApplyOrbitA and accessing our career opportunities.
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
            Welcome to ApplyOrbitA. These Terms and Conditions
            explain the rules and guidelines governing your use
            of our website, services, and career-related features.
          </p>
        </div>
      </section>

      {/* Terms Sections */}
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
            Need Help Understanding Our Terms?
          </h2>

          <p className="text-gray-300 leading-7 mb-7">
            If you have any questions about these Terms and Conditions,
            feel free to contact our team.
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
