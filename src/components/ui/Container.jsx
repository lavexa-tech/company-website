export function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={`mx-auto w-full max-w-7xl px-page-margin-mobile md:px-page-margin-desktop ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
