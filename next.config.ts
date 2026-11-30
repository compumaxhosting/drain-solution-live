import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.phpc",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-services-bergen-county-nj.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/plumbing-services-hudson-county-nj.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-bloomingdale-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-verona-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-and-sewer-service-bergen-county-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-and-sewer-service-essex-county-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-hawthorne-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-and-sewer-service-hudson-county-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-and-sewer-service-passaic-county-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/free-estimates",
        destination: "/",
        permanent: true,
      },
      {
        source: "/schedule-service",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-roseland-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-lyndhurst-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-weehawken-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-montvale-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-east-rutherford-nj",
        destination: "/",
        permanent: true,
      },
      {
        source: "/drain-cleaning-sewer-repair-service-hasbrouck-heights-nj-nj",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;