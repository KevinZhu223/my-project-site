import { Analytics } from "@vercel/analytics/next";
import AnimatedBackground from "../components/AnimatedBackground";
import ScrollAnimations from "../components/ScrollAnimations";
import "./globals.css";

export const metadata = {
  title: "Kevin Zhu — Software Engineer & Data Scientist",
  description: "Portfolio of Kevin Zhu — Software Engineer & Data Scientist at Lehigh University. Projects in AI/ML, full-stack development, and data science.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased relative">
        <AnimatedBackground />
        <div className="relative z-10">
          {children}
        </div>
        <ScrollAnimations />
        <Analytics />
      </body>
    </html>
  );
}
