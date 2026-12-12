type Props = { tags: string[]; active: string | null; onChange: (tag: string | null) => void }

const TagFilter: React.FC<Props> = ({ tags, active, onChange }) => {
  if (tags.length < 2) return null

  const chip = (selected: boolean) =>
    `rounded-lg border px-4 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper ${
      selected ? "border-copper bg-copper text-cream" : "border-copper/60 hover:bg-copper/20"
    }`

  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 px-2 sm:px-6">
      <button type="button" aria-pressed={active === null} className={chip(active === null)} onClick={() => onChange(null)}>
        All
      </button>
      {tags.map((t) => (
        <button key={t} type="button" aria-pressed={active === t} className={chip(active === t)} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}

export default TagFilter
