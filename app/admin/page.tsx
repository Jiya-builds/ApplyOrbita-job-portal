
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type CompanyItem = {
  _id: string;
  name: string;
  logo?: string;
  description?: string;
  website?: string;
  location?: string;
};

type JobItem = {
  _id: string;
  title: string;
  company: string;
  location?: string;
  salary?: string;
  type?: string;
  category?: string;
  description?: string;
  applyLink?: string;
};

type CoreValue = {
  title: string;
  description: string;
};

type PricingFeature = {
  title: string;
  description: string;
  orange: boolean;
};

type PricingPlan = {
  country: "usa" | "uk" | "australia";
  title: string;
  oldPrice: string;
  price: string;
  save: string;
  badge: string;
  description: string;
  features: PricingFeature[];
};

type WebsiteContentType = {
  bannerTitle?: string;
  bannerSubtitle?: string;
  bannerImage?: string;
  aboutTitle?: string;
  aboutDescription?: string;
  mission?: string;
  vision?: string;
  coreValues?: CoreValue[];
  pricing?: PricingPlan[];
};

const defaultCoreValues: CoreValue[] = [
  {
    title: "Innovation",
    description:
      "We continuously innovate to create better opportunities for students and companies.",
  },
  {
    title: "Trust",
    description:
      "Building long-term relationships through transparency and reliability.",
  },
  {
    title: "Growth",
    description:
      "Helping individuals and organizations grow together through meaningful careers.",
  },
  {
    title: "Excellence",
    description:
      "Delivering high-quality services with professionalism and dedication.",
  },
];

export default function AdminDashboard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("companies");
  const [companies, setCompanies] = useState<CompanyItem[]>([]);
  const [jobs, setJobs] = useState<JobItem[]>([]);

  // Company form
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [location, setLocation] = useState("");
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(
    null
  );

  // Job form
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [type, setType] = useState("Full Time");
  const [category, setCategory] = useState("Other");
  const [jobDescription, setJobDescription] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  // Website content
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerSubtitle, setBannerSubtitle] = useState("");
  const [bannerImage, setBannerImage] = useState("");
  const [aboutTitle, setAboutTitle] = useState("");
  const [aboutDescription, setAboutDescription] = useState("");
  const [mission, setMission] = useState("");
  const [vision, setVision] = useState("");
  const [coreValues, setCoreValues] = useState<CoreValue[]>(defaultCoreValues);

  const [pricing, setPricing] = useState<PricingPlan[]>([]);
  const [savingContent, setSavingContent] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Load dashboard data
  async function loadData() {
    try {
      const [c, j, w] = await Promise.all([
        fetch("/api/companies"),
        fetch("/api/jobs"),
        fetch("/api/website-content"),
      ]);

      if (c.status === 401 || j.status === 401 || w.status === 401) {
        router.replace("/login");
        return;
      }

      const companyData = await c.json();
      const jobData = await j.json();
      const websiteData = await w.json();

      setCompanies(companyData.companies || []);
      setJobs(jobData.jobs || []);

      if (websiteData.success && websiteData.content) {
        const content: WebsiteContentType = websiteData.content;

        setBannerTitle(content.bannerTitle || "");
        setBannerSubtitle(content.bannerSubtitle || "");
        setBannerImage(content.bannerImage || "");
        setAboutTitle(content.aboutTitle || "");
        setAboutDescription(content.aboutDescription || "");
        setMission(content.mission || "");
        setVision(content.vision || "");

        setCoreValues(
          content.coreValues?.length ? content.coreValues : defaultCoreValues
        );

        // Convert old pricing records safely for the new editor.
        const savedPricing = Array.isArray(content.pricing)
          ? content.pricing
          : [];

        const normalizedPricing: PricingPlan[] = savedPricing.map(
          (plan: any) => ({
            country: ["usa", "uk", "australia"].includes(plan.country)
              ? plan.country
              : "usa",
            title: plan.title || "",
            oldPrice: plan.oldPrice || "",
            price: plan.price || "",
            save: plan.save || "",
            badge: plan.badge || "",
            description: plan.description || "",
            features: Array.isArray(plan.features)
              ? plan.features.map((feature: any) =>
                  typeof feature === "string"
                    ? {
                        title: feature,
                        description: "",
                        orange: false,
                      }
                    : {
                        title: feature.title || "",
                        description: feature.description || "",
                        orange: Boolean(feature.orange),
                      }
                )
              : [],
          })
        );

        setPricing(normalizedPricing);
      }
    } catch (error) {
      console.error("Dashboard loading error:", error);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Reset company form
  function resetCompanyForm() {
    setName("");
    setLogo("");
    setDescription("");
    setWebsite("");
    setLocation("");
    setEditingCompanyId(null);
  }

  // Reset job form
  function resetJobForm() {
    setTitle("");
    setCompany("");
    setJobLocation("");
    setSalary("");
    setType("Full Time");
    setCategory("Other");
    setJobDescription("");
    setApplyLink("");
    setEditingJobId(null);
  }

  // Logout
  async function handleLogout() {
    setLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        router.replace("/login");
        router.refresh();
      } else {
        alert("Logout failed");
      }
    } catch {
      alert("Something went wrong");
    } finally {
      setLoggingOut(false);
    }
  }

  // Save company
  async function saveCompany(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch("/api/companies", {
      method: editingCompanyId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingCompanyId ? { id: editingCompanyId } : {}),
        name,
        logo,
        description,
        website,
        location,
      }),
    });

    if (response.ok) {
      const wasEditing = Boolean(editingCompanyId);
      resetCompanyForm();
      await loadData();
      alert(wasEditing ? "Company updated!" : "Company added!");
    } else {
      alert("Unable to save company");
    }
  }

  // Delete company
  async function deleteCompany(id: string) {
    if (!confirm("Are you sure you want to delete this company?")) return;

    const response = await fetch(`/api/companies?id=${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      await loadData();
      alert("Company deleted!");
    } else {
      alert("Unable to delete company");
    }
  }

  // Save job
  async function saveJob(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch("/api/jobs", {
      method: editingJobId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingJobId ? { id: editingJobId } : {}),
        title,
        company,
        location: jobLocation,
        salary,
        type,
        category,
        description: jobDescription,
        applyLink,
      }),
    });

    if (response.ok) {
      const wasEditing = Boolean(editingJobId);
      resetJobForm();
      await loadData();
      alert(wasEditing ? "Job updated!" : "Job added!");
    } else {
      const data = await response.json().catch(() => null);
      alert(data?.message || "Unable to save job");
    }
  }

  // Delete job
  async function deleteJob(id: string) {
    if (!confirm("Are you sure you want to delete this job?")) return;

    const response = await fetch(`/api/jobs?id=${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      await loadData();
      alert("Job deleted!");
    } else {
      alert("Unable to delete job");
    }
  }

  // Save website content
  async function saveWebsiteContent(e: React.FormEvent) {
    e.preventDefault();
    setSavingContent(true);

    try {
      const response = await fetch("/api/website-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bannerTitle,
          bannerSubtitle,
          bannerImage,
          aboutTitle,
          aboutDescription,
          mission,
          vision,
          coreValues,
          pricing,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Website content saved successfully!");
        await loadData();
      } else {
        alert(data.message || "Unable to save website content");
      }
    } catch (error) {
      console.error("Website content save error:", error);
      alert("Something went wrong while saving content");
    } finally {
      setSavingContent(false);
    }
  }

  // Core Values helpers
  function updateCoreValue(
    index: number,
    field: keyof CoreValue,
    value: string
  ) {
    setCoreValues((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  function addCoreValue() {
    setCoreValues((previous) => [
      ...previous,
      { title: "", description: "" },
    ]);
  }

  function removeCoreValue(index: number) {
    setCoreValues((previous) => previous.filter((_, i) => i !== index));
  }

  // Pricing helpers
  function addPricingPlan() {
    setPricing((previous) => [
      ...previous,
      {
        country: "usa",
        title: "",
        oldPrice: "",
        price: "",
        save: "",
        badge: "",
        description: "",
        features: [],
      },
    ]);
  }

  function updatePricingPlan<K extends keyof PricingPlan>(
    index: number,
    field: K,
    value: PricingPlan[K]
  ) {
    setPricing((previous) =>
      previous.map((plan, i) =>
        i === index ? { ...plan, [field]: value } : plan
      )
    );
  }

  function addPricingFeature(planIndex: number) {
    setPricing((previous) =>
      previous.map((plan, i) =>
        i === planIndex
          ? {
              ...plan,
              features: [
                ...plan.features,
                { title: "", description: "", orange: false },
              ],
            }
          : plan
      )
    );
  }

  function updatePricingFeature(
    planIndex: number,
    featureIndex: number,
    field: keyof PricingFeature,
    value: string | boolean
  ) {
    setPricing((previous) =>
      previous.map((plan, i) =>
        i === planIndex
          ? {
              ...plan,
              features: plan.features.map((feature, j) =>
                j === featureIndex
                  ? { ...feature, [field]: value }
                  : feature
              ),
            }
          : plan
      )
    );
  }

  function removePricingFeature(planIndex: number, featureIndex: number) {
    setPricing((previous) =>
      previous.map((plan, i) =>
        i === planIndex
          ? {
              ...plan,
              features: plan.features.filter((_, j) => j !== featureIndex),
            }
          : plan
      )
    );
  }

  function removePricingPlan(index: number) {
    setPricing((previous) => previous.filter((_, i) => i !== index));
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10 text-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-orange-500 font-semibold">ADMIN PANEL</p>
            <h1 className="text-3xl font-bold mt-2">
              ApplyOrbita Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your website content, companies and jobs
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-60"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-500">Total Companies</p>
            <h2 className="text-3xl font-bold mt-2">
              {companies.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-500">Total Jobs</p>
            <h2 className="text-3xl font-bold mt-2">
              {jobs.length}
            </h2>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {[
            { id: "companies", label: "Companies" },
            { id: "jobs", label: "Jobs" },
            { id: "content", label: "Website Content" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === tab.id
                  ? "bg-orange-500 text-white"
                  : "bg-white border"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Companies */}
        {activeTab === "companies" && (
          <section className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-5">Manage Companies</h2>

            <form onSubmit={saveCompany} className="grid gap-4 mb-8">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Company name *"
                required
                className="rounded-lg border p-3"
              />

              <input
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                placeholder="Company logo URL"
                className="rounded-lg border p-3"
              />

              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Company website URL"
                className="rounded-lg border p-3"
              />

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Company location"
                className="rounded-lg border p-3"
              />

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Company description"
                rows={4}
                className="rounded-lg border p-3"
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  {editingCompanyId ? "Update Company" : "Add Company"}
                </button>

                {editingCompanyId && (
                  <button
                    type="button"
                    onClick={resetCompanyForm}
                    className="border px-5 py-3 rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <h3 className="font-bold text-lg mb-4">Company List</h3>

            <div className="space-y-3">
              {companies.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border rounded-lg p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={`${item.name} logo`}
                        className="w-12 h-12 object-contain rounded border"
                      />
                    )}

                    <div className="min-w-0">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        {item.location || "Location not added"}
                      </p>

                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 break-all"
                        >
                          {item.website}
                        </a>
                      )}

                      {item.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingCompanyId(item._id);
                        setName(item.name);
                        setLogo(item.logo || "");
                        setDescription(item.description || "");
                        setWebsite(item.website || "");
                        setLocation(item.location || "");
                      }}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteCompany(item._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {companies.length === 0 && (
                <p className="text-gray-500">No companies added yet.</p>
              )}
            </div>
          </section>
        )}

        {/* Jobs */}
        {activeTab === "jobs" && (
          <section className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-5">Manage Jobs</h2>

            <form onSubmit={saveJob} className="grid gap-4 mb-8">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Job title *"
                required
                className="rounded-lg border p-3"
              />

              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name *"
                required
                className="rounded-lg border p-3"
              />

              <input
                value={jobLocation}
                onChange={(e) => setJobLocation(e.target.value)}
                placeholder="Job location"
                className="rounded-lg border p-3"
              />

              <input
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Salary (e.g. ₹25,000/month)"
                className="rounded-lg border p-3"
              />

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-lg border p-3 bg-white"
              >
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
              </select>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border p-3 bg-white"
              >
                <option value="Other">Other</option>
                <option value="IT">IT</option>
                <option value="Software Development">
                  Software Development
                </option>
                <option value="Data Science">Data Science</option>
                <option value="Marketing">Marketing</option>
                <option value="Design">Design</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
                <option value="Human Resources">Human Resources</option>
              </select>

              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Job description"
                rows={5}
                className="rounded-lg border p-3"
              />

              <input
                type="url"
                value={applyLink}
                onChange={(e) => setApplyLink(e.target.value)}
                placeholder="Application URL (https://...)"
                className="rounded-lg border p-3"
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  {editingJobId ? "Update Job" : "Add Job"}
                </button>

                {editingJobId && (
                  <button
                    type="button"
                    onClick={resetJobForm}
                    className="border px-5 py-3 rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <h3 className="font-bold text-lg mb-4">Job List</h3>

            <div className="space-y-3">
              {jobs.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border rounded-lg p-4"
                >
                  <div className="min-w-0">
                    <b>{item.title}</b>
                    <p className="text-sm text-gray-500">{item.company}</p>

                    {item.location && (
                      <p className="text-sm text-gray-500">
                        Location: {item.location}
                      </p>
                    )}

                    {item.salary && (
                      <p className="text-sm text-gray-500">
                        Salary: {item.salary}
                      </p>
                    )}

                    <p className="text-sm text-gray-500">
                      {item.type || "Full Time"} | {item.category || "Other"}
                    </p>

                    {item.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {item.description}
                      </p>
                    )}

                    {item.applyLink && (
                      <a
                        href={item.applyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 break-all"
                      >
                        Apply Link
                      </a>
                    )}
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingJobId(item._id);
                        setTitle(item.title);
                        setCompany(item.company);
                        setJobLocation(item.location || "");
                        setSalary(item.salary || "");
                        setType(item.type || "Full Time");
                        setCategory(item.category || "Other");
                        setJobDescription(item.description || "");
                        setApplyLink(item.applyLink || "");
                      }}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteJob(item._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {jobs.length === 0 && (
                <p className="text-gray-500">No jobs added yet.</p>
              )}
            </div>
          </section>
        )}

        {/* Website Content */}
        {activeTab === "content" && (
          <section className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-2">
              Manage Website Content
            </h2>

            <p className="text-gray-500 text-sm mb-6">
              Edit your homepage and company information here.
            </p>

            <form onSubmit={saveWebsiteContent} className="grid gap-5">

              {/* Homepage Banner */}
              <div className="border rounded-xl p-5 grid gap-4">
                <h3 className="font-bold text-lg">Homepage Banner</h3>

                <input
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  placeholder="Banner heading"
                  className="rounded-lg border p-3"
                />

                <textarea
                  value={bannerSubtitle}
                  onChange={(e) => setBannerSubtitle(e.target.value)}
                  placeholder="Banner subtitle"
                  rows={3}
                  className="rounded-lg border p-3"
                />

                <input
                  type="url"
                  value={bannerImage}
                  onChange={(e) => setBannerImage(e.target.value)}
                  placeholder="Banner image URL"
                  className="rounded-lg border p-3"
                />

                {bannerImage && (
                  <img
                    src={bannerImage}
                    alt="Banner preview"
                    className="max-h-48 w-full object-cover rounded-lg border"
                  />
                )}
              </div>

              {/* About Us */}
              <div className="border rounded-xl p-5 grid gap-4">
                <h3 className="font-bold text-lg">About Us</h3>

                <input
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                  placeholder="About section heading"
                  className="rounded-lg border p-3"
                />

                <textarea
                  value={aboutDescription}
                  onChange={(e) => setAboutDescription(e.target.value)}
                  placeholder="About ApplyOrbita description"
                  rows={5}
                  className="rounded-lg border p-3"
                />
              </div>

              {/* Mission and Vision */}
              <div className="border rounded-xl p-5 grid gap-4">
                <h3 className="font-bold text-lg">Mission & Vision</h3>

                <textarea
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  placeholder="Our Mission"
                  rows={4}
                  className="rounded-lg border p-3"
                />

                <textarea
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  placeholder="Our Vision"
                  rows={4}
                  className="rounded-lg border p-3"
                />
              </div>

              {/* Core Values */}
              <div className="border rounded-xl p-5 grid gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-bold text-lg">Core Values</h3>

                  <button
                    type="button"
                    onClick={addCoreValue}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    + Add Value
                  </button>
                </div>

                {coreValues.map((value, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 grid gap-3"
                  >
                    <p className="font-semibold">Value {index + 1}</p>

                    <input
                      value={value.title}
                      onChange={(e) =>
                        updateCoreValue(index, "title", e.target.value)
                      }
                      placeholder="Value title"
                      className="rounded-lg border p-3"
                    />

                    <textarea
                      value={value.description}
                      onChange={(e) =>
                        updateCoreValue(index, "description", e.target.value)
                      }
                      placeholder="Value description"
                      rows={3}
                      className="rounded-lg border p-3"
                    />

                    <button
                      type="button"
                      onClick={() => removeCoreValue(index)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg w-fit"
                    >
                      Remove Value
                    </button>
                  </div>
                ))}

                {coreValues.length === 0 && (
                  <p className="text-sm text-gray-500">
                    No core values added yet.
                  </p>
                )}
              </div>

              {/* Pricing */}
              <div className="border rounded-xl p-5 grid gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg">Pricing Plans</h3>
                    <p className="text-sm text-gray-500">
                      Manage plans separately for USA, UK and Australia.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={addPricingPlan}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    + Add Plan
                  </button>
                </div>

                {pricing.map((plan, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 grid gap-3"
                  >
                    <h4 className="font-semibold">Plan {index + 1}</h4>

                    <label className="font-medium text-sm">Country</label>

                    <select
                      value={plan.country}
                      onChange={(e) =>
                        updatePricingPlan(
                          index,
                          "country",
                          e.target.value as PricingPlan["country"]
                        )
                      }
                      className="rounded-lg border p-3 bg-white"
                    >
                      <option value="usa">USA</option>
                      <option value="uk">UK</option>
                      <option value="australia">Australia</option>
                    </select>

                    <input
                      value={plan.title}
                      onChange={(e) =>
                        updatePricingPlan(index, "title", e.target.value)
                      }
                      placeholder="Plan name"
                      className="rounded-lg border p-3"
                    />

                    <input
                      value={plan.oldPrice}
                      onChange={(e) =>
                        updatePricingPlan(index, "oldPrice", e.target.value)
                      }
                      placeholder="Old price (e.g. $449)"
                      className="rounded-lg border p-3"
                    />

                    <input
                      value={plan.price}
                      onChange={(e) =>
                        updatePricingPlan(index, "price", e.target.value)
                      }
                      placeholder="Current price (e.g. $349)"
                      className="rounded-lg border p-3"
                    />

                    <input
                      value={plan.save}
                      onChange={(e) =>
                        updatePricingPlan(index, "save", e.target.value)
                      }
                      placeholder="Saving (e.g. 22%)"
                      className="rounded-lg border p-3"
                    />

                    <input
                      value={plan.badge}
                      onChange={(e) =>
                        updatePricingPlan(index, "badge", e.target.value)
                      }
                      placeholder="Badge (e.g. Most Popular)"
                      className="rounded-lg border p-3"
                    />

                    <textarea
                      value={plan.description}
                      onChange={(e) =>
                        updatePricingPlan(index, "description", e.target.value)
                      }
                      placeholder="Plan description"
                      rows={2}
                      className="rounded-lg border p-3"
                    />

                    {/* Features */}
                    <div className="border rounded-lg p-3 grid gap-3">
                      <div className="flex justify-between items-center gap-2">
                        <h5 className="font-semibold">Plan Features</h5>

                        <button
                          type="button"
                          onClick={() => addPricingFeature(index)}
                          className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm"
                        >
                          + Add Feature
                        </button>
                      </div>

                      {plan.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="border rounded-lg p-3 grid gap-3"
                        >
                          <input
                            value={feature.title}
                            onChange={(e) =>
                              updatePricingFeature(
                                index,
                                featureIndex,
                                "title",
                                e.target.value
                              )
                            }
                            placeholder="Feature title"
                            className="rounded-lg border p-3"
                          />

                          <input
                            value={feature.description}
                            onChange={(e) =>
                              updatePricingFeature(
                                index,
                                featureIndex,
                                "description",
                                e.target.value
                              )
                            }
                            placeholder="Feature description"
                            className="rounded-lg border p-3"
                          />

                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={feature.orange}
                              onChange={(e) =>
                                updatePricingFeature(
                                  index,
                                  featureIndex,
                                  "orange",
                                  e.target.checked
                                )
                              }
                            />
                            Highlight this feature in orange
                          </label>

                          <button
                            type="button"
                            onClick={() =>
                              removePricingFeature(index, featureIndex)
                            }
                            className="bg-red-600 text-white px-3 py-2 rounded-lg w-fit text-sm"
                          >
                            Remove Feature
                          </button>
                        </div>
                      ))}

                      {plan.features.length === 0 && (
                        <p className="text-sm text-gray-500">
                          No features added.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removePricingPlan(index)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg w-fit"
                    >
                      Remove Plan
                    </button>
                  </div>
                ))}

                {pricing.length === 0 && (
                  <p className="text-sm text-gray-500">
                    No pricing plans added yet.
                  </p>
                )}
              </div>

              {/* Save */}
              <button
                type="submit"
                disabled={savingContent}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-60"
              >
                {savingContent ? "Saving..." : "Save Website Content"}
              </button>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}
