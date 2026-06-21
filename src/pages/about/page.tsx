import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import { Globe, Heart, Eye, Award, Users, Star, CheckCircle } from "lucide-react";

const stats = [
  { valueAr: "+50", valueEn: "50+", labelAr: "وجهة سياحية", labelEn: "Destinations" },
  { valueAr: "+10K", valueEn: "10K+", labelAr: "عميل سعيد", labelEn: "Happy Clients" },
  { valueAr: "+15", valueEn: "15+", labelAr: "سنة خبرة", labelEn: "Years Experience" },
  { valueAr: "4.9", valueEn: "4.9", labelAr: "تقييم العملاء", labelEn: "Client Rating" },
];

const whyUs = [
  { icon: Award, titleAr: "خبرة موثوقة", titleEn: "Trusted Experience", descAr: "أكثر من 15 عامًا في صناعة السياحة والسفر مع آلاف العملاء الراضين.", descEn: "Over 15 years in the tourism and travel industry with thousands of satisfied clients." },
  { icon: Globe, titleAr: "وجهات متنوعة", titleEn: "Diverse Destinations", descAr: "نغطي أكثر من 50 وجهة سياحية حول العالم في آسيا وأوروبا وأفريقيا.", descEn: "We cover more than 50 tourist destinations worldwide across Asia, Europe and Africa." },
  { icon: Users, titleAr: "مرشدون محترفون", titleEn: "Professional Guides", descAr: "فريقنا من المرشدين السياحيين يتحدث العربية والإنجليزية ويضمن تجربة مميزة.", descEn: "Our team of tour guides speaks Arabic and English and guarantees an exceptional experience." },
  { icon: Star, titleAr: "إقامة فاخرة", titleEn: "Luxury Accommodation", descAr: "نختار أفضل الفنادق والمنتجعات لضمان راحتكم واستمتاعكم.", descEn: "We select the best hotels and resorts to ensure your comfort and enjoyment." },
  { icon: Heart, titleAr: "خدمة شخصية", titleEn: "Personal Service", descAr: "نصمم كل رحلة وفق احتياجاتكم وتفضيلاتكم لتجربة فريدة.", descEn: "We design every trip according to your needs and preferences for a unique experience." },
  { icon: CheckCircle, titleAr: "أسعار تنافسية", titleEn: "Competitive Prices", descAr: "أفضل الأسعار مع ضمان جودة الخدمة وعدم وجود تكاليف مخفية.", descEn: "Best prices with guaranteed service quality and no hidden costs." },
];

export default function AboutPage() {
  const { lang } = useLang();

  return (
    <div>
      {/* Page hero */}
      <div className="relative h-52 md:h-64 bg-navy flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512100356356-de1b84283e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200')" }}
        />
        <div className="relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                {lang === "ar" ? "تعرف علينا" : "Get to Know Us"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>
              {t("about.title", lang)}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                {t("about.story", lang)}
              </span>
            </div>
              <h2 className="text-3xl font-bold mb-5" style={{ fontFamily: "var(--font-sans)" }}>
                {lang === "ar" ? "التلال والرمال — قصة شغف بالسفر" : "Tilal Rimal — A Story of Passion for Travel"}
            </h2>
            {lang === "ar" ? (
              <>
                <h3 className="text-2xl font-semibold mb-3">مرحبًا بكم في التلال والرمال</h3>
                <h4 className="text-lg font-medium mb-2">لتنظيم الرحلات السياحية</h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  نقدّم رحلات سياحية عالية الجودة بأسعار تنافسية، حيث نمزج بين المتعة والقيمة المفيدة لنصنع لكم تجارب لا تُنسى. فريقنا الشاب والشغوف يخطط وينفذ كل رحلة بدقة، ليمنحكم ذكريات تبقى مدى الحياة. انضموا إلينا لاكتشاف جمال المملكة العربية السعودية، بين الطبيعة الخلابة، والمعالم التاريخية، والمغامرات الممتعة بأسلوب مختلف.
                </p>
                <h5 className="text-sm font-semibold mt-4 mb-2">موثوقون وذو خبرة</h5>
                <p className="text-muted-foreground leading-relaxed mb-4">نُنظم رحلات فريدة تجمع بين المتعة والمغامرة والقيمة المفيدة في ربوع المملكة.</p>
                <h3 className="text-2xl font-semibold mt-6 mb-3">رؤيتنا</h3>
                <p className="text-muted-foreground leading-relaxed">
                  نطمح إلى تنظيم رحلات سياحية تجمع بين الجودة العالية والأسعار التنافسية، حيث ندمج اللحظات الممتعة بالقيم المفيدة. نسعى لأن تكون رحلاتنا فارقة ونقطة تحوّل في تجديد مفهوم الترفيه السياحي في المملكة، مما يتماشى مع رؤية المملكة 2030. نؤمن بأن التجارب السياحية يجب أن تُثري حياة الأفراد، وتعزز من استكشاف جمال بلادنا وثقافتها الفريدة.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-semibold mb-3">Welcome to Tilal Rimal</h3>
                <h4 className="text-lg font-medium mb-2">For Tourism Trip Organization</h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We provide high-quality tourist trips at competitive prices, blending enjoyment with valuable experiences to create unforgettable memories for you. Our young and passionate team plans and executes every trip with precision, giving you memories that last a lifetime. Join us to discover the beauty of Saudi Arabia, amidst stunning nature, historical landmarks, and enjoyable adventures in a unique style.
                </p>
                <h5 className="text-sm font-semibold mt-4 mb-2">Trusted &amp; Experienced</h5>
                <p className="text-muted-foreground leading-relaxed mb-4">We organize unique trips that combine enjoyment, adventure, and valuable experiences throughout the Kingdom.</p>
                <h3 className="text-2xl font-semibold mt-6 mb-3">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We aspire to organize tourist trips that combine high quality with competitive prices, integrating enjoyable moments with valuable experiences. We strive to make our trips distinctive and transformative in renewing the concept of tourism entertainment in the Kingdom, aligning with Saudi Vision 2030. We believe that tourism experiences should enrich individuals' lives and enhance the exploration of our country's beauty and unique culture.
                </p>
              </>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="About Tilal Rimal"
                className="w-full h-72 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold text-gold mb-1">
                  {lang === "ar" ? stat.valueAr : stat.valueEn}
                </div>
                <div className="text-white/60 text-sm">
                  {lang === "ar" ? stat.labelAr : stat.labelEn}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Heart,
              titleKey: "about.mission",
              descAr: "تقديم تجارب سياحية استثنائية تجمع بين الجودة العالية والأسعار المناسبة، مع ضمان راحة عملائنا وسلامتهم في كل رحلة.",
              descEn: "Providing exceptional tourism experiences that combine high quality and reasonable prices, while ensuring the comfort and safety of our clients on every trip.",
              bg: "bg-amber-50",
              border: "border-gold/20",
            },
            {
              icon: Eye,
              titleKey: "about.vision",
              descAr: "أن نكون الوكالة السياحية الأولى والأكثر موثوقية في المملكة العربية السعودية ومنطقة الخليج، ونافذة كل مسافر نحو العالم.",
              descEn: "To be the leading and most trusted tourism agency in Saudi Arabia and the Gulf region, and the gateway of every traveler to the world.",
              bg: "bg-blue-50/30",
              border: "border-primary/10",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`${item.bg} border ${item.border} rounded-2xl p-8`}
            >
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-sans)" }}>
                {t(item.titleKey, lang)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {lang === "ar" ? item.descAr : item.descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-muted/40 py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                {lang === "ar" ? "مزايانا" : "Our Advantages"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "var(--font-sans)" }}>
              {t("about.whyUs", lang)}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <h4 className="font-bold mb-2">{lang === "ar" ? item.titleAr : item.titleEn}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {lang === "ar" ? item.descAr : item.descEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
