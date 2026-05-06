import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ListStocks from "@/components/list-stocks";

export default async function Home() {
  const session = await auth.api.getSession({
      headers: await headers() // you need to pass the headers object.
  })
  if(!session) {
    redirect("/login")
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ListStocks/>
    </div>
  );
}
