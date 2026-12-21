const variantStyles = {
  default: "border border-accent-400/40 bg-accent-500/15 text-accent-700 dark:text-accent-200",
  secondary: "border border-line bg-surface/70 text-muted backdrop-blur",
  outline: "border border-line text-muted",
}

const Badge = ({ children, variant = 'default', className = '' }) => {
  const baseStyles =
    "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors hover:border-accent-400/60 hover:text-body sm:px-3 sm:text-xs"

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
