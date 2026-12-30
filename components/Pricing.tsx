
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Zap } from "lucide-react";

type CountryKey = "usa" | "uk" | "australia";

type Feature = {
  title: string;
  description: string;
  orange: boolean;
};

type Plan = {
  title: string;
  oldPrice: string;
  price: string;
  save: string;
  badge: string;
  description?: string;
  features: Feature[];
};

type CountryData = {
  country: string;
  flag: string;
  description: string;
  plans: Plan[];
};

const createFeatures = (country: string): Feature[][] => [
  [
    {
      title: "30 Applications per Week",
      description: `We find and apply to suitable ${country} jobs every week.`,
      orange: true,
    },
    {
      title: "Job Search & Applications",
      description: "We identify relevant openings and support applications for your target roles.",
      orange: false,
    },
    {
      title: "LinkedIn Profile Optimization",
      description: "Optimize your profile to showcase your skills and attract recruiters.",
      orange: false,
    },
    {
      title: "Resume Optimization",
      description: "Improve your resume to highlight relevant skills and experience.",
      orange: false,
    },
    {
      title: "Interview Preparation",
      description: "Get resources and guidance to prepare for upcoming interviews.",
      orange: false,
    },
  ],
  [
    {
      title: "60 Applications per Week",
      description: `Extended job search and application support across ${country}.`,
      orange: true,
    },
    {
      title: "Everything in Professional",
      description: "Includes all Professional plan services.",
      orange: false,
    },
    {
      title: "Cover Letter Support",
      description: "Personalized cover letter support for your applications.",
      orange: false,
    },
    {
      title: "Recruiter Outreach",
      description: "Support with reaching out to relevant recruiters.",
      orange: false,
    },
    {
      title: "Portfolio Website",
      description: "A personal website to showcase your projects, skills, and achievements.",
      orange: false,
    },
  ],
];

const defaultPricing: Record<CountryKey, CountryData> = {
  usa: {
    country: "United States",
    flag: "🇺🇸",
    description: "Choose the recruitment package that best matches your career goals in the United States.",
    plans: [
      {
        title: "PROFESSIONAL",
        oldPrice: "$449",
        price: "$349",
        save: "Save 22%",
        badge: "ECONOMICAL",
        features: createFeatures("the United States")[0],
      },
      {
        title: "EXECUTIVE",
        oldPrice: "$699",
        price: "$599",
        save: "Save 14%",
        badge: "MOST POPULAR",
        features: createFeatures("the United States")[1],
      },
    ],
  },
  uk: {
    country: "United Kingdom",
    flag: "🇬🇧",
    description: "Choose the recruitment package that best matches your career goals in the United Kingdom.",
    plans: [
      {
        title: "PROFESSIONAL",
        oldPrice: "£379",
        price: "£320",
        save: "Save 16%",
        badge: "ECONOMICAL",
        features: createFeatures("the United Kingdom")[0],
      },
      {
        title: "EXECUTIVE",
        oldPrice: "£579",
        price: "£499",
        save: "Save 14%",
        badge: "MOST POPULAR",
        features: createFeatures("the United Kingdom")[1],
      },
    ],
  },
  australia: {
    country: "Australia",
    flag: "🇦🇺",
    description: "Choose the recruitment package that best matches your career goals in Australia.",
    plans: [
      {
        title: "PROFESSIONAL",
        oldPrice: "A$599",
        price: "A$499",
        save: "Save 17%",
        badge: "ECONOMICAL",
        features: createFeatures("Australia")[0],
      },
      {
        title: "EXECUTIVE",
        oldPrice: "A$899",
        price: "A$799",
        save: "Save 11%",
        badge: "MOST POPULAR",
        features: createFeatures("Australia")[1],
      },
    ],
  },
};

const countries: {
  key: CountryKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: "usa",
    title: "United States",
    subtitle: "USA Career Opportunities",
  },
  {
    key: "uk",
    title: "United Kingdom",
    subtitle: "UK Career Opportunities",
  },
  {
    key: "australia",
    title: "Australia",
    subtitle: "Australian Career Opportunities",
  },
];

function normalizePlan(plan: any): Plan {
  return {
    title: String(plan?.title || ""),
    oldPrice: String(plan?.oldPrice || ""),
    price: String(plan?.price || ""),
    save: String(plan?.save || ""),
    badge: String(plan?.badge || ""),
    description: String(plan?.description || ""),
    features: Array.isArray(plan?.features)
      ? plan.features.map((feature: any) =>
          typeof feature === "string"
            ? {
                title: feature,
                description: "",
                orange: false,
              }
            : {
                title: String(feature?.title || ""),
                description: String(feature?.description || ""),
                orange: Boolean(feature?.orange),
              }
        )
      : [],
  };
}

export default function Pricing() {
  const [selectedCountry, setSelectedCountry] =
    useState<CountryKey>("usa");

  const [pricing, setPricing] =
    useState<Record<CountryKey, CountryData>>(defaultPricing);

  useEffect(() => {
    let active = true;

    async function loadPricing() {
      try {
        const response = await fetch("/api/website-content/public", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const result = await response.json();

        if (!result.success || !Array.isArray(result.content?.pricing)) {
          return;
        }

        const savedPlans = result.content.pricing;
        const updatedPricing = { ...defaultPricing };

        (["usa", "uk", "australia"] as CountryKey[]).forEach(
          (countryKey) => {
            const countryPlans = savedPlans
              .filter((plan: any) => plan.country === countryKey)
              .map(normalizePlan)
              .filter((plan: Plan) => plan.title && plan.price);

            if (countryPlans.length > 0) {
              updatedPricing[countryKey] = {
                ...defaultPricing[countryKey],
                plans: countryPlans,
              };
            }
          }
        );

        if (active) {
          setPricing(updatedPricing);
        }
      } catch (error) {
        console.error("Pricing loading error:", error);
      }
    }

    loadPricing();

    return () => {
      active = false;
    };
  }, []);

  const current = pricing[selectedCountry];

  return (
    <section
      id="plans"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="absolute right-0 top-10 h-72 w-72 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:18px_18px]" />

      <div className="absolute bottom-0 left-0 h-72 w-72 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:18px_18px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <span className="font-bold uppercase tracking-[3px] text-orange-500">
            Career Packages
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-black md:text-5xl">
            Choose Your Destination
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Select your preferred destination and explore the
            recruitment package designed for your career goals.
          </p>
        </div>

        <div className="mb-20 grid gap-5 md:grid-cols-3">
          {countries.map((country) => {
            const isSelected = selectedCountry === country.key;

            return (
              <button
                key={country.key}
                type="button"
                onClick={() => setSelectedCountry(country.key)}
                className={`relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-black bg-black text-white shadow-xl -translate-y-1"
                    : "border-gray-200 bg-white text-black hover:border-orange-500 hover:-translate-y-1 hover:shadow-lg"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl">
                    {defaultPricing[country.key].flag}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">
                      {country.title}
                    </h3>

                    <p
                      className={`mt-1 text-sm ${
                        isSelected ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {country.subtitle}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <div className="absolute bottom-0 left-0 h-1 w-full bg-orange-500" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mb-14 text-center">
          <div className="text-5xl">
            {current.flag}
          </div>

          <h3 className="mt-4 text-3xl font-extrabold text-black md:text-4xl">
            {current.country} Plans
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            {current.description}
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          {current.plans.map((plan, index) => (
            <div
              key={`${plan.title}-${index}`}
              className="relative pt-8"
            >
              <div className="absolute left-0 top-0 z-10">
                <div className="relative bg-black px-7 py-3 text-sm font-bold text-white md:text-base">
                  {plan.title}

                  <div className="absolute right-[-18px] top-0 h-full w-[18px] bg-black" />
                  <div className="absolute bottom-0 right-[-32px] h-[7px] w-[32px] bg-black" />
                  <div className="absolute bottom-0 right-[-58px] h-4 w-4 bg-black" />
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[18px] border border-black bg-white shadow-sm">
                <div className="h-1.5 bg-orange-500" />

                <div className="p-7 md:p-9">
                  <div className="flex min-h-[32px] justify-end">
                    {plan.badge && (
                      <span
                        className={`rounded-md px-4 py-2 text-xs font-bold text-white ${
                          plan.badge === "MOST POPULAR"
                            ? "bg-orange-500"
                            : "bg-black"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <div className="flex items-center gap-3">
                      {plan.oldPrice && (
                        <span className="text-sm text-gray-400 line-through md:text-base">
                          {plan.oldPrice}
                        </span>
                      )}

                      {plan.save && (
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                          {plan.save}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1 text-5xl font-extrabold text-black md:text-6xl">
                      {plan.price}
                    </h3>
                  </div>

                  <div className="mt-6 border-t border-gray-300" />

                  <div className="mt-6 space-y-6">
                    {plan.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4"
                      >
                        <Zap
                          size={20}
                          fill="currentColor"
                          className="mt-0.5 flex-shrink-0 text-orange-500"
                        />

                        <div>
                          <p
                            className={`font-semibold leading-6 ${
                              feature.orange
                                ? "text-orange-500"
                                : "text-gray-800"
                            }`}
                          >
                            {feature.title}
                          </p>

                          {feature.description && (
                            <p className="mt-1 text-sm leading-5 text-gray-500">
                              {feature.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="mt-9 block w-full rounded-lg bg-black py-4 text-center font-bold text-white transition-all duration-300 hover:bg-orange-500"
                  >
                    Start Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-gray-100 px-6 py-7">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Secure Payment",
                description: "100% safe & secure",
              },
              {
                title: "No Hidden Charges",
                description: "Transparent pricing",
              },
              {
                title: "Expert Support",
                description: "We're here to help",
              },
              {
                title: "Money-Back Policy",
                description: "40-day guarantee",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-center gap-4 lg:justify-start"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                  <Check size={20} />
                </div>

                <div>
                  <p className="font-bold text-black">
                    {item.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
