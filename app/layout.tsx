import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "./components/navigation"; 
import "./globals.css"; 


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = { 
  title: "Training App", 
  description: "Learning Next.js layouts", 
}; 

export default function RootLayout({ children }) { 
  return ( 
    <html lang="en"> 
      <body> 
        <header> 
          <h1>My Next.js Training App</h1> 
        </header> 
        <Navigation /> 
        <main style={{ border: "2px solid gray", padding: "15px" }}> 
  {children} 
    </main> 
        <footer> 
          <p>© 2025 My App</p> 
        </footer> 
      </body> 
    </html> 
  ); 
} 