import Link from "next/link";
import Image from "next/image";
import about from "@/content/about.json";
import team from "@/content/team.json";
export function Why() {
  return (
    <section className="wrap why">
      <h2>چرا هویدا</h2>
      <div className="script">چون ما کیفیت رو برای تو جدی می‌گیریم</div>
      <p>{about.why}</p>
      <Link href="/contact">
        وقتشه هویدا باشی
        <Image src="/assets/star.webp" width={164} height={164} alt="" unoptimized />
      </Link>
    </section>
  );
}
export function Team({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "panel compact" : "panel"}>
      <div className="wrap">
        <h2>{compact ? "متخصصان هویدا" : "آدم‌های پشت پروژه‌های هویدا"}</h2>
        <div className="grid two">
          {team.map((person) => (
            <div key={person.name}>
              <Image
                src={person.photo}
                alt=""
                width={84}
                height={84}
                unoptimized
                className="avatar"
              />
              <h3>{person.name}</h3>
              <span>{person.role}</span>
              {!compact && <p>{person.bio}</p>}
            </div>
          ))}
        </div>
        {!compact && (
          <Link className="more" href="/portfolio">
            مشاهده‌ی نمونه‌کارهای تیم
          </Link>
        )}
      </div>
    </section>
  );
}
export function Steps() {
  return (
    <section className="wrap center process">
      <h2>فرایند همکاری</h2>
      <p>
        <span>
          از <em>کجا</em> شروع می‌کنیم و به <em>کجا</em> می‌رسیم
        </span>
      </p>
      <ol className="grid process-steps">
        {about.steps.map(({ title, text }, i) => (
          <li key={title}>
            <Image src={`/assets/step-${i + 1}.svg`} alt="" unoptimized width={94} height={94} />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
