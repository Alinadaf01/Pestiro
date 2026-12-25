import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";
import { getAboutContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "داستان ما",
  description: "داستان باغ‌های خانوادگی امیری و برند PESTIRO.",
};

export const revalidate = 60;

/** متن‌ها از پنل («صفحه‌های محتوا» → درباره ما)؛ بخش خالی = متن طراحی. */
export default async function Page() {
  const a = await getAboutContent();
  const or = (x?: string) => (x && x.trim() ? x : undefined);
  const v = {
    slots: {},
    heroTitle: or(a?.hero.title),
    heroBody: or(a?.hero.body),
    storyTitle: or(a?.story.title),
    story: a?.story.paragraphs.length
      ? a.story.paragraphs
      : [
          "داستان ما از زمین‌هایی آغاز می‌شود که نزدیک به نیم قرن در خانواده امیری بوده‌اند. پیوندی قدیمی با زمین و طبیعت که حدود ۱۵ سال پیش با آغاز فعالیت تولیدی باغ پسته، مسیر تازه‌ای پیدا کرد.",
          "امروز حدود ۱۰۰ هکتار از زمین‌های خانوادگی به کشت پسته اختصاص یافته است. در این باغ سه رقم اکبری، احمدآقایی و کله‌قوچی پرورش داده می‌شوند و هر رقم هنگام برداشت به‌صورت جداگانه تفکیک می‌شود.",
          "ما در PESTIRO تلاش می‌کنیم این مسیر خانوادگی را با توجه به کیفیت، صداقت و احترام به طبیعت ادامه دهیم.",
        ],
    timelineTitle: or(a?.timeline.title),
    tl: a?.timeline.items.map((x) => {
      const [title, ...rest] = x.note.split(" — ");
      return {
        year: x.year,
        title: rest.length ? title : "",
        body: rest.length ? rest.join(" — ") : x.note,
      };
    }),
    principlesTitle: or(a?.principles.title),
    values: a?.principles.items.map((x) => x.title),
  };
  return <AboutView v={v} />;
}
