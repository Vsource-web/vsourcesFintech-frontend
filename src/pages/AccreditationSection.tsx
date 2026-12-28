import React, { memo } from "react";
import { motion } from "framer-motion";

interface AccreditationLogo {
  src: string;
  alt: string;
  href?: string;
}

interface AccreditationGroup {
  id: string;
  title: string;
  logos: AccreditationLogo[];
}

const accreditationGroups: AccreditationGroup[] = [
  {
    id: "accreditation",
    title: "ACCREDITATION",
    logos: [
      {
        src: "/assets/images/icef.webp",
        alt: "ICEF Accreditation",
        href: "https://www.icef.com/agency/0016M00002d5M0sQAE",
      },
    ],
  },
  {
    id: "certifications",
    title: "CERTIFICATIONS",
    logos: [
      {
        src: "/assets/images/BritishCouncil.png",
        alt: "British Council Certification",
      },
      {
        src: "/assets/images/ets.jpeg",
        alt: "ETS Certification",
      },
    ],
  },
  {
    id: "memberships",
    title: "MEMBERSHIPS",
    logos: [
      {
        src: "/assets/images/images.png",
        alt: "EAIE Membership",
      },
      {
        src: "/assets/images/nafsa.jpg",
        alt: "NAFSA Membership",
      },
    ],
  },
];

const LogoItem = memo(function LogoItem({ logo }: { logo: AccreditationLogo }) {
  const image = (
    <motion.img
      src={logo.src}
      alt={logo.alt}
      loading="lazy"
      decoding="async"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-[80px] w-full max-w-[220px] object-contain sm:h-[95px] lg:h-[110px]"
    />
  );

  return logo.href ? (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-w-0 items-center justify-center rounded-lg p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {image}
    </a>
  ) : (
    <div className="flex min-w-0 items-center justify-center p-2">{image}</div>
  );
});

const Accreditation = memo(function Accreditation() {
  return (
    <section
      aria-label="Accreditations, certifications and memberships"
      className="w-full overflow-hidden bg-white py-6 sm:py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-y-6 md:grid-cols-5 md:gap-x-4 lg:gap-x-6">
          {accreditationGroups.map((group) => (
            <div
              key={group.id}
              data-aos="fade-up"
              data-aos-duration="800"
              className={`min-w-0 ${
                group.logos.length === 1 ? "md:col-span-1" : "md:col-span-2"
              }`}
            >
              {/* Section heading */}
              <h2 className="mb-3 text-center text-sm font-semibold leading-tight tracking-wide text-[#333] md:text-xs lg:text-base">
                {group.title}
              </h2>

              {/* Section logos */}
              <div
                className={`mx-auto grid w-full max-w-[480px] items-center gap-3 sm:gap-4 ${
                  group.logos.length === 1 ? "grid-cols-1" : "grid-cols-2"
                }`}
              >
                {group.logos.map((logo) => (
                  <LogoItem key={logo.src} logo={logo} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Accreditation;
