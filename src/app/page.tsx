import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className="bg-red-500 flex flex-col space-y-40">
        Hello world!
        <Button asChild>
          <Link href={"/auth/sign-up"}>Tela de cadastro</Link>
        </Button>
      </div>
    </main>
  );
}
