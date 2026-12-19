import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Geist } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import { LanguageProvider } from "@/components/language-context";

const geist = Geist({
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LanguageProvider>
      <CustomCursor />
      <div className={geist.className}>
        <Component {...pageProps} />
      </div>
    </LanguageProvider>
  );
}
