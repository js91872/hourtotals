import type { NextConfig } from "next";
// Keep links to the former identical weekly calculators working, while giving
// search engines and visitors one definitive weekly timecard page.
const nextConfig: NextConfig={reactStrictMode:true,async redirects(){return [
  "/hours-calculator",
  "/work-hours-calculator",
  "/time-clock-calculator",
  "/time-card-calculator-with-lunch",
].map(source=>({source,destination:"/time-card-calculator",statusCode:301}))}};
export default nextConfig;
