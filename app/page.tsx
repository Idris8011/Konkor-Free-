/* eslint-disable @next/next/no-img-element */
import { CopyId } from "@/components/copy-id";
import { Button } from "@/components/ui/button";

const TELEGRAM_ID = "@Dr_Neutro";
const TELEGRAM_URL = "https://t.me/Dr_Neutro";

type Item = [title: string, text: string];

const services: Item[] = [
  ["استاد و کتاب متناسب با سطح شما", "سطح فعلی‌تان را می‌بینیم و استاد و کتاب مناسب معرفی می‌کنیم."],
  ["برنامه‌ی هفتگی کاملاً اختصاصی", "برنامه‌تان را ما می‌نویسیم، فقط برای خود شما."],
  ["آزمون‌های هفتگی", "هر هفته آزمون می‌دهید. آزمون را با پیشروی و سطح شما متناسب می‌کنیم."],
  ["گزارش‌کار هر شب در تلگرام", "هر شب گزارش می‌دهید و ما کارتان را پیگیری می‌کنیم."],
  ["تماس، هر چقدر که لازم باشد", "استرس دارید یا انگیزه‌تان افت کرده؟ تماس بگیرید. محدودیت زمانی نداریم."],
];

const howItWorks: Item[] = [
  ["یک تماس اولیه", "اول با هم تماس می‌گیریم و وضعیت شما را می‌شنویم."],
  ["یک هفته با ما کار کنید", "اگر بعد از یک هفته راضی نبودید، پولی نمی‌دهید."],
];

const promises = [
  "برنامه‌ی اختصاصی",
  "آزمون هفتگی",
  "پیگیری هر شب",
  "تماس بدون محدودیت زمانی",
];

const section = "border-t border-primary/25 py-12";
const heading = "mb-2 text-3xl font-black";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-3 inline-block rounded-full bg-primary/15 px-4 py-0.5 text-sm font-bold text-primary">
      {children}
    </span>
  );
}

function TelegramButton({ className }: { className?: string }) {
  return (
    <Button asChild className={className}>
      <a href={TELEGRAM_URL} target="_blank" rel="noopener">
        پیام در تلگرام
      </a>
    </Button>
  );
}

function Timeline({ items }: { items: Item[] }) {
  return (
    <ol>
      {items.map(([title, text], i) => (
        <li key={title} className="relative pr-16 pb-8 last:pb-0">
          <span className="absolute top-0 right-0 grid size-11 place-items-center rounded-full border-2 border-primary font-bold text-primary">
            {(i + 1).toLocaleString("fa-IR")}
          </span>
          {i < items.length - 1 && (
            <span className="absolute top-12 right-[21px] bottom-1 w-0.5 bg-primary" />
          )}
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-4">
        {/* ۱. هیرو */}
        <header className="flex flex-wrap items-center gap-8 pt-12 pb-16">
          <div className="min-w-0 flex-1 basis-80">
            <h1 className="text-4xl leading-normal font-black md:text-5xl">
              کنکور، <span className="text-primary">بازار</span> نیست.
            </h1>
            <p className="mt-4 mb-6 text-lg text-muted">
              مشاوره‌ی آنلاین کنکور برای دانش‌آموزان تجربی و ریاضی، از دهم تا پشت‌کنکور. وعده‌ی الکی
              نمی‌دهیم. برنامه داریم و پیگیری.
            </p>
            <TelegramButton />
          </div>
          <div className="min-w-0 flex-1 basis-80">
            <img
              src="/logo.webp"
              alt="لوگوی Konkor_free"
              width={560}
              height={560}
              className="mx-auto h-auto w-full max-w-80"
            />
          </div>
        </header>

        {/* ۲. مشکل شما */}
        <section className={section}>
          <Pill>مشکل شما</Pill>
          <h2 className={heading}>انگیزه‌تان افت کرده؟ استرس دارید؟</h2>
          <p className="max-w-2xl text-lg text-muted">
            افت انگیزه و استرس، دو مشکل اصلی دانش‌آموزان کنکوری است. با شعار حل نمی‌شود. ما سراغ
            برنامه‌ی روشن و پیگیری هر شب می‌رویم.
          </p>
        </section>

        {/* ۳. کار ما */}
        <section className={section}>
          <Pill>خدمات</Pill>
          <h2 className={heading}>کار ما دقیقاً چیست</h2>
          <p className="mb-8 text-muted">پنج کار مشخص، بدون حاشیه.</p>
          <Timeline items={services} />
        </section>

        {/* ۴. روش کار */}
        <section className={section}>
          <Pill>روش کار</Pill>
          <h2 className={heading}>از کجا شروع می‌شود</h2>
          <p className="mb-8 text-muted">دو قدم. همین.</p>
          <Timeline items={howItWorks} />
        </section>

        {/* ۵. مشاور شما */}
        <section className={section}>
          <Pill>آشنایی</Pill>
          <h2 className={heading}>مشاور شما</h2>
          <div className="mt-6 flex flex-col items-center gap-6 rounded-2xl bg-black p-6 sm:flex-row sm:p-8">
            <img
              src="/edris.webp"
              alt="ادریس شکره"
              width={720}
              height={960}
              className="h-auto w-56 shrink-0"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, #000 68%, transparent)",
                maskImage: "linear-gradient(to bottom, #000 68%, transparent)",
              }}
            />
            <div className="text-center sm:text-start">
              <p className="text-3xl font-black text-primary">ادریس شکره</p>
              <p className="mt-1 text-lg">دانشجوی پزشکی در ارومیه</p>
            </div>
          </div>
        </section>

        {/* ۶. وعده نمی‌دهیم */}
        <section className={section}>
          <Pill>صادقانه</Pill>
          <h2 className={heading}>وعده‌ی الکی نمی‌دهیم</h2>
          <p className="mb-6 max-w-2xl text-lg text-muted">
            رتبه و قبولی را تضمین نمی‌کنیم. چیزی که تعهد می‌دهیم، کاری است که واقعاً انجام می‌شود:
          </p>
          <ul className="flex flex-wrap gap-2 sm:gap-3">
            {promises.map((p) => (
              <li key={p} className="rounded-full border border-primary/40 px-4 py-1.5 font-bold sm:px-5">
                {p}
              </li>
            ))}
          </ul>
        </section>

        {/* ۷. هزینه */}
        <section className={section}>
          <Pill>یک طرح</Pill>
          <h2 className={heading}>هزینه</h2>
          <p className="text-4xl leading-relaxed font-black text-primary">
            ۲٬۵۰۰٬۰۰۰ تومان <small className="text-base font-normal text-muted">ماهانه</small>
          </p>
          <p>فقط یک طرح داریم و همه‌ی کارهای بالا در آن است.</p>
          <p className="text-muted">یک هفته‌ی اول راضی نبودید؟ پولی نمی‌دهید.</p>
        </section>

        {/* ۸. تماس */}
        <section className={section}>
          <Pill>تماس</Pill>
          <h2 className={heading}>پیام بدهید</h2>
          <p className="text-muted">برای شروع، در تلگرام پیام بدهید. تماس اولیه را از همان‌جا هماهنگ می‌کنیم.</p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <TelegramButton className="w-full sm:w-auto" />
            <div className="flex items-center gap-3">
              <span dir="ltr" className="text-lg font-bold select-all">
                {TELEGRAM_ID}
              </span>
              <CopyId id={TELEGRAM_ID} />
            </div>
          </div>
        </section>
      </main>

      {/* ۹. فوتر */}
      <footer className="border-t border-primary/25 p-6 text-center text-sm text-muted">
        Konkor_free · موفقیت، آگاهانه، هدفمند
      </footer>
    </>
  );
}
