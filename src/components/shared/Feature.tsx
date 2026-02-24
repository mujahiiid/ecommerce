interface FeatureProps {
  icon: string;
  text: string;
  description: string;
}
export default function Feature(props: FeatureProps) {
  return (
    <article className='bg-[var(--app-surface)] border border-[var(--app-border)] rounded-2xl p-6 text-center shadow-[0_18px_36px_-28px_rgba(15,23,42,0.35)] transition-transform duration-300 hover:-translate-y-1'>
      <p className='text-4xl mb-4' aria-hidden='true'>{props.icon}</p>
      <h3 className='text-xl font-semibold mb-2'>{props.text}</h3>
      <p className='text-[var(--app-muted)]'>{props.description}</p>
    </article>
  )
}

