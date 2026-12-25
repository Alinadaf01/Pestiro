import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = {
  title: "داستان ما",
  description: "داستان باغ‌های خانوادگی امیری و برند PESTIRO.",
};

export default function Page() {
  return <AboutView v={{ slots: {} }} />;
}
