import { useState } from 'react'
import type { Lang } from '@/store/useLangStore'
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

// One continuous-line drawing for each service.
const diagrams = [
  'M9 16H107V80H9ZM9 30H107M17 23H20M25 23H28M33 23H36M21 42H49V68H21ZM61 44H92M61 52H82M61 61H88V69H61Z',
  'M13 32L58 10L103 32L58 54ZM13 32V45L58 67L103 45V32M13 52V65L58 87L103 65V52M58 54V67M58 74V87M43 31L58 24L73 31L58 38Z',
  'M4 38H24V58H4ZM24 48H40L58 30L76 48L58 66L40 48M76 48H90V20H111V40H90M90 48V76H111V56H90M58 39L55 45L49 48L55 51L58 57L61 51L67 48L61 45Z',
  'M9 22H107V44H9ZM9 52H107V74H9ZM17 33H21M17 63H21M71 33H98M71 63H98M58 74V85M38 85H78M58 11V22',
  'M8 13H108V81H8ZM8 29H108M17 21H22M16 57H32L41 40L53 72L65 48L72 57H99',
]

export default function ServicesPanel({ lang }: { lang: Lang }) {
  const fr = lang === 'fr'
  const [selected, setSelected] = useState(0)
  return (
    <>
      <h2 className="chapter-title">Services</h2>
      <div className="service-list">
        {services.map(([Icon, titleFr, title, descFr, desc], i) => {
          const opened = selected === i
          return (
            <div className="service" key={title}>
              <h3>
                <button
                  aria-expanded={opened}
                  aria-controls={'service-' + i}
                  onClick={() => setSelected(opened ? -1 : i)}
                >
                  <Icon size={21} />
                  {fr ? titleFr : title}
                  <span aria-hidden>+</span>
                </button>
              </h3>
              <div className="service-description" id={'service-' + i} aria-hidden={!opened}>
                <div>
                  <div className="service-content">
                    <svg
                      viewBox="0 0 116 96"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path pathLength="1" d={diagrams[i]} />
                    </svg>
                    <p>{fr ? descFr : desc}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <a className="next-link" href="#contact">
        {fr ? 'Parler de mon projet' : 'Discuss my project'} <ArrowRightIcon size={18} />
      </a>
    </>
  )
}
