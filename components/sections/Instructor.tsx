import Image from "next/image";
import { INSTRUCTOR } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Instructor() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={INSTRUCTOR.heading} />
        <AnimateOnScroll>
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center gap-10 md:flex-row md:items-start">
              <div className="shrink-0">
                <div className="relative h-48 w-48 overflow-hidden rounded-2xl shadow-lg md:h-56 md:w-56">
                  <Image
                    src="/images/nelson-01.jpeg"
                    alt="Nelson Kenzo Tamashiro"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 192px, 224px"
                  />
                </div>
              </div>

              <div>
                <h3 className="mb-1 font-heading text-2xl font-bold text-warm-900">
                  {INSTRUCTOR.name}
                </h3>
                <p className="mb-6 text-sm font-medium text-primary-600">
                  {INSTRUCTOR.role}
                </p>

                <div className="mb-6 space-y-4">
                  {INSTRUCTOR.bio.map((paragraph, i) => (
                    <p key={i} className="leading-relaxed text-warm-600">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <ul className="space-y-2">
                  {INSTRUCTOR.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-center gap-2 text-sm text-warm-700"
                    >
                      <svg
                        className="h-4 w-4 shrink-0 text-secondary-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {cred}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
