import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { NAV_ITEMS } from '@/components/layout/nav-items'
import { useLocale } from '@/lib/locale'

/** Quick-jump tiles to every section, mirroring the reference dashboard's "Navegación Rápida". */
export function QuickNav() {
  const { t } = useLocale()
  const items = NAV_ITEMS.filter((i) => i.path !== '/')
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item, i) => {
        const Icon = item.icon
        return (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.25 }}
          >
            <Link
              to={item.path}
              className="flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-3 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary"
            >
              <Icon size={16} className="shrink-0 text-accent-strong" />
              <span className="truncate">{t(item.label)}</span>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
