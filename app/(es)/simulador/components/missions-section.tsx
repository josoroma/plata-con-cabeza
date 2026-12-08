import { MissionList } from '@/app/(es)/simulador/components/mission-list'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const MissionsSection = () => (
  <LessonSection id='misiones' title='Cinco misiones, una regla cada una'>
    <Prose>
      <p>
        Cada misión fija una regla y pide sostenerla durante una racha. Las
        cuatro primeras se miden con la bitácora: la racha cuenta las últimas
        operaciones seguidas que cumplen la regla, y una que no la cumpla la
        devuelve a cero. La quinta solo la puede juzgar usted.
      </p>
      <p>
        Márquelas cuando las cumpla. Las marcas se guardan en este navegador y
        «Empezar de nuevo» no las toca, aunque sí borra la bitácora.
      </p>
    </Prose>
    <MissionList />
    <Prose>
      <p>
        Una misión que se cae a mitad de camino también deja un dato: la tabla
        de la bitácora muestra en cuál operación se rompió la regla y cuánto
        dejó esa operación.
      </p>
    </Prose>
  </LessonSection>
)
