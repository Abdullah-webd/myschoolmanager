import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/redux-provider"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My School Manager",
  description: "MySchoolManager is the all-in-one platform that streamlines school operations, empowers teachers, and engages students through intuitive dashboards and powerful tools",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        <ReduxProvider> {/* ✅ Now Redux runs in a client component */}
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
