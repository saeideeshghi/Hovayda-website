import Link from "next/link";
import Image from "next/image";
import { phone } from "./consultation-links";
import { footerLinks } from "./links";
export function Footer() {
  return (
    <footer>
      <div className="call">
        <span className="script">
          بگو مشکلت چیه، <em>باهم</em> حلش می‌کنیم!
        </span>
        <Link className="consult-action" href="/contact">
          <i className="call-icon" aria-hidden="true" />
          مشاوره‌ی رایگان
        </Link>
      </div>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="script">
              <Image src="/assets/logo.webp" unoptimized width={138} height={138} alt="هویدا" />
              تیم نرم‌افزار و زیرساخت هویدا
            </div>
            <p>
              هویدا یک تیم فنی برای طراحی و توسعه نرم‌افزار، سخت‌افزار و شبکه است. از شناخت شیوه کار
              شما تا ساخت، اتصال و راه‌اندازی راهکار، تخصص‌های لازم را متناسب با پروژه هماهنگ
              می‌کنیم.
            </p>
          </div>
          <nav className="map" aria-label="پیوندهای پایین صفحه">
            {footerLinks.map(([href, label]) => (
              <Link key={href} href={href}>
                {href === "/" ? "خانه" : label}
              </Link>
            ))}
          </nav>
          <div className="number">
            <div className="social" aria-hidden="true">
              <span className="instagram" />
              <span className="telegram" />
              <span className="whatsapp" />
            </div>
            {phone}
          </div>
        </div>
        <small>
          تمامی حقوق این وب‌سایت متعلق به شرکت یونیس (Unice) بوده و هرگونه کپی‌برداری از مطالب و
          تصاویر آن پیگرد قانونی دارد.
        </small>
      </div>
    </footer>
  );
}
