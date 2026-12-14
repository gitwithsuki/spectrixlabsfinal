type SectionHeadingProps = {
  tag: string;
  title: string;
  description?: string;
  accent?: 'cyan' | 'amber';
};

const accentMap = {
  cyan: 'text-volt-400',
  amber: 'text-amberGlow-400',
};

export default function SectionHeading({ tag, title, description, accent = 'cyan' }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-14 px-4">
      <span className="section-heading-tag">{'//'}</span>
      <p className="section-heading-tag">{tag}</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-slate-400 leading-relaxed text-base sm:text-lg">{description}</p>
      )}
      <div className={`mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent ${accent === 'amber' ? 'via-amberGlow-400' : 'via-volt-400'} to-transparent`} />
    </div>
  );
}
