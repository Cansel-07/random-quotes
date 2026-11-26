import { auth0 } from "@/lib/auth0";
import { getQuotes } from "@/lib/quotes-store";
import { QuotesProvider } from "./QuotesContext";
import HomeClient from "./HomeClient";

// Server component: reads the session and the quotes on the server.
// revalidatePath("/") in createQuoteAction refreshes this page.
export default async function Home() {
  const [session, quotes] = await Promise.all([auth0.getSession(), getQuotes()]);
  const user = session?.user ? { name: session.user.name ?? session.user.email ?? "" } : null;

  return (
    <QuotesProvider initialQuotes={quotes}>
      <HomeClient user={user} />
    </QuotesProvider>
  );
}
