import { createFileRoute } from "@tanstack/react-router";
import { type CSSProperties, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpLeft,
  FileText,
  MapPin,
  Menu,
  Newspaper,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageViewer, type ArchiveImage } from "@/components/family/image-viewer";
import { historyParagraphs, biographyParagraphs, childrenNames, familyNews } from "@/data/family";

const hero = "/media/najdi-village-hero.png";
const logo = "/media/alrashoud-logo.png";
const house = "/media/najdi-house.jpg";
const door = "/media/najdi-door.jpg";
const lane = "/media/najdi-lane.jpg";
const palmsHouse = "/media/najdi-palms-house.webp";
const historyImage = "/media/najdi-alley-tower.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "أسرة الرشود | تاريخ ونسب وأعلام أسرة الرشود باليمامة" },
      {
        name: "description",
        content:
          "تعرّف على تاريخ أسرة الرشود ونسبها وسيرة الشيخ مبارك بن رشود، وتصفّح مكتبة الصور والوثائق وأخبار الأسرة من بلدة اليمامة بمحافظة الخرج.",
      },
      { property: "og:title", content: "أسرة الرشود | إرث اليمامة" },
      {
        property: "og:description",
        content:
          "تاريخ أسرة الرشود ونسبها وأعلامها، وإرثها الممتد عبر الأجيال في بلدة اليمامة بمحافظة الخرج.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { id: "history", label: "التاريخ والنسب" },
  { id: "biography", label: "الأعلام" },
  { id: "documents", label: "الوثائق" },
  { id: "gallery", label: "الصور" },
  { id: "news", label: "الأخبار" },
];
const gallery: ArchiveImage[] = [
  { src: lane, title: "العمارة النجدية" },
  { src: door, title: "الأبواب النجدية" },
  { src: house, title: "بيوت الطين" },
  { src: palmsHouse, title: "البيوت والنخيل" },
];
const documents: ArchiveImage[] = [];

function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{subtitle}</p>
      <h2>{title}</h2>
      <Ornament />
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [viewingDocuments, setViewingDocuments] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const openImage = (index: number, isDocument = false) => {
    setViewingDocuments(isDocument);
    setSelected(index);
  };
  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="أسرة الرشود، أعلى الصفحة">
            <span
              className="brand-mark"
              aria-hidden="true"
              style={{ "--brand-mark": `url(${logo})` } as CSSProperties}
            />
          </a>
          <nav className="desktop-nav" aria-label="أقسام الموقع">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </nav>
          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="أقسام الموقع على الجوال">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} onClick={() => setMenuOpen(false)}>
                {section.label}
                <ArrowUpLeft size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section id="top" className="family-hero">
          <img
            className="hero-image"
            src={hero}
            alt="مشهد توضيحي لبيوت نجد الطينية وأبوابها الخشبية عند الغروب"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <Ornament />
            <p className="hero-eyebrow">جذور راسخة، وإرث يمتدّ عبر الأجيال</p>
            <h1>أسرة الرشود</h1>
            <p className="hero-location">
              <MapPin size={17} /> بلدة اليمامة · محافظة الخرج
            </p>
          </div>
          <div className="hero-bottom">
            <span>من اليمامة… تبدأ الحكاية</span>
            <div className="hero-bottom-cta">
              <span>تعرّف على تاريخ الأسرة</span>
              <a href="#history" aria-label="الانتقال إلى تاريخ الأسرة">
                <ArrowDown size={20} />
              </a>
            </div>
            <span>المملكة العربية السعودية</span>
          </div>
        </section>
        <div className="hero-ornament-strip" aria-hidden="true" />
        <section id="history" className="content-section history-section">
          <div className="section-container">
            <SectionHeading title="تاريخ ونسب الأسرة" subtitle="الجذور والانتماء" />
            <div className="reading-column history-reading">
              {historyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="lineage-strip">
              <span>آل رشود</span>
              <i />
              <span>الأجاودة</span>
              <i />
              <span>الغوانم</span>
              <i />
              <span>زعب</span>
              <i />
              <span>بنو سليم</span>
            </div>
          </div>
          <img
            className="history-landscape"
            src={historyImage}
            alt="زقاق قرية تراثية ببرج طيني ونخيل"
            width={1942}
            height={809}
            loading="lazy"
          />
        </section>
        <section id="biography" className="content-section biography-section">
          <div className="section-container">
            <SectionHeading title="التراجم والأعلام" subtitle="رجالٌ تركوا أثرًا" />
            <div className="biography-ledger">
              <aside className="biography-intro" aria-label="بطاقة الشيخ مبارك بن رشود">
                <p>الشيخ</p>
                <h3>
                  مبارك بن محمد بن رشود بن محمد بن رشود
                  <br /> الأجاودة الغانمي الزعبي
                </h3>
                <dl className="biography-facts">
                  <div>
                    <dt>الفترة</dt>
                    <dd>منتصف القرن التاسع عشر — بداية القرن العشرين الميلادي</dd>
                  </div>
                  <div>
                    <dt>المكان</dt>
                    <dd>بلدة اليمامة · محافظة الخرج</dd>
                  </div>
                </dl>
                <div className="biography-children">
                  <h4>الأبناء</h4>
                  <ol aria-label="أبناء الشيخ مبارك">
                    {childrenNames.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ol>
                </div>
              </aside>
              <div className="biography-narrative reading-column">
                <section aria-labelledby="biography-birth">
                  <h3 id="biography-birth">المولد والنشأة</h3>
                  <p>{biographyParagraphs[0]}</p>
                  <p>{biographyParagraphs[1]}</p>
                </section>
                <section aria-labelledby="biography-legacy">
                  <h3 id="biography-legacy">سيرته وأثره</h3>
                  <p>{biographyParagraphs[2]}</p>
                </section>
                <section aria-labelledby="biography-children">
                  <h3 id="biography-children">الأبناء</h3>
                  <p>{biographyParagraphs[3]}</p>
                  <p>{biographyParagraphs[4]}</p>
                </section>
                <section aria-labelledby="biography-death">
                  <h3 id="biography-death">الوفاة</h3>
                  <p>{biographyParagraphs[5]}</p>
                </section>
              </div>
            </div>
          </div>
        </section>
        <div className="section-divider">
          <Ornament />
        </div>
        <section id="documents" className="content-section">
          <div className="section-container">
            <SectionHeading title="الوثائق والمخطوطات" subtitle="شواهد من الذاكرة" />
            {documents.length > 0 ? (
              <div className="documents-grid">
                {documents.map((document, index) => (
                  <Button
                    variant="ghost"
                    className="document-preview"
                    key={document.src}
                    onClick={() => openImage(index, true)}
                  >
                    <img src={document.src} alt={document.title} loading="lazy" />
                  </Button>
                ))}
              </div>
            ) : (
              <div className="empty-archive">
                <FileText size={32} strokeWidth={1.2} />
                <p>ستُضاف الوثائق هنا قريبًا</p>
              </div>
            )}
          </div>
        </section>
        <section id="gallery" className="content-section gallery-section">
          <div className="section-container wide">
            <SectionHeading title="مكتبة الصور" subtitle="ملامح من تراثنا" />
            <div className="gallery-grid">
              {gallery.map((image, index) => (
                <figure key={image.src}>
                  <Button
                    variant="ghost"
                    className="gallery-image"
                    onClick={() => openImage(index)}
                    aria-label={`عرض ${image.title}`}
                  >
                    <img src={image.src} alt={image.title} loading="lazy" />
                    <span className="image-open">
                      <ArrowUpLeft size={21} />
                    </span>
                  </Button>
                  <figcaption>
                    <span>{image.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section id="news" className="content-section news-section">
          <div className="section-container">
            <SectionHeading title="أخبار الأسرة" subtitle="صلة تتجدّد" />
            {familyNews.length ? (
              familyNews.map((news) => (
                <article key={news.title} className="news-item">
                  <time>{news.date}</time>
                  <h3>{news.title}</h3>
                  <p>{news.body}</p>
                </article>
              ))
            ) : (
              <div className="empty-news">
                <Newspaper size={24} strokeWidth={1.2} />
                <p>ستُنشر أخبار الأسرة هنا عند توفرها</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <h2>أسرة الرشود</h2>
            <p>بلدة اليمامة · محافظة الخرج</p>
          </div>
          <Ornament />
          <p>إرثٌ يُروى، وأثرٌ يبقى</p>
          <a href="#top" aria-label="العودة لأعلى الصفحة">
            <ArrowDown className="rotate-180" size={20} />
          </a>
        </div>
      </footer>
      <ImageViewer
        images={viewingDocuments ? documents : gallery}
        selected={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
