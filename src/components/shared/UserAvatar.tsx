import { UserRound } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function UserAvatar({ name, src, className }: { name?: string | null; src?: string | null; className?: string }) {
  const initials = name?.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return (
    <Avatar className={className}>
      <AvatarImage src={src ?? undefined} alt="" />
      <AvatarFallback aria-label={initials ? `${name} initials` : 'Default profile picture'}>
        {initials || <UserRound size={18} aria-hidden />}
      </AvatarFallback>
    </Avatar>
  )
}
