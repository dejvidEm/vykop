import FadeInUp from "@/components/utils/FadeInUp"

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  titleClass?: string
}

export default function PageHeader({ eyebrow, title, description, titleClass }: PageHeaderProps) {
  return (
    <header className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl">
      <div className="max-w-4xl">
        {eyebrow && (
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md block text-on-secondary-container">
              {eyebrow}
            </span>
          </FadeInUp>
        )}
        <FadeInUp delay={100}>
          <h1
            className={
              titleClass ??
              "font-display-xl text-[clamp(36px,7vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary"
            }
          >
            {title}
          </h1>
        </FadeInUp>
        {description && (
          <FadeInUp delay={200}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-md">
              {description}
            </p>
          </FadeInUp>
        )}
      </div>
    </header>
  )
}
