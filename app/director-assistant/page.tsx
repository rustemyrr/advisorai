import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DirectorAssistantDemo from "@/components/DirectorAssistantDemo";
import ConsultationForm from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "ИИ ассистент директора: вечерний отчёт по дилерскому центру — AdvisorAI",
  description:
    "Как выглядит отчёт, который ассистент собирает к вечеру: выручка и план по направлениям, воронка, прослушка звонков и рейтинг менеджеров. Демо на вымышленных данных.",
  alternates: { canonical: "/director-assistant" },
};

export default function DirectorAssistantPage() {
  return (
    <>
      <Navbar />
      <main>
        <DirectorAssistantDemo />
        {/* The demo is the most convincing thing on the site, and until now it
            ended with a link back to the home page: a reader who was sold had
            nothing to press. The form is the same one the cards lead to; the
            source says the request came from the demo, which is worth knowing
            -- these are the readers who saw the product before asking. */}
        <ConsultationForm source="director-assistant" />
      </main>
      <Footer />
    </>
  );
}
