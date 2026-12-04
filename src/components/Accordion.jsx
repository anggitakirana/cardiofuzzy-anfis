import { useState } from 'react'
import Icon from './Icon'

// tone: 'blue' (latar biru pucat) | 'white'
export default function Accordion({ id, icon, title, subtitle, tone = 'white', defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen)
  const blue = tone === 'blue'

  return (
    <section aria-labelledby={id}>
      <div
        className={`rounded-lg shadow-sm overflow-hidden border ${
          blue ? 'bg-soft-pale-blue border-primary-tint' : 'bg-surface border-outline-variant'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={`w-full text-left cursor-pointer p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change ${
            blue ? 'hover:bg-primary-tint' : 'hover:bg-soft-pale-blue'
          }`}
        >
          <div className="flex items-center gap-gutter-sm">
            <Icon name={icon} className={`text-headline-lg ${blue ? 'text-primary-dark' : 'text-muted-medical-blue'}`} />
            <div>
              <h2
                id={id}
                className={`font-headline text-headline-lg ${blue ? 'text-primary-dark' : 'text-on-surface'}`}
              >
                {title}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">{subtitle}</p>
            </div>
          </div>
          <Icon
            name="expand_more"
            className={`text-headline-lg transition-transform duration-state-change ease-state-change ${
              blue ? 'text-primary-dark' : 'text-on-surface-muted'
            } ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div
            className={`p-gutter-lg pt-gutter-md flex flex-col gap-gutter-lg border-t ${
              blue ? 'border-primary-tint bg-soft-pale-blue' : 'border-outline-variant'
            }`}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
