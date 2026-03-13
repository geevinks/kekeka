import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";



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

export default function BlogLayout({ children }) { 
    return ( 
      <section style={{ border: "2px solid red", padding: "15px" }}> 
        <h2>Добро пожаловать в мой блог</h2> 
        {children} 
      </section> 
    ); 
  }