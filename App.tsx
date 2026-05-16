import { useState, type FormEvent, type SVGProps } from "react";

function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8" strokeLinecap="round" />
      <path d="M8 12h8" strokeLinecap="round" />
    </svg>
  );
}

function DropletIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path
        d="M12 3c-2.7 3.7-6 6.5-6 10.4A6 6 0 0 0 18 13.4C18 9.5 14.7 6.7 12 3Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 5 0" strokeLinecap="round" />
    </svg>
  );
}

function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 3 5 6v5c0 5.1 3.2 8.3 7 10 3.8-1.7 7-4.9 7-10V6l-7-3Z" strokeLinejoin="round" />
      <path d="m9.5 12 1.7 1.7L14.8 10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UsersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M15.5 20v-1.5A3.5 3.5 0 0 0 12 15h-2.5A3.5 3.5 0 0 0 6 18.5V20" strokeLinecap="round" />
      <circle cx="10.8" cy="9" r="3" />
      <path d="M18 20v-1a3 3 0 0 0-2.3-2.9" strokeLinecap="round" />
      <path d="M15.7 6.7a2.7 2.7 0 1 1 0 4.9" strokeLinecap="round" />
    </svg>
  );
}

function ClipboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="6" y="5" width="12" height="15" rx="2" />
      <path d="M9 5.5h6" strokeLinecap="round" />
      <path d="M9 10h6" strokeLinecap="round" />
      <path d="M9 14h4" strokeLinecap="round" />
    </svg>
  );
}

function MapPinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21c3.5-4.2 5.5-7 5.5-10a5.5 5.5 0 1 0-11 0c0 3 2 5.8 5.5 10Z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path
        d="M5.5 4.5h3l1.2 4-1.8 1.8a15.8 15.8 0 0 0 5.8 5.8l1.8-1.8 4 1.2v3c0 .8-.7 1.5-1.5 1.5-8.3 0-15-6.7-15-15C4 5.2 4.7 4.5 5.5 4.5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.8 12.2 2.2 2.2 4.5-4.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "الخدمات", href: "#services" },
  { label: "المواعيد", href: "#schedule" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "تواصل معنا", href: "#contact" },
];

const stats = [
  { value: "رعاية يومية", label: "متابعة مستمرة لمرضى الغسيل والعيادات المحوّلة" },
  { value: "فريق متخصص", label: "كوادر طبية وتمريضية تركّز على الجودة والسلامة" },
  { value: "بيئة آمنة", label: "إجراءات صارمة لمكافحة العدوى وتعقيم الأجهزة" },
];

const services = [
  {
    title: "جلسات غسيل كلى منتظمة",
    description: "تنظيم الجلسات وفق الخطة العلاجية لكل مريض مع متابعة المؤشرات الحيوية أثناء الجلسة وبعدها.",
    icon: DropletIcon,
  },
  {
    title: "متابعة تخصصية لأمراض الكلى",
    description: "تقييم سريري مستمر للحالة العامة ومراجعة الأدوية والخطة العلاجية بالتنسيق مع الطبيب المعالج.",
    icon: LogoIcon,
  },
  {
    title: "مراقبة الفحوصات والمؤشرات",
    description: "مراجعة التحاليل الأساسية وقراءات الضغط والوزن والسوائل لمساندة القرار العلاجي بدقة.",
    icon: ClipboardIcon,
  },
  {
    title: "سلامة المرضى ومكافحة العدوى",
    description: "بروتوكولات تعقيم واضحة، وفصل الحالات، وتوعية مستمرة للحفاظ على أعلى مستوى من الأمان.",
    icon: ShieldIcon,
  },
  {
    title: "إرشاد أسري وتثقيف صحي",
    description: "معلومات عملية للمريض والعائلة حول التغذية، الأدوية، العناية المنزلية، ومتى يجب طلب المساعدة.",
    icon: UsersIcon,
  },
  {
    title: "استقبال وحجز مرن",
    description: "تنسيق المواعيد ومتابعة طلبات المرضى بسهولة عبر الاستقبال والنموذج الموجود داخل الموقع.",
    icon: ClockIcon,
  },
];

const features = [
  "خطة رعاية واضحة لكل مريض",
  "جلسات منظمة ضمن بيئة مريحة ونظيفة",
  "متابعة دقيقة للوزن والضغط والسوائل",
  "تواصل مباشر مع فريق الاستقبال والرعاية",
];

const scheduleCards = [
  {
    title: "الفترة الصباحية",
    time: "من 7:00 صباحًا",
    text: "مخصصة للجلسات المجدولة والمتابعة الروتينية مع تنظيم دخول المرضى بصورة سلسة.",
  },
  {
    title: "الفترة المسائية",
    time: "حتى 10:00 مساءً",
    text: "مرونة أكبر للمرضى الذين يحتاجون مواعيد لاحقة أو تحويلات خلال اليوم.",
  },
  {
    title: "تقييم الحالات الجديدة",
    time: "بحجز مسبق",
    text: "استقبال الملفات الطبية، المراجعة الأولية، وتحديد مسار الخدمة الأنسب لكل حالة.",
  },
];

const journey = [
  {
    step: "01",
    title: "استقبال وتقييم أولي",
    text: "تجهيز بيانات المريض ومراجعة التاريخ المرضي والملف العلاجي قبل بدء الخدمة.",
  },
  {
    step: "02",
    title: "جدولة الجلسات",
    text: "اختيار الوقت الأنسب ضمن البرنامج اليومي مع مراعاة احتياجات المريض واستقراره الصحي.",
  },
  {
    step: "03",
    title: "متابعة أثناء الخدمة",
    text: "مراقبة المؤشرات الحيوية، الاستجابة للجلسة، وتوثيق الملاحظات بشكل منتظم.",
  },
  {
    step: "04",
    title: "إرشادات ما بعد الجلسة",
    text: "تأكيد التعليمات الخاصة بالسوائل والتغذية والأدوية ومواعيد الزيارة القادمة.",
  },
];

const faqs = [
  {
    question: "كيف يمكنني طلب موعد أو تسجيل حالة جديدة؟",
    answer:
      "يمكنك تعبئة نموذج طلب الحجز داخل الصفحة، وسيتم التواصل من قبل الاستقبال لترتيب الموعد المناسب ومراجعة البيانات المطلوبة.",
  },
  {
    question: "هل يتوفر تقييم أولي قبل بدء جلسات الغسيل؟",
    answer:
      "نعم، يتم إجراء تقييم أولي للحالة ومراجعة الملف الطبي وخطة العلاج قبل اعتماد البرنامج العلاجي أو نقل المتابعة للمركز.",
  },
  {
    question: "ما الذي يجب على المريض إحضاره عند الزيارة الأولى؟",
    answer:
      "يُفضَّل إحضار التقارير الطبية الحديثة، قائمة الأدوية، نتائج التحاليل الأخيرة، وأي ملاحظات من الطبيب المُحوِّل إن وُجدت.",
  },
];

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  inverse?: boolean;
};

function SectionHeading({ eyebrow, title, description, inverse = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <span
        className={`inline-flex rounded-full px-4 py-1 text-sm font-semibold ${
          inverse ? "bg-white/10 text-cyan-200" : "bg-cyan-100 text-cyan-800"
        }`}
      >
        {eyebrow}
      </span>
      <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${inverse ? "text-white" : "text-slate-900"}`}>{title}</h2>
      <p className={`text-lg leading-8 ${inverse ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
    </div>
  );
}

type FormState = {
  name: string;
  phone: string;
  session: string;
  note: string;
};

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    session: "",
    note: "",
  });

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: "", phone: "", session: "", note: "" });
  };

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" dir="rtl">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-700 text-white shadow-lg shadow-cyan-200/70">
              <LogoIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-cyan-700">مصراتة - ليبيا</p>
              <h1 className="text-base font-bold text-slate-900 sm:text-lg">مركز علاج وغسيل الكلى</h1>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-cyan-700">
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            اطلب موعدًا
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-sky-100" />
          <div className="absolute -right-16 top-12 h-64 w-64 rounded-full bg-cyan-200/50 blur-3xl" />
          <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:py-24">
            <div className="space-y-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-medium text-cyan-800 shadow-sm">
                <CheckCircleIcon className="h-4 w-4" />
                رعاية متخصصة لمرضى الكلى داخل مدينة مصراتة
              </span>

              <div className="space-y-4">
                <h2 className="text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  عناية إنسانية وطبية
                  <span className="block text-cyan-700">لجلسات غسيل الكلى والمتابعة المستمرة</span>
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                  نوفّر بيئة علاجية منظمة وآمنة تركز على راحة المريض، جودة الخدمة، وسلاسة التواصل مع الأسرة من لحظة
                  الاستقبال وحتى ما بعد الجلسة.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-cyan-700"
                >
                  احجز تقييمًا أوليًا
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 transition hover:border-cyan-300 hover:text-cyan-700"
                >
                  استعرض الخدمات
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <div key={item.value} className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm shadow-slate-200/60">
                    <h3 className="text-lg font-bold text-slate-950">{item.value}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/60 sm:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                  <DropletIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm text-cyan-200">برنامج رعاية شامل</p>
                  <h3 className="text-2xl font-bold">خدمة قائمة على الجودة والطمأنينة</h3>
                </div>
              </div>

              <p className="leading-8 text-slate-300">
                نركّز على راحة المريض أثناء الجلسة، الالتزام بالإجراءات الوقائية، والمتابعة الواضحة مع المرافقين لتقديم
                تجربة علاجية أكثر استقرارًا وثقة.
              </p>

              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                    <p className="text-sm leading-7 text-slate-200">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-5">
                  <div className="flex items-center gap-3 text-cyan-200">
                    <ClockIcon className="h-5 w-5" />
                    <span className="text-sm font-semibold">ساعات العمل</span>
                  </div>
                  <p className="mt-3 text-lg font-bold">فترتان صباحية ومسائية</p>
                  <p className="mt-2 text-sm text-slate-300">السبت إلى الخميس مع تنظيم مسبق للمراجعات والحالات الجديدة.</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-5">
                  <div className="flex items-center gap-3 text-cyan-200">
                    <MapPinIcon className="h-5 w-5" />
                    <span className="text-sm font-semibold">الموقع</span>
                  </div>
                  <p className="mt-3 text-lg font-bold">مصراتة - ليبيا</p>
                  <p className="mt-2 text-sm text-slate-300">مركز مخصص لاستقبال مرضى غسيل الكلى والمتابعة المتخصصة.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="خدمات المركز"
              title="منظومة علاجية متكاملة تراعي احتياجات المريض اليومية"
              description="تم تصميم خدماتنا لتقديم رعاية مستقرة، متابعة واضحة، وتنظيم مرن للمواعيد بما يدعم المرضى وأسرهم خلال الرحلة العلاجية."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-100/60"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 transition group-hover:bg-cyan-600 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="why-us" className="bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <SectionHeading
              eyebrow="لماذا نحن"
              title="رعاية توازن بين الكفاءة الطبية والاهتمام الإنساني"
              description="نؤمن أن مريض الكلى يحتاج إلى أكثر من جلسة علاج؛ يحتاج إلى وضوح، تنظيم، إنصات، وفريق يعمل وفق معايير ثابتة للسلامة والجودة."
              inverse
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <ShieldIcon className="h-8 w-8 text-cyan-300" />
                <h3 className="mt-5 text-xl font-bold">معايير سلامة واضحة</h3>
                <p className="mt-3 leading-7 text-slate-300">إجراءات تعقيم ومراقبة مستمرة للحد من العدوى وتوفير بيئة علاجية أكثر أمانًا.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <UsersIcon className="h-8 w-8 text-cyan-300" />
                <h3 className="mt-5 text-xl font-bold">فريق يهتم بالتفاصيل</h3>
                <p className="mt-3 leading-7 text-slate-300">تنسيق بين الطاقم الطبي والتمريضي والاستقبال لتسهيل رحلة المريض داخل المركز.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <ClipboardIcon className="h-8 w-8 text-cyan-300" />
                <h3 className="mt-5 text-xl font-bold">متابعة موثقة ومنظمة</h3>
                <p className="mt-3 leading-7 text-slate-300">تسجيل للملاحظات الأساسية ومراجعة مؤشرات الحالة بما يدعم الاستقرار العلاجي.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <ClockIcon className="h-8 w-8 text-cyan-300" />
                <h3 className="mt-5 text-xl font-bold">مرونة في المواعيد</h3>
                <p className="mt-3 leading-7 text-slate-300">تقسيم يومي يراعي الحالات المجدولة والمراجعات الجديدة ضمن آلية حجز واضحة.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="schedule" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="المواعيد ومسار الخدمة"
              title="تنظيم مرن للمراجعات والجلسات من أول تواصل حتى المتابعة"
              description="حرصنا على بناء تجربة واضحة للمريض والعائلة، تبدأ بالتقييم الأولي ثم جدولة الجلسات والمتابعة المتواصلة خلال البرنامج العلاجي."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {scheduleCards.map((card) => (
                <div key={card.title} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm">
                  <p className="text-sm font-semibold text-cyan-700">{card.time}</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{card.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-cyan-50 p-8 sm:p-10">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full bg-white px-4 py-1 text-sm font-semibold text-cyan-700 shadow-sm">رحلة المريض</span>
                <h3 className="mt-4 text-3xl font-bold text-slate-900">خطوات مبسطة وواضحة داخل المركز</h3>
              </div>

              <div className="mt-10 grid gap-5 lg:grid-cols-4">
                {journey.map((item) => (
                  <div key={item.step} className="rounded-[1.5rem] bg-white p-6 shadow-sm shadow-slate-200/60">
                    <span className="text-sm font-black tracking-[0.2em] text-cyan-700">{item.step}</span>
                    <h4 className="mt-3 text-xl font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div>
              <SectionHeading
                eyebrow="الأسئلة الشائعة"
                title="معلومات أساسية تهم المرضى وذويهم قبل بدء المتابعة"
                description="جمعنا هنا أكثر الاستفسارات شيوعًا لتوضيح آلية الحجز، التقييم الأولي، وما يجب تحضيره عند الزيارة الأولى."
              />

              <div className="mt-8 space-y-4">
                {faqs.map((item, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={item.question} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right"
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                      >
                        <span className="text-lg font-bold text-slate-900">{item.question}</span>
                        <ChevronDownIcon className={`h-5 w-5 shrink-0 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && <p className="px-6 pb-6 leading-7 text-slate-600">{item.answer}</p>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="contact" className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/50 sm:p-10">
              <span className="inline-flex rounded-full bg-white/10 px-4 py-1 text-sm font-semibold text-cyan-200">تواصل معنا</span>
              <h3 className="mt-4 text-3xl font-bold">أرسل طلبك وسيتابع معك فريق الاستقبال</h3>
              <p className="mt-4 leading-8 text-slate-300">
                هذا النموذج مناسب لطلبات الحجز الأولي، الاستفسارات العامة، أو رغبة الأسرة في الحصول على معلومات عن آلية
                المتابعة داخل المركز.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-5">
                  <div className="flex items-center gap-3 text-cyan-200">
                    <MapPinIcon className="h-5 w-5" />
                    <span className="font-semibold">الموقع</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">مدينة مصراتة - ليبيا</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-5">
                  <div className="flex items-center gap-3 text-cyan-200">
                    <PhoneIcon className="h-5 w-5" />
                    <span className="font-semibold">التواصل</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">عبر الاستقبال المباشر أو من خلال نموذج الطلب في الموقع.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
                    الاسم الكامل
                  </label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={(event) => handleChange("name", event.target.value)}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                    placeholder="اكتب اسم المريض أو المرافق"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-200">
                    رقم الهاتف
                  </label>
                  <input
                    id="phone"
                    value={form.phone}
                    onChange={(event) => handleChange("phone", event.target.value)}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                    placeholder="أدخل وسيلة التواصل المتاحة"
                  />
                </div>

                <div>
                  <label htmlFor="session" className="mb-2 block text-sm font-medium text-slate-200">
                    نوع الطلب
                  </label>
                  <select
                    id="session"
                    value={form.session}
                    onChange={(event) => handleChange("session", event.target.value)}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  >
                    <option value="" className="text-slate-900">
                      اختر نوع الطلب
                    </option>
                    <option value="جلسات غسيل كلى" className="text-slate-900">
                      جلسات غسيل كلى
                    </option>
                    <option value="تقييم أولي" className="text-slate-900">
                      تقييم أولي
                    </option>
                    <option value="استفسار عام" className="text-slate-900">
                      استفسار عام
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="note" className="mb-2 block text-sm font-medium text-slate-200">
                    ملاحظات إضافية
                  </label>
                  <textarea
                    id="note"
                    value={form.note}
                    onChange={(event) => handleChange("note", event.target.value)}
                    rows={4}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                    placeholder="اكتب أي معلومات مهمة عن الحالة أو الموعد المطلوب"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-bold text-slate-950 transition hover:bg-cyan-400"
                >
                  إرسال الطلب
                </button>

                {sent && (
                  <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm leading-7 text-cyan-100">
                    تم إرسال الطلب بنجاح بصيغة تجريبية داخل الواجهة، ويمكن ربطه لاحقًا بواتساب الأعمال أو بريد المركز أو نظام حجز فعلي.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-cyan-600 to-sky-900 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-flex rounded-full bg-white/10 px-4 py-1 text-sm font-semibold text-cyan-100">جاهزون لخدمتكم</span>
                <h3 className="mt-4 text-3xl font-bold sm:text-4xl">مركز علاجي يضع راحة المريض وثقته في المقام الأول</h3>
                <p className="mt-4 max-w-2xl leading-8 text-cyan-50/90">
                  إذا كنتم تبحثون عن موقع رسمي حديث لمركز علاج وغسيل الكلى في مصراتة، فهذه الواجهة صُممت لتكون واضحة،
                  احترافية، وقابلة للتطوير بإضافة أرقام التواصل، الموقع الدقيق، وربط الحجز الإلكتروني متى شئتم.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm font-semibold text-cyan-100">العنوان العام</p>
                  <p className="mt-3 text-lg font-bold">مصراتة - ليبيا</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm font-semibold text-cyan-100">تنظيم العمل</p>
                  <p className="mt-3 text-lg font-bold">فترتان يوميًا</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5 sm:col-span-2">
                  <p className="text-sm font-semibold text-cyan-100">ملاحظة</p>
                  <p className="mt-3 leading-7 text-cyan-50/90">
                    يمكن لاحقًا إضافة الخرائط، أرقام الهواتف الرسمية، صور المركز، وصفحات منفصلة للأطباء والخدمات التفصيلية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 py-8 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3 text-slate-300">
            <LogoIcon className="h-5 w-5 text-cyan-300" />
            <span>مركز علاج وغسيل الكلى - مصراتة</span>
          </div>
          <p>© {year} جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
