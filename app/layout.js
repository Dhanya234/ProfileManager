import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ProfileProvider } from './context/ProfileContext';
import Navigation from './components/Navigation';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Profile Manager",
  description: "React Context API Profile Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ProfileProvider>
          <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-3xl font-bold mb-8 text-center text-emerald-600">Profile Manager</h1>
              <Navigation />
              {children}
            </div>
          </div>
        </ProfileProvider>
      </body>
    </html>
  );
}
