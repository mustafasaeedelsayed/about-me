import Image from "next/image";

const projects = [
  {
    name: "MoveWell Physiotherapy Clinic",
    href: "https://dr-mustafa-clinic.vercel.app/",
    image: "/shots/movewell.webp",
    alt: "Home page of the MoveWell clinic site: the headline “Move Better. Live Free.” beside a portrait, with a Book Now button.",
    line: "A clinic site with a booking flow, designed and built by me.",
  },
  {
    name: "Covertina",
    href: "https://covertina.vercel.app",
    image: "/shots/covertina.webp",
    alt: "The Covertina brand site in Arabic, laid out right to left, showing a wafer pack beside a large “1963”.",
    line: "An Arabic brand site with a story-mode scroll, laid out right to left.",
  },
  {
    name: "Duck Tower",
    href: "https://kamel-ehtiati-game.vercel.app",
    image: "/shots/duck-tower.webp",
    alt: "The Duck Tower game site in Arabic: a bearded man on a red sofa with a yellow duck, under a hand-lettered title.",
    line: "A web game, and the UI/UX study behind it.",
  },
  {
    name: "Penta-b",
    href: "https://penta-b-site.vercel.app",
    image: "/shots/penta-b.webp",
    alt: "The Penta-b home page: the headline “Powering Smart Cities & Enterprises with Geospatial Intelligence” beside an isometric city map.",
    line: "A homepage redesign, designed in Figma and built in React, Vite and Tailwind.",
  },
];

export default function Home() {
  return (
    <div className="page">
      <header>
        <h1>Mustafa Saeed</h1>
        <p className="role">UI/UX designer · Awsim, Giza, Egypt · Open to remote</p>
        <div className="intro">
          <p>
            I design interfaces in Figma and ship them as working sites and apps.
          </p>
          <p>
            I’m also studying physiotherapy, which is why one of these projects is a
            clinic site.
          </p>
        </div>
      </header>

      <main>
        {projects.map((p) => (
          <section key={p.name} aria-labelledby={p.name.replace(/\W+/g, "-")}>
            <h2 id={p.name.replace(/\W+/g, "-")}>{p.name}</h2>
            <figure>
              <Image src={p.image} alt={p.alt} width={1200} height={750} />
            </figure>
            <p>{p.line}</p>
            <p>
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                Visit {p.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </section>
        ))}

        <section className="contact" aria-labelledby="contact">
          <h2 id="contact">Contact</h2>
          <ul>
            <li>
              <a href="mailto:mustafasaeedelsayed@gmail.com">
                mustafasaeedelsayed@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.behance.net/mustafasaeed21"
                target="_blank"
                rel="noopener noreferrer"
              >
                Behance portfolio
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>Awsim, Giza, Egypt</li>
            <li>Open to remote</li>
          </ul>
        </section>
      </main>

      <footer>
        <p>© Mustafa Saeed</p>
      </footer>
    </div>
  );
}
