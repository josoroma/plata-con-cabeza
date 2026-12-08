'use client'

import { ToggleChips } from '@/app/(es)/ia-y-agentes/components/toggle-chips'
import { CodeSample } from '@/app/en/ia-y-agentes/components/code-sample'
import { RiskList } from '@/app/en/ia-y-agentes/components/risk-list'
import { SOURCES } from '@/app/en/ia-y-agentes/constants'
import { useHarnessDesigner } from '@/app/en/ia-y-agentes/hooks/use-harness-designer'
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
      kind='Lab'
      title='Build a research harness'
      caption={
        <>
          Example files, untested, written with the keys that Claude Code
          documents as of December 7, 2026. The servers use the reserved
          .example domain and the broker tools have made-up names: each real
          server names its own. Before copying anything, check the current
          documentation.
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
            label='Connected broker'
            options={designer.broker.options}
            value={designer.broker.value}
            onChange={designer.broker.onChange}
          />
          <ChoiceField
            label='How the agent runs'
            options={designer.run.options}
            value={designer.run.value}
            onChange={designer.run.onChange}
          />
          <Button variant='outline' size='sm' onClick={designer.onReset}>
            Reset
          </Button>
        </div>
      </div>
      <StatRow stats={designer.stats} className='border-t sm:grid-cols-3' />
      <div aria-live='polite' className='border-t px-5 py-4'>
        <RiskList items={designer.notes} />
      </div>
      <div className='flex flex-col gap-3 border-t px-5 py-4'>
        <ChoiceField
          label='File shown'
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
