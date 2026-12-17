export function Card({ as: Tag = 'article', className = '', children, ...props }) {
  return (
    <Tag
      className={`rounded border border-outline-variant bg-surface-container-lowest ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
