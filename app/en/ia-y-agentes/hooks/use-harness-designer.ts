import { useState } from 'react'

import { HARNESS_INITIAL } from '@/app/(es)/ia-y-agentes/constants'
import type {
  HarnessFileId,
  HarnessToggleId,
} from '@/app/(es)/ia-y-agentes/types'
import {
  fileOptions,
  harnessFiles,
  pickedValue,
  pickFile,
} from '@/app/(es)/ia-y-agentes/utils'
import { BROKER_OPTIONS, RUN_OPTIONS } from '@/app/en/ia-y-agentes/constants'
import {
  harnessNotes,
  harnessReading,
  harnessStats,
  toggleGroups,
} from '@/app/en/ia-y-agentes/utils'

/** Pieces and brakes in; the files they would write and what they leave open. */
export const useHarnessDesigner = () => {
  const [config, setConfig] = useState(HARNESS_INITIAL)
  const [fileId, setFileId] = useState<HarnessFileId>('settings')
  const files = harnessFiles(config)
  const notes = harnessNotes(config)
  const file = pickFile(files, fileId)
  const options = fileOptions(files)

  const onToggle = (id: HarnessToggleId) =>
    setConfig((current) => ({ ...current, [id]: !current[id] }))

  const onBroker = (next: string[]) => {
    const broker = pickedValue(BROKER_OPTIONS, next)
    if (broker) setConfig((current) => ({ ...current, broker }))
  }

  const onRun = (next: string[]) => {
    const run = pickedValue(RUN_OPTIONS, next)
    if (run) setConfig((current) => ({ ...current, run }))
  }

  const onFile = (next: string[]) => {
    const id = pickedValue(options, next)
    if (id) setFileId(id)
  }

  const onReset = () => {
    setConfig(HARNESS_INITIAL)
    setFileId('settings')
  }

  return {
    groups: toggleGroups(config, onToggle),
    broker: {
      options: BROKER_OPTIONS,
      value: config.broker,
      onChange: onBroker,
    },
    run: { options: RUN_OPTIONS, value: config.run, onChange: onRun },
    fileChoice: { options, value: file.id, onChange: onFile },
    file,
    notes,
    stats: harnessStats(config, files, notes),
    reading: harnessReading(config),
    onReset,
  }
}
