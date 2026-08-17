export default function Badge({ children, tone = 'navy' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}