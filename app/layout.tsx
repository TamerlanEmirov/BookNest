"use client";

import { Provider } from "react-redux";
import { store } from "../redux/store";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { ClerkProvider } from '@clerk/nextjs'
import "./globals.css";

const clerkPubKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <ClerkProvider publishableKey={clerkPubKey}>
    <html lang="en">
      <body>
        <Provider store={store}>
          <Navbar />
          <main className="min-h-screen p-4">{children}</main>
          <Footer />
        </Provider>
      </body>
    </html>
    </ClerkProvider>
  );
}
