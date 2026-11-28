import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { NeuralCanvas } from "@/components/NeuralCanvas";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Vidit Mishra // ML Systems & Edge AI",
  description:
    "Machine Learning Engineer building lightweight, auditable AI systems—from ONNX edge optimization to LLM interpretability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0B0D10] text-[#E6EDF3] font-sans antialiased lab-grid selection:bg-emerald-500/30 selection:text-emerald-200">
        <CustomCursor />
        <NeuralCanvas />
        <ScrollProgress />
        <Navbar />
        <div className="min-h-[calc(100vh-140px)]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}