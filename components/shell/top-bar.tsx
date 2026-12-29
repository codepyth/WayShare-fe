import { cookies } from "next/headers";
import Link from "next/link";
import { Wordmark } from "@/components/ui/atoms/wordmark";
import { SESSION_COOKIE } from "@/lib/cookies";
import { AccountNav } from "@/components/shell/account-nav";
import { MainNav } from "@/components/shell/main-nav";

export async function TopBar() {
  const isSignedIn = (await cookies()).has(SESSION_COOKIE);

  return (
    <header className="flex-none bg-bar">
      {/* On phones the section links wrap onto their own row under the wordmark. */}
      <div className="mx-auto flex min-h-[58px] max-w-[1180px] flex-wrap items-stretch gap-x-[30px] px-4 max-md:gap-x-3.5 max-md:gap-y-2.5 max-md:py-2.5 sm:px-7">
        <Link
          href="/"
          className="flex flex-none items-center text-bar-fg focus-visible:outline-bar-fg"
          aria-label="WayShare home"
        >
          <Wordmark />
        </Link>
        {isSignedIn && (
          <>
            <MainNav className="flex-1 max-md:order-3 max-md:basis-full" />
            <nav aria-label="Account" className="ml-auto flex flex-none">
              <AccountNav />
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
