import ReactQueryProvider from "@/providers/queryClientProvider";
import "../styles/globals.css";

export const metadata = {
  title: "Next.js Hexagonal Boilerplate",
  description: "Boilerplate using Hexagonal Architecture, TanStack, shadcn/ui, NextAuth",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}