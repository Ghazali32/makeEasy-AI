import { Suspense } from "react";
import { ContactView } from "@/components/ContactView";

export const metadata = { title: "Contact Makeasy AI" };

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-stone py-32 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#555555]">
          Loading contact form…
        </div>
      }
    >
      <ContactView />
    </Suspense>
  );
}
