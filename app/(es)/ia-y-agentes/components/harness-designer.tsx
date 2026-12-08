'use client'

import { CodeSample } from '@/app/(es)/ia-y-agentes/components/code-sample'
import { RiskList } from '@/app/(es)/ia-y-agentes/components/risk-list'
import { ToggleChips } from '@/app/(es)/ia-y-agentes/components/toggle-chips'
import { SOURCES } from '@/app/(es)/ia-y-agentes/constants'
import { useHarnessDesigner } from '@/app/(es)/ia-y-agentes/hooks/use-harness-designer'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const HarnessDesigner = () => {
  const designer = useHarnessDesigner()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Arme un harness de investigación'
      caption={
        <>
          Archivos de ejemplo, sin probar, escritos con las claves que documenta
          Claude Code al 7 de diciembre de 2026. Los servidores usan el dominio
          reservado .example y las herramientas del bróker tienen nombres
          inventados: cada servidor real nombra las suyas. Antes de copiar algo,
          revise la documentación vigente.
          <Cite source={SOURCES.CC_SETTINGS} />
          <Cite source={SOURCES.CC_PERMISSIONS} />
          <Cite source={SOURCES.CC_HOOKS} />
          <Cite source={SOURCES.CC_MCP} />
          <Cite source={SOURCES.CC_HEADLESS} />
        </>
      }
    >
      <div className='flex flex-col gap-4 px-5 pb-4'>
        {designer.groups.map((group) => (
          <ToggleChips key={group.id} group={group} />
        ))}
        <div className='flex flex-wrap items-center gap-3'>
          <ChoiceField
            label='Bróker conectado'
            options={designer.broker.options}
            value={designer.broker.value}
            onChange={designer.broker.onChange}
          />
          <ChoiceField
            label='Cómo corre el agente'
            options={designer.run.options}
            value={designer.run.value}
            onChange={designer.run.onChange}
          />
          <Button variant='outline' size='sm' onClick={designer.onReset}>
            Volver al inicio
          </Button>
        </div>
      </div>
      <StatRow stats={designer.stats} className='border-t sm:grid-cols-3' />
      <div aria-live='polite' className='border-t px-5 py-4'>
        <RiskList items={designer.notes} />
      </div>
      <div className='flex flex-col gap-3 border-t px-5 py-4'>
        <ChoiceField
          label='Archivo que se muestra'
          options={designer.fileChoice.options}
          value={designer.fileChoice.value}
          onChange={designer.fileChoice.onChange}
        />
        <CodeSample path={designer.file.path} code={designer.file.code} />
      </div>
      <Reading>{designer.reading}</Reading>
    </FigureFrame>
  )
}
