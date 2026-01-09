import type { Metadata } from "next";
import localFont from "next/font/local";
import { FormProvider } from "@/context/FormContext";

import "@/styles/globals.css";
import "@/styles/variables.css";
import "@/styles/home.css";
import "@/styles/tutorial.css";
import "@/styles/layout.css";
import "@/styles/form.css";
import "@/styles/result.css";

const bagoss = localFont({
  src: "../public/fonts/BagossTRIALVF.ttf",
  variable: "--font-content",
  display: "swap",
});

const sohne_Ex = localFont({
  src: "../public/fonts/Sohne-Extraleicht.otf",
  variable: "--font-ui",
  display: "swap",
});

const sohne_Dr = localFont({
  src: "../public/fonts/Sohne-Dreiviertelfett.otf",
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juicebox Frontend Assessment",
  description: "Frontend developer technical assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bagoss.variable} ${sohne_Ex.variable} ${sohne_Dr.variable}`}
      >
        <FormProvider>{children}</FormProvider>
      </body>
    </html>
  );
}
