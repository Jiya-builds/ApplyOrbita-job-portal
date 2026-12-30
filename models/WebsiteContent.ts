
import mongoose from "mongoose";

const WebsiteContentSchema = new mongoose.Schema(
  {
    bannerTitle: {
      type: String,
      default: "Find Your Dream Job",
    },
    bannerSubtitle: {
      type: String,
      default: "Discover opportunities and build your career.",
    },
    bannerImage: {
      type: String,
      default: "",
    },

    aboutTitle: {
      type: String,
      default: "Empowering Careers, Building Futures",
    },
    aboutDescription: {
      type: String,
      default: "",
    },

    mission: {
      type: String,
      default: "",
    },
    vision: {
      type: String,
      default: "",
    },

    coreValues: [
      {
        title: { type: String, default: "" },
        description: { type: String, default: "" },
      },
    ],

    pricing: [
      {
        country: {
          type: String,
          enum: ["usa", "uk", "australia"],
          required: true,
        },
        title: { type: String, default: "" },
        oldPrice: { type: String, default: "" },
        price: { type: String, default: "" },
        save: { type: String, default: "" },
        badge: { type: String, default: "" },
        description: { type: String, default: "" },

        features: [
          {
            title: { type: String, default: "" },
            description: { type: String, default: "" },
            orange: { type: Boolean, default: false },
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

const WebsiteContent =
  mongoose.models.WebsiteContent ||
  mongoose.model("WebsiteContent", WebsiteContentSchema);

export default WebsiteContent;
