import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "NIVORA GROUP", description: "Creating Spaces, Building Better Lifestyles." };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><header><Link className="brand" href="/">NIVORA <span>GROUP</span></Link><nav><Link href="/privacy-policy">Privacy</Link><Link href="/data-deletion">Data deletion</Link><Link href="/contact">Contact</Link></nav></header><main>{children}</main><footer><b>NIVORA GROUP</b><span>Creating Spaces, Building Better Lifestyles.</span><small>© {new Date().getFullYear()} NIVORA GROUP</small></footer></body></html>;
}