import { useEffect, useMemo, useState } from 'react'
import { PixbeamConfig, resolveConfig } from '../config'
import { DeepPartial, locales, PixbeamLocale, PixbeamMessages, resolveMessages } from '../i18n'
import { cx, PixbeamClassNames } from './class-names'
import { ReceiveView } from './ReceiveView'
import { SendView } from './SendView'

type Tab = 'send' | 'receive'

export interface PixbeamProps {
  config?: Partial<PixbeamConfig>
  /** Built-in UI language. Defaults to `'en'`. */
  locale?: PixbeamLocale
  /** Override any UI text on top of `locale`. */
  messages?: DeepPartial<PixbeamMessages>
  /** Extra classes per part of the UI. */
  classNames?: PixbeamClassNames
  heading?: string
  intro?: string
}

function tabFromHash(m: PixbeamMessages): Tab {
  if (typeof location === 'undefined') return 'send'
  const hash = decodeURIComponent(location.hash.slice(1))
  const receive = new Set([m.tabs.receiveHash, ...Object.values(locales).map((l) => l.tabs.receiveHash)])
  return receive.has(hash) ? 'receive' : 'send'
}

export function Pixbeam({ config: overrides, locale = 'en', messages: textOverrides, classNames: c = {}, heading, intro }: PixbeamProps) {
  const config = useMemo(() => resolveConfig(overrides), [])
  const m = useMemo(() => resolveMessages(locale, textOverrides), [locale, textOverrides])
  const [tab, setTab] = useState<Tab>('send')

  useEffect(() => {
    const onHash = () => setTab(tabFromHash(m))
    onHash()
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [m])

  return (
    <div className="pb">
      <nav className="pb-tabs" aria-label={m.tabs.label}>
        <div className={cx('pb-tabs-inner', c.container)}>
          <div className={cx('pb-tabs-list', c.tabs)}>
            {(['send', 'receive'] as Tab[]).map((t) => (
              <a
                key={t}
                href={`#${t === 'send' ? m.tabs.sendHash : m.tabs.receiveHash}`}
                className={cx('pb-tab', c.tab)}
                aria-current={tab === t ? 'page' : undefined}
              >
                {t === 'send' ? m.tabs.send : m.tabs.receive}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <div className={cx('pb-body', c.container)}>
        {heading && <h1 className={cx('pb-title', c.title)}>{heading}</h1>}
        {intro && <p className={cx('pb-intro', c.intro)}>{intro}</p>}
        <SendView config={config} messages={m} classNames={c} active={tab === 'send'} />
        <ReceiveView config={config} messages={m} classNames={c} active={tab === 'receive'} />
      </div>
    </div>
  )
}
