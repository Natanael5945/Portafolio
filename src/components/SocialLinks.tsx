import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { cn } from '../lib/utils'

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { href: profile.social.github, label: 'GitHub', Icon: FaGithub },
    { href: profile.social.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ]
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className="size-[18px]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
