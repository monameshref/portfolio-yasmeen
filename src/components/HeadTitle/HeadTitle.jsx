export default function HeadTitle({ title, className = '' }) {
  return <h2 className={`rv font-display italic text-4xl md:text-6xl mb-10 ${className}`}>{title}</h2>;
}
