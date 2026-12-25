import { cx } from './class-names'

export function Stats({ rows, className }: { rows: [string, string | number][]; className?: string }) {
  if (!rows.length) return null
  return (
    <dl className={cx('pb-stats', className)}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
