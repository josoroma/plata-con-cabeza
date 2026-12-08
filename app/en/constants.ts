import type { Principle, ReadingPath } from '@/app/(es)/types'
import type { ChartSeries } from '@/lib/charts/types'

export const GROWTH_SERIES: ChartSeries[] = [
  { key: 'value', label: 'Value in dollars', color: 'signal', kind: 'area' },
]

export const READING_PATHS: ReadingPath[] = [
  {
    id: 'desde-cero',
    title: 'You have never invested',
    text: 'Start with the foundations and keep going in order up to the portfolio lesson. The trading lessons can wait.',
    lessons: [
      'fundamentos',
      'costa-rica',
      'mercados-e-indices',
      'etfs',
      'bonos',
      'portafolio',
    ],
  },
  {
    id: 'local-o-extranjero',
    title: 'You want to compare local and foreign options',
    text: 'Lesson 2 puts costs, taxes, regulation, access, minimums and currency side by side. Lessons 4 and 5 go into the detail of ETFs and bonds.',
    lessons: ['costa-rica', 'etfs', 'bonos'],
  },
  {
    id: 'trading',
    title: 'You want to trade',
    text: 'Read risk management first. Then candlesticks, technical analysis and strategies, and practise in the simulator without real money.',
    lessons: [
      'gestion-de-riesgo',
      'velas',
      'analisis-tecnico',
      'estrategias',
      'simulador',
    ],
  },
  {
    id: 'bitcoin',
    title: 'You came for Bitcoin',
    text: 'Lesson 11 can be read on its own. If you need the basics, lesson 1 explains risk and lesson 10 how much to put into something that can fall by half.',
    lessons: ['bitcoin-y-cripto', 'fundamentos', 'gestion-de-riesgo'],
  },
  {
    id: 'estrategias-avanzadas',
    title: 'You already trade and want strategies with evidence',
    text: 'Lessons 13 and 14 go over the strategies that have been studied for decades and what is left of each after costs. Lesson 15 shows how to test a rule without fooling yourself.',
    lessons: ['tendencia-y-momentum', 'reversion-y-pares', 'backtesting'],
  },
  {
    id: 'automatizar',
    title: 'You want to automate with a bot or with AI',
    text: 'Before writing code, a written rule and a loss limit. After that, how to test it, what controls a bot needs and what an AI agent can do while you approve every order.',
    lessons: [
      'estrategias',
      'gestion-de-riesgo',
      'backtesting',
      'bots-de-trading',
      'ia-y-agentes',
    ],
  },
]

export const PRINCIPLES: Principle[] = [
  {
    id: 'fuentes',
    title: 'Every figure has a source and a date',
    text: 'Prices, fees, taxes and laws come with a reference you can open, with the day it was checked.',
  },
  {
    id: 'supuestos',
    title: 'The simulators show their assumptions',
    text: 'When a calculation depends on an assumed return, the assumption is in view and you can change it. No projection is a forecast.',
  },
  {
    id: 'privacidad',
    title: 'No accounts, no tracking',
    text: 'Your progress and quiz scores are saved in your browser. The course asks for no sign-up and uses no analytics.',
  },
  {
    id: 'educativo',
    title: 'Not advice',
    text: 'The course explains how each instrument works, what it costs and how people lose money with it. It does not tell you what to buy. For your own case, talk to a licensed professional.',
  },
  {
    id: 'traduccion',
    title: 'Translated from the Spanish edition',
    text: 'The course was written in Spanish for readers in Costa Rica, and this edition keeps its local examples: colones, SINPE, the aguinaldo and Costa Rican tax rules. Sources keep their original titles, many of them in Spanish.',
  },
]
