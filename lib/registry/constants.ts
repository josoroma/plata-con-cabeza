import {
  QUIZ as ANALISIS_QUIZ,
  SOURCES as ANALISIS_SOURCES,
  TERMS as ANALISIS_TERMS,
} from '@/app/analisis-tecnico/constants'
import {
  QUIZ as BITCOIN_QUIZ,
  SOURCES as BITCOIN_SOURCES,
  TERMS as BITCOIN_TERMS,
} from '@/app/bitcoin-y-cripto/constants'
import {
  QUIZ as BONOS_QUIZ,
  SOURCES as BONOS_SOURCES,
  TERMS as BONOS_TERMS,
} from '@/app/bonos/constants'
import {
  QUIZ as COSTA_RICA_QUIZ,
  SOURCES as COSTA_RICA_SOURCES,
  TERMS as COSTA_RICA_TERMS,
} from '@/app/costa-rica/constants'
import {
  QUIZ as ESTRATEGIAS_QUIZ,
  SOURCES as ESTRATEGIAS_SOURCES,
  TERMS as ESTRATEGIAS_TERMS,
} from '@/app/estrategias/constants'
import {
  QUIZ as ETFS_QUIZ,
  SOURCES as ETFS_SOURCES,
  TERMS as ETFS_TERMS,
} from '@/app/etfs/constants'
import {
  QUIZ as FUNDAMENTOS_QUIZ,
  SOURCES as FUNDAMENTOS_SOURCES,
  TERMS as FUNDAMENTOS_TERMS,
} from '@/app/fundamentos/constants'
import {
  QUIZ as RIESGO_QUIZ,
  SOURCES as RIESGO_SOURCES,
  TERMS as RIESGO_TERMS,
} from '@/app/gestion-de-riesgo/constants'
import {
  QUIZ as MERCADOS_QUIZ,
  SOURCES as MERCADOS_SOURCES,
  TERMS as MERCADOS_TERMS,
} from '@/app/mercados-e-indices/constants'
import {
  QUIZ as PORTAFOLIO_QUIZ,
  SOURCES as PORTAFOLIO_SOURCES,
  TERMS as PORTAFOLIO_TERMS,
} from '@/app/portafolio/constants'
import {
  QUIZ as SIMULADOR_QUIZ,
  SOURCES as SIMULADOR_SOURCES,
  TERMS as SIMULADOR_TERMS,
} from '@/app/simulador/constants'
import {
  QUIZ as VELAS_QUIZ,
  SOURCES as VELAS_SOURCES,
  TERMS as VELAS_TERMS,
} from '@/app/velas/constants'
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { PageReferences } from '@/lib/registry/types'

/**
 * Every page's sources, glossary terms and quiz, in course order. /fuentes,
 * /glosario, the home page and the answer-key files (/respuestas/<slug>.json)
 * read this list, so a new lesson is added here when it is registered in
 * LESSONS. Import it from server code only: the quizzes hold their answers.
 */
export const PAGE_REFERENCES: PageReferences[] = [
  {
    slug: '',
    sources: { SP500_TR: RETURN_SOURCES.SP500_TR },
    terms: {},
  },
  {
    slug: 'fundamentos',
    sources: FUNDAMENTOS_SOURCES,
    terms: FUNDAMENTOS_TERMS,
    quiz: FUNDAMENTOS_QUIZ,
  },
  {
    slug: 'costa-rica',
    sources: COSTA_RICA_SOURCES,
    terms: COSTA_RICA_TERMS,
    quiz: COSTA_RICA_QUIZ,
  },
  {
    slug: 'mercados-e-indices',
    sources: MERCADOS_SOURCES,
    terms: MERCADOS_TERMS,
    quiz: MERCADOS_QUIZ,
  },
  { slug: 'etfs', sources: ETFS_SOURCES, terms: ETFS_TERMS, quiz: ETFS_QUIZ },
  {
    slug: 'bonos',
    sources: BONOS_SOURCES,
    terms: BONOS_TERMS,
    quiz: BONOS_QUIZ,
  },
  {
    slug: 'portafolio',
    sources: PORTAFOLIO_SOURCES,
    terms: PORTAFOLIO_TERMS,
    quiz: PORTAFOLIO_QUIZ,
  },
  {
    slug: 'velas',
    sources: VELAS_SOURCES,
    terms: VELAS_TERMS,
    quiz: VELAS_QUIZ,
  },
  {
    slug: 'analisis-tecnico',
    sources: ANALISIS_SOURCES,
    terms: ANALISIS_TERMS,
    quiz: ANALISIS_QUIZ,
  },
  {
    slug: 'estrategias',
    sources: ESTRATEGIAS_SOURCES,
    terms: ESTRATEGIAS_TERMS,
    quiz: ESTRATEGIAS_QUIZ,
  },
  {
    slug: 'gestion-de-riesgo',
    sources: RIESGO_SOURCES,
    terms: RIESGO_TERMS,
    quiz: RIESGO_QUIZ,
  },
  {
    slug: 'bitcoin-y-cripto',
    sources: BITCOIN_SOURCES,
    terms: BITCOIN_TERMS,
    quiz: BITCOIN_QUIZ,
  },
  {
    slug: 'simulador',
    sources: SIMULADOR_SOURCES,
    terms: SIMULADOR_TERMS,
    quiz: SIMULADOR_QUIZ,
  },
]
