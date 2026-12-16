import BaliTime from "@/components/BaliTime";
import BookingForm from "@/components/BookingForm";
import Dining from "@/components/Dining";
import Experiences from "@/components/Experiences";
import Lagoon from "@/components/Lagoon";
import Motion from "@/components/Motion";
import Pic from "@/components/Pic";
import Pools from "@/components/Pools";
import Rail from "@/components/Rail";
import Rooms from "@/components/Rooms";
import Story from "@/components/Story";
import { BOOK, OFFERS, PALACE, SITE, VENUES } from "@/lib/content";

const ext = { target: "_blank", rel: "noopener" } as const;
const num = new Intl.NumberFormat("en");

const FOOTER = [
  ["Resort map", `${SITE}/resort-map/`],
  ["FAQ", `${SITE}/faq/`],
  ["Policy", `${SITE}/hotel-policy/`],
  ["Gallery", `${SITE}/gallery/`],
  ["CSR", `${SITE}/csr/`],
  ["Instagram", "https://www.instagram.com/ayodyabali/"],
  ["Facebook", "https://www.facebook.com/ayodyaresortbali"],
  ["YouTube", "https://www.youtube.com/@ayodyaresortbali"],
];

const CONTACT = [
  ["Call", "+62\u00a0361\u00a0771102", "tel:+62361771102"],
  ["Email", "info@ayodyaresortbali.com", "mailto:info@ayodyaresortbali.com"],
  ["WhatsApp", "+62\u00a0851\u00a07503\u00a05923", "https://wa.me/6285175035923"],
  ["Map", "Directions", "https://www.google.com/maps/search/?api=1&query=Ayodya+Resort+Bali"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Ayodya Resort Bali",
  url: SITE,
  telephone: "+62 361 771102",
  starRating: { "@type": "Rating", ratingValue: "5" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jalan Pantai Mengiat",
    addressLocality: "Nusa Dua",
    addressRegion: "Bali",
    postalCode: "80363",
    addressCountry: "ID",
  },
};

export default function Page() {
  return (
    <>
      <a className="skip" href="#story">Skip to main content</a>
      <Rail />
      <main>
        <section id="home" className="hero" tabIndex={-1} aria-labelledby="home-h">
          <div className="fit hero-view">
            <Lagoon />
            <div className="hero-band">
              <div>
                <h1 id="home-h"><span><span>Kingdom of</span></span> <span><span>Hospitality</span></span></h1>
                <p>Five stars on Mengiat Beach, Nusa&nbsp;Dua.</p>
              </div>
              <BookingForm />
            </div>
          </div>
        </section>

        <Story />
        <Rooms />

        <section id="palace" className="palace" tabIndex={-1} aria-labelledby="palace-h">
          <div className="fit palace-view">
            <div className="palace-text">
              <h2 id="palace-h">Ayodya Palace, a quieter&nbsp;stay</h2>
              <p className="lead">Larger rooms, pool villas and a private lounge.</p>
              {/* Floor areas drawn to scale, one inside the other */}
              <div className="plan" aria-hidden="true">
                {PALACE.map((p) => {
                  const side = `${Math.sqrt(p.sqm / 225) * 100}%`;
                  return <i key={p.name} style={{ width: side, height: side }}><span>{p.sqm}</span></i>;
                })}
              </div>
              <ul>
                {PALACE.map((p) => (
                  <li key={p.name}><strong>{p.name}</strong><span>{p.sqm}&nbsp;sqm</span><em>{p.text}</em></li>
                ))}
              </ul>
              <p className="links">
                <a className="btn btn-stone" href={BOOK} {...ext}>Book the Palace</a>
                <a className="text-link" href={`${SITE}/ayodya-palace/`} {...ext} aria-label="Explore Ayodya Palace">Explore</a>
              </p>
            </div>
            <div className="palace-photo" data-meru>
              <Pic src="villa" w={1800} h={1161} alt="Mandavi Villa with its private pool, thatched bale and carved stone facade" pos="42% 50%" />
            </div>
          </div>
        </section>

        <Dining />
        <Experiences />
        <Pools />

        <section id="spa" className="spa" tabIndex={-1} aria-labelledby="spa-h">
          <div className="fit spa-view">
            <div className="spa-a" data-meru>
              <Pic src="spa-tea" w={1400} h={875} sizes="(max-width: 1099px) 100vw, 30vw" alt="A guest in a batik robe drinking tea at the spa" pos="78% 50%" />
            </div>
            <div className="spa-text">
              <h2 id="spa-h">Spa at The Ayodya</h2>
              <p className="lead">Balinese massage, scrubs and facials.</p>
              <p>Daily, 9&nbsp;am to 11&nbsp;pm</p>
              <p className="links">
                <a className="btn btn-gold" href="https://wa.me/6281239072903" {...ext}>Reserve on WhatsApp</a>
                <a className="text-link" href={`${SITE}/spa/`} {...ext}>Treatments</a>
              </p>
            </div>
            <div className="spa-b" data-meru>
              <Pic src="spa-stone" w={1600} h={1000} sizes="(max-width: 1099px) 100vw, 30vw" alt="Hot stone massage on red batik cloth" />
            </div>
          </div>
        </section>

        <section id="weddings" className="wed" tabIndex={-1} aria-labelledby="wed-h">
          <div className="fit wed-view">
            <div className="wed-photos">
              <div data-meru><Pic src="wedding-aisle" alt="A bride walking down a flower-lined aisle on Mengiat Beach" pos="50% 62%" /></div>
              <div data-meru><Pic src="wedding-garden" w={1400} h={934} sizes="(max-width: 1099px) 50vw, 30vw" alt="Long tables and a flower arch set out in the Bali Garden" /></div>
            </div>
            <div className="wed-text">
              <div>
                <h2 id="wed-h">Marry on the sand</h2>
                <p>Beach ceremonies, Indian weddings and garden dinners.</p>
                <p className="links">
                  <a className="btn btn-maroon" href={`${SITE}/weddings/`} {...ext}>Plan a wedding</a>
                  <a className="text-link" href={`${SITE}/meetings/`} {...ext}>Meeting rooms</a>
                </p>
              </div>
              <ul className="venues">
                {VENUES.map((v) => (
                  <li key={v.name}>
                    <span>{v.name}</span><span>{num.format(v.sqm)}&nbsp;sqm</span>
                    <i aria-hidden="true" style={{ width: `${(v.sqm / 4482) * 100}%` }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="offers" className="offers" tabIndex={-1} aria-labelledby="offers-h">
          <div className="fit offers-view">
            <div className="offers-side">
              <h2 id="offers-h">Book direct and save</h2>
              <div className="offers-photo" data-meru>
                <Pic src="dinner-waves" w={1400} h={934} sizes="(max-width: 1099px) 100vw, 34vw" alt="A candlelit table for two on the beach under the stars" pos="46% 60%" />
              </div>
              <p><a className="text-link" href={`${SITE}/dining/dinner-by-the-waves-2/`} {...ext}>Dinner by the Waves</a></p>
            </div>
            <ul>
              {OFFERS.map((o) => (
                <li key={o.name}><a href={SITE + o.href} {...ext}><strong>{o.name}</strong><span>{o.text}</span></a></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="visit" className="visit" tabIndex={-1} aria-labelledby="visit-h">
          <div className="fit visit-view">
            <div className="visit-top">
              <div className="visit-text">
                <h2 id="visit-h">Come and&nbsp;stay</h2>
                <address>
                  <p>Jalan Pantai Mengiat, Nusa&nbsp;Dua 80363, Bali</p>
                  <BaliTime />
                  <ul>
                    {CONTACT.map(([n, v, h]) => (
                      <li key={n}><a href={h} {...(h.startsWith("http") ? ext : {})}><span>{n}</span> <b>{v}</b></a></li>
                    ))}
                  </ul>
                </address>
              </div>
              <div className="visit-photo">
                <Pic src="beach-aerial" w={1800} h={1013} sizes="(max-width: 1099px) 100vw, 60vw" alt="The resort from above, between its gardens and Mengiat Beach" pos="42% 50%" />
              </div>
            </div>
            <BookingForm nights />
            <footer>
              <ul>{FOOTER.map(([n, h]) => <li key={n}><a href={h} {...ext}>{n}</a></li>)}</ul>
              <p>© 2026 Ayodya Resort Bali</p>
            </footer>
          </div>
        </section>
      </main>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
