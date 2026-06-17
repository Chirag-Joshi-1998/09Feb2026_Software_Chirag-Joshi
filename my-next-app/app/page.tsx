import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <>
   <h1>Hello All</h1>
   <Link href="/home">Home</Link>
   <Link href="/about">About</Link>
   <Link href="/contact">Contact</Link>
   <Link href="/blog/1">blog1</Link>
   <Link href="/blog/2">blog2</Link>
   </>
  );
}
