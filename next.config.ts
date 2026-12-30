import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [70, 75, 100],
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    preloadEntriesOnStart: false,
  },
  async redirects() {
    return [
      {
        source: "/resellers",
        destination: "/partners",
        statusCode: 301,
      },
      {
        source: "/resellers/applicationform",
        destination: "/partners#enquire",
        statusCode: 301,
      },
      {
        source: "/papergenerator",
        destination: "/paper-generator",
        statusCode: 301,
      },
      // AA-6100: the Terms link to the cancellation policy used /returnpolicy, which never existed.
      {
        source: "/returnpolicy",
        destination: "/cancellationpolicy",
        statusCode: 301,
      },
      {
        source: "/terms-of-use",
        destination: "/termsofservice",
        statusCode: 301,
      },
      // /join/:code still forwards to the portal; /feedback is now a website page backed by AA-5980.
    ];
  },
  async headers() {
    const privatePaths = [
      "parent",
      "student",
      "tutor",
      "admin",
      "reseller",
      "school-owner",
      "school-teacher",
      "content-manager",
      "login",
      "signup",
      "signupOld",
      "forgotPassword",
      "resetPassword",
      "choose-module",
      "chooseplan",
      "api",
      "schools",
      "sms",
      "papergenerator/demo",
      "resellers/applicationform",
      "family-and-friends",
      "join",
    ];
    return privatePaths.map((path) => ({
      source: `/${path}/:path*`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, nosnippet" }],
    }));
  },
};

export default nextConfig;
