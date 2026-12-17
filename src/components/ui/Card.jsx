export function Card({ as: Tag = 'article', className = '', children, ...props }) {
  return (
    <Tag
      className={`rounded border border-outline-variant bg-surface-container-lowest transition-[transform,border-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-primary ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
