'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Brain, Users, Settings, LayoutDashboard } from 'lucide-react'
import { Profissional } from '@/lib/types'

interface DashboardSidebarProps {
  profissional: Profissional | null
}

const navItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Pacientes',
    href: '/dashboard/pacientes',
    icon: Users,
  },
  {
    title: 'Configuracoes',
    href: '/dashboard/configuracoes',
    icon: Settings,
  },
]

export function DashboardSidebar({ profissional }: DashboardSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="hidden w-64 flex-shrink-0 border-r bg-card md:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Brain className="h-7 w-7 text-primary" />
          <span className="text-lg font-semibold">PsiAnamnese</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/dashboard' && pathname.startsWith(item.href))
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.title}
              </Link>
            )
          })}
        </nav>

        {/* Profile */}
        <div className="border-t p-4">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-sm font-medium truncate">
              {profissional?.nome_completo || 'Profissional'}
            </p>
            {profissional?.crp && (
              <p className="text-xs text-muted-foreground">
                CRP: {profissional.crp}
              </p>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}
