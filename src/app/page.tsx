import { Button } from "@/components/ui/button";
import { InputPassword } from "@/components/ui/input";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className=" flex flex-col space-y-40">
        Hello world!
        <Button asChild>
          <Link href={"/auth/sign-up"}>Tela de cadastro</Link>
        </Button>
        <InputPassword />
      </div>
    </main>
  );
}
