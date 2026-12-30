import { Header } from "@/components/website/navigation";
import { Footer } from "@/components/website/footer";
export default function Website({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
