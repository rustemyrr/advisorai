import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CallDemo from "@/components/CallDemo";
import ConsultationForm from "@/components/ConsultationForm";

// One page for the three cards that sell a phone line -- the car service, the
// clinic and the shop floor. Each card links to its own conversation by hash:
// /call-demo#clinic, /call-demo#shop.
export const metadata: Metadata = {
  title: "Как агент разговаривает по телефону — AdvisorAI",
  description:
    "Три учебных разговора: запись в автосервис, запись к врачу и заказ в магазине. Видно, откуда агент берёт каждый ответ и в какой момент передаёт звонок человеку.",
  alternates: { canonical: "/call-demo" },
};

export default function CallDemoPage() {
  return (
    <>
      <Navbar />
      <main>
        <CallDemo />
        <ConsultationForm source="call-demo" />
      </main>
      <Footer />
    </>
  );
}
