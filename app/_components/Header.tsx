import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  return (
    <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800 bg-gradient-to-br from-violet-500 to-pink-500 sticky top-0 z-1000">
      <div className="flex items-center gap-2">
        <Image src={'/logo.svg'} alt="logo" width={30} height={30} />
        <h1 className="text-base text-white font-bold md:text-2xl">MockMate</h1>
      </div>
      <Link href={'/dashboard'}>
        <Button className="cursor-pointer">Get Started</Button>
      </Link>
    </nav>
  );
};