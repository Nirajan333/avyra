import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { buttonStyles, type ButtonStyleProps } from '@/components/ui/button-styles'
import { cn } from '@/utils/cn'

interface BaseProps extends ButtonStyleProps {
  className?: string
  children: ReactNode
}

type AsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { to?: undefined; href?: undefined }

type AsLink = BaseProps & Omit<LinkProps, keyof BaseProps | 'to'> & { to: string; href?: undefined }

type AsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | 'href'> & {
    href: string
    to?: undefined
  }

export type ButtonProps = AsButton | AsLink | AsAnchor

/** One button for every action: renders a router link, a plain anchor or a <button>. */
export function Button(props: ButtonProps) {
  if (props.to !== undefined) {
    const { variant, size, className, children, to, ...rest } = props
    return (
      <Link to={to} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
        {children}
      </Link>
    )
  }

  if (props.href !== undefined) {
    const { variant, size, className, children, href, ...rest } = props
    return (
      <a href={href} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
        {children}
      </a>
    )
  }

  const { variant, size, className, children, type = 'button', ...rest } = props
  return (
    <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
      {children}
    </button>
  )
}
