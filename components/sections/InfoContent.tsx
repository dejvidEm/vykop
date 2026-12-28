import { InfoPage } from "@/data/info"
import FadeInUp from "@/components/utils/FadeInUp"
import PhoneText from "@/components/atoms/PhoneText"

interface InfoContentProps {
  page: InfoPage
}

export default function InfoContent({ page }: InfoContentProps) {
  return (
    <article className="px-6 md:px-container-margin py-lg md:py-xl max-w-4xl">
      {page.sections.map((section, i) => (
        <FadeInUp key={i} delay={i * 60} className="mb-lg">
          <h2 className="font-h2 text-h2 text-primary mb-md">{section.heading}</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            <PhoneText text={section.body} />
          </p>
        </FadeInUp>
      ))}
    </article>
  )
}
