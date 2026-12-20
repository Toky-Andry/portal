import { useState } from 'react'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel } from '../ui'
import { ArrowRightIcon, GlobeIcon, LayersIcon, ServerIcon, SparkIcon, WrenchIcon } from '../icons'

const services = [
  [
    GlobeIcon,
    'Sites web et e-commerce',
    'Websites & e-commerce',
    'Présentez vos offres sur mobile et ordinateur avec un catalogue, un panier et un paiement en ligne.',
    'Give customers a mobile-friendly storefront with a searchable catalog, cart and online checkout.',
  ],
  [
    LayersIcon,
    'Applications SaaS',
    'SaaS products',
    'Testez votre idée avec une première version qui inclut comptes utilisateurs, tableau de bord et gestion des accès.',
    'Test your idea with a first release that includes user accounts, a dashboard and role-based access.',
  ],
  [
    SparkIcon,
    'Automatisation IA',
    'AI automation',
    'Triez les demandes entrantes, préparez les réponses et gardez la validation finale grâce à des scénarios n8n ou Make.',
    'Route incoming requests and draft replies in n8n or Make while keeping final approval with your team.',
  ],
  [
    ServerIcon,
    'API et backend',
    'APIs & backend',
    'Reliez vos outils à une API Node.js ou Python et centralisez vos données dans PostgreSQL.',
    'Connect your tools through a Node.js or Python API and bring your data together in PostgreSQL.',
  ],
  [
    WrenchIcon,
    'Maintenance et performance',
    'Maintenance & performance',
    'Repérez les lenteurs, corrigez les bugs et surveillez les incidents après la mise en ligne.',
    'Find slow pages, fix bugs and monitor incidents after launch.',
  ],
] as const

export default function ServicesPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const fr = lang === 'fr'
  const [selected, setSelected] = useState(0)
  return (
    <PanelCard visible={active}>
      <StopLabel index={2} text="Services" />
      <h2 className="section-title">{fr ? 'Que voulez-vous créer ?' : 'What are you building?'}</h2>
      {services.map(([Icon, titleFr, title, descFr, desc], i) => (
        <div className="service" key={title}>
          <button
            aria-expanded={selected === i}
            aria-controls={'service-' + i}
            onClick={() => setSelected(selected === i ? -1 : i)}
          >
            <Icon size={19} />
            {fr ? titleFr : title}
            <span>{selected === i ? '−' : '+'}</span>
          </button>
          <p id={'service-' + i} hidden={selected !== i}>
            {fr ? descFr : desc}
          </p>
        </div>
      ))}
      <a className="next-link" href="#contact">
        {fr ? 'Parler de mon projet' : 'Discuss my project'} <ArrowRightIcon size={17} />
      </a>
    </PanelCard>
  )
}
