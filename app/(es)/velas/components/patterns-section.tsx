import { PatternExplorer } from '@/app/(es)/velas/components/pattern-explorer'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const PatternsSection = () => (
  <LessonSection id='patrones' title='Los patrones más usados'>
    <Prose>
      <p>
        Los nombres vienen de Japón, donde los comerciantes de arroz ya llevaban
        gráficos parecidos en el siglo XVIII. Hoy cualquier plataforma los
        dibuja, y los nombres circulan en español, en inglés o traducidos a
        medias.
      </p>
      <p>
        Los patrones se agrupan según lo que anuncian: un posible giro, una
        pausa o la continuación del movimiento. Casi todos los de giro necesitan
        una tendencia previa. Un martillo solo significa algo después de una
        caída, porque lo que muestra es un intento de seguir bajando que
        fracasó.
      </p>
      <p>
        En el catálogo, las velas de color pleno forman el patrón y las
        atenuadas son el contexto. Fíjese en las dos cosas.
      </p>
    </Prose>
    <PatternExplorer />
  </LessonSection>
)
