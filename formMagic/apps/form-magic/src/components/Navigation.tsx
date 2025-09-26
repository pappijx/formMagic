import Link from "next/link";
import { Button } from "@form-magic/ui";
import Image from "next/image";

export function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="rounded-full overflow-hidden">
              <Image
                src={"/formMagic_logo.webp"}
                width={32}
                height={32}
                alt={"formMagic"}
              />
            </div>
            <Link href="/" className="text-xl font-bold text-gray-900">
              Form Magic ✨
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* <Link href="/builder">
              <Button variant="ghost">Builder</Button>
            </Link>
            <Link href="/examples">
              <Button variant="ghost">Examples</Button>
            </Link>
            <Button>Get Started</Button> */}
          </div>
        </div>
      </div>
    </nav>
  );
}
