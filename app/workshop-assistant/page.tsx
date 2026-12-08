import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkshopReportDemo from "@/components/WorkshopReportDemo";
import ConsultationForm from "@/components/ConsultationForm";

// The demo for the card "AI assistant for a workshop manager". The report it
// shows is a car service's -- the day against its norm, the bays, the P&L --
// which is why it does not live on /director-assistant, where the report is a
// dealership's.
export const metadata: Metadata = {
  title: "ИИ ассистент руководителя автосервиса: вечерний отчёт — AdvisorAI",
  description:
    "Как выглядит отчёт, который ассистент присылает в конце смены: выручка против нормы, загрузка постов, P&L дня, топ работ и что проверить до утра. Демо на вымышленных данных.",
  alternates: { canonical: "/workshop-assistant" },
};

export default function WorkshopAssistantPage() {
  return (
    <>
      <Navbar />
      <main>
        <WorkshopReportDemo />
        <ConsultationForm source="workshop-assistant" />
      </main>
      <Footer />
    </>
  );
}
