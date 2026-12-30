import { Heading } from "./heading";
import { findQuestion } from "@/content/questions";

const previews = {
  home: { ids: ["answer-0-0", "answer-0-1", "answer-0-2"], firstAnswer: undefined },
  services: {
    ids: ["answer-0-0", "answer-0-3", "answer-0-5"],
    firstAnswer:
      "کافی است مسئله‌تان را در فرم بنویسید و یک راه تماس بگذارید. نیازی به دانستن اصطلاح فنی یا بودجه دقیق نیست.",
  },
  contact: {
    ids: ["answer-0-9", "answer-0-0", "answer-0-10"],
    firstAnswer:
      "زمان پاسخ‌گویی به شرایط درخواست بستگی دارد. برای هماهنگی از راه ارتباطی ثبت‌شده پیگیری می‌کنیم؛ برای پیگیری مستقیم هم می‌توانید تماس بگیرید.",
  },
};

export function Questions({ page = "home" }: { page?: keyof typeof previews }) {
  const { ids, firstAnswer } = previews[page];
  return (
    <section className="wrap questions">
      <Heading title="سوالات متداول" href="/faq" />
      {ids.map((id, position) => {
        const item = findQuestion(id);
        if (!item) throw new Error("Missing FAQ preview item " + id);
        const first = position === 0;
        return (
          <details key={item.id} name={`questions-${page}`} open={first}>
            <summary>{item.question}</summary>
            <p>{first && firstAnswer ? firstAnswer : item.answer}</p>
          </details>
        );
      })}
    </section>
  );
}
