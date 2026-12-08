/**
 * Project conventions that Prettier and the stock ESLint presets cannot check.
 * Each rule mirrors a line in `.claude/rules/`; change both together.
 */
import path from 'node:path'

const SOURCE_ROOTS = new Set(['app', 'components', 'hooks', 'lib'])

/** Files Next.js reads by name. All of them may (or must) default-export. */
const NEXT_FILES = new Set([
  'page',
  'layout',
  'loading',
  'error',
  'route',
  'not-found',
  'global-not-found',
  'global-error',
  'template',
  'default',
  'icon',
  'apple-icon',
  'opengraph-image',
  'twitter-image',
  'sitemap',
  'robots',
  'manifest',
])

/** The only other files a route folder may hold. */
const MODULE_FILES = new Set([
  'actions',
  'schema',
  'atoms',
  'types',
  'utils',
  'constants',
])

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const FOLDER =
  /^(?:\[{1,2}(?:\.{3})?[A-Za-z0-9]+\]{1,2}|\([a-z0-9.-]+\)|@[a-z0-9-]+|_[a-z0-9-]+|[a-z0-9]+(?:-[a-z0-9]+)*)$/
const HOOK_NAME = /^use[A-Z]/
const UPPER_SNAKE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/
const CAMEL = /^[a-z][A-Za-z0-9]*$/
const VERB_NOUN = /^[a-z]+[A-Z][A-Za-z0-9]*$/
const SCHEMA_NAME = /^[A-Z][A-Za-z0-9]*Schema$/
const ATOM_NAME = /^[a-z][A-Za-z0-9]*Atom(?:Family)?$/

const describeFile = (context) => {
  const relative = path
    .relative(context.cwd, context.filename)
    .split(path.sep)
    .join('/')
  const segments = relative.split('/')
  const file = segments.at(-1) ?? ''
  const folders = segments.slice(0, -1)
  const isUi = relative.startsWith('components/ui/')

  return {
    relative,
    folders,
    extension: path.extname(file),
    base: file.replace(/(?:\.test)?\.[cm]?[jt]sx?$/, ''),
    isTest: /\.test\.[cm]?[jt]sx?$/.test(file),
    isSource: SOURCE_ROOTS.has(folders[0]),
    isUi,
    inApp: folders[0] === 'app',
    inComponents: folders.includes('components') && !isUi,
    inHooks: folders.includes('hooks'),
  }
}

const toPascal = (kebab) =>
  kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const toCamel = (kebab) => {
  const pascal = toPascal(kebab)
  return pascal.charAt(0).toLowerCase() + pascal.slice(1)
}

const isDirective = (statement) =>
  statement.type === 'ExpressionStatement' &&
  typeof statement.directive === 'string'

const isFunction = (node) =>
  node?.type === 'ArrowFunctionExpression' ||
  node?.type === 'FunctionExpression'

/** `export const name = (...) => ...` → its declarator, otherwise null. */
const exportedArrow = (statement) => {
  if (statement.type !== 'ExportNamedDeclaration') return null
  const declaration = statement.declaration
  if (declaration?.type !== 'VariableDeclaration') return null
  if (declaration.kind !== 'const' || declaration.declarations.length !== 1)
    return null
  const [declarator] = declaration.declarations
  if (declarator.id.type !== 'Identifier') return null
  return declarator.init?.type === 'ArrowFunctionExpression' ? declarator : null
}

const isTypeExport = (statement) =>
  statement.type === 'ExportNamedDeclaration' &&
  (statement.exportKind === 'type' ||
    statement.declaration?.type === 'TSTypeAliasDeclaration' ||
    statement.declaration?.type === 'TSInterfaceDeclaration')

/** `useThing(...)` or `buildThing(...)`: a named function doing the work. */
const isNamedCall = (node) =>
  node?.type === 'CallExpression' && node.callee.type === 'Identifier'

const isMapCallback = (node) =>
  node.parent?.type === 'CallExpression' &&
  node.parent.arguments[0] === node &&
  node.parent.callee.type === 'MemberExpression' &&
  node.parent.callee.property.type === 'Identifier' &&
  node.parent.callee.property.name === 'map'

const fileNames = {
  meta: {
    type: 'problem',
    docs: { description: 'Kebab-case files in the folders that expect them.' },
    schema: [],
    messages: {
      kebabFile: 'File names are kebab-case; rename "{{name}}".',
      kebabFolder: 'Folder names are kebab-case; rename "{{name}}".',
      routeFile:
        'A route folder holds Next files (page, layout, loading, error, route…) and actions, schema, atoms, types, utils, constants. Move "{{name}}" into components/, hooks/ or lib/.',
      hookFile: 'Files in hooks/ are named use-<name>.ts.',
      componentFile:
        'components/ holds only .tsx component files. Put types, constants and helpers in the route module files or lib/.',
    },
  },
  create(context) {
    const file = describeFile(context)
    if (!file.isSource) return {}

    return {
      Program(node) {
        if (!KEBAB.test(file.base))
          context.report({
            node,
            messageId: 'kebabFile',
            data: { name: file.base },
          })

        for (const folder of file.folders)
          if (!FOLDER.test(folder))
            context.report({
              node,
              messageId: 'kebabFolder',
              data: { name: folder },
            })

        if (file.isUi) return

        if (file.inHooks && !file.base.startsWith('use-'))
          context.report({ node, messageId: 'hookFile' })

        if (file.inComponents && file.extension !== '.tsx')
          context.report({ node, messageId: 'componentFile' })

        const isRouteLevel = file.inApp && !file.inComponents && !file.inHooks
        if (
          isRouteLevel &&
          !NEXT_FILES.has(file.base) &&
          !MODULE_FILES.has(file.base)
        )
          context.report({
            node,
            messageId: 'routeFile',
            data: { name: file.base },
          })
      },
    }
  },
}

const defaultExports = {
  meta: {
    type: 'problem',
    docs: { description: 'Named exports, except in files Next.js loads.' },
    schema: [],
    messages: {
      named:
        'Use a named export. `export default` is only for page, layout, loading, error, route and the other files Next.js loads by name.',
      arrow:
        'Declare `const {{name}} = (...) => ...` and then `export default {{name}}`.',
    },
  },
  create(context) {
    const file = describeFile(context)
    if (!file.isSource || file.isUi) return {}
    const allowed = file.inApp && NEXT_FILES.has(file.base)

    return {
      ExportDefaultDeclaration(node) {
        if (!allowed) {
          context.report({ node, messageId: 'named' })
          return
        }
        if (node.declaration.type !== 'Identifier')
          context.report({
            node,
            messageId: 'arrow',
            data: { name: node.declaration.id?.name ?? 'Page' },
          })
      },
      ExportSpecifier(node) {
        if (!allowed && node.exported.name === 'default')
          context.report({ node, messageId: 'named' })
      },
    }
  },
}

const relativeImports = {
  meta: {
    type: 'problem',
    docs: { description: 'No relative import that climbs two levels.' },
    schema: [],
    messages: {
      alias:
        'Import through the "@/" alias instead of "{{source}}"; a relative import may climb one level at most.',
    },
  },
  create(context) {
    const check = (node) => {
      const source = node.source?.value
      if (typeof source === 'string' && /^\.\.\/\.\.(?:\/|$)/.test(source))
        context.report({
          node: node.source,
          messageId: 'alias',
          data: { source },
        })
    }

    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    }
  },
}

const componentShape = {
  meta: {
    type: 'problem',
    docs: { description: 'Component files hold one thin component.' },
    schema: [],
    messages: {
      missing:
        'Export the component as `export const {{name}} = (...) => ...`.',
      name: 'The component in this file must be named {{name}} to match the file name.',
      extra:
        'A component file holds imports and one component. Move types to types.ts, constants to constants.ts and helpers to utils.ts or a hook.',
      async:
        'Components here are not async. Load data in the page and pass it down as props.',
      params: 'Take a single props object and destructure it in the signature.',
      destructure:
        'Destructure props in the signature: `({ title, value }: {{name}}Props) =>`.',
      inlineType:
        'Declare the props type in types.ts and reference it here by name.',
      logic:
        'A component body may only bind the result of a hook or helper (`const view = useThing(props)`) and return JSX. Move this logic into a hook or utils.ts.',
      hookSource:
        'Import hooks from a hooks/ folder. Wrap "{{name}}" in a hook that returns what the component renders.',
      inlineFunction:
        'No functions inside a component, except the callback of a list .map(). Return the handler from a hook, or pass a named function from utils.ts.',
    },
  },
  create(context) {
    const file = describeFile(context)
    if (!file.inComponents || file.extension !== '.tsx') return {}

    const expected = toPascal(file.base)
    let component = null

    const checkSignature = (arrow) => {
      if (arrow.async) context.report({ node: arrow, messageId: 'async' })
      if (arrow.params.length > 1)
        context.report({ node: arrow, messageId: 'params' })

      const [props] = arrow.params
      if (!props) return
      if (props.type !== 'ObjectPattern') {
        context.report({
          node: props,
          messageId: 'destructure',
          data: { name: expected },
        })
        return
      }
      if (props.typeAnnotation?.typeAnnotation.type === 'TSTypeLiteral')
        context.report({ node: props, messageId: 'inlineType' })
    }

    const checkBody = (arrow) => {
      if (arrow.body.type !== 'BlockStatement') return
      for (const statement of arrow.body.body) {
        if (statement.type === 'ReturnStatement') continue
        const bindsResult =
          statement.type === 'VariableDeclaration' &&
          statement.declarations.every((item) => isNamedCall(item.init))
        if (!bindsResult)
          context.report({ node: statement, messageId: 'logic' })
      }
    }

    const checkFunction = (node) => {
      if (node === component || isMapCallback(node)) return
      context.report({ node, messageId: 'inlineFunction' })
    }

    return {
      Program(node) {
        for (const statement of node.body) {
          if (statement.type === 'ImportDeclaration' || isDirective(statement))
            continue
          const declarator = exportedArrow(statement)
          if (declarator && !component) {
            component = declarator.init
            if (declarator.id.name !== expected)
              context.report({
                node: declarator.id,
                messageId: 'name',
                data: { name: expected },
              })
            checkSignature(component)
            checkBody(component)
            continue
          }
          context.report({ node: statement, messageId: 'extra' })
        }
        if (!component)
          context.report({
            node,
            messageId: 'missing',
            data: { name: expected },
          })
      },
      ImportDeclaration(node) {
        if (node.importKind === 'type') return
        if (/\/hooks\//.test(node.source.value)) return
        for (const specifier of node.specifiers)
          if (HOOK_NAME.test(specifier.local.name))
            context.report({
              node: specifier,
              messageId: 'hookSource',
              data: { name: specifier.local.name },
            })
      },
      ArrowFunctionExpression: checkFunction,
      FunctionExpression: checkFunction,
      FunctionDeclaration: checkFunction,
    }
  },
}

const hookShape = {
  meta: {
    type: 'problem',
    docs: { description: 'Hook files hold one hook.' },
    schema: [],
    messages: {
      missing: 'Export the hook as `export const {{name}} = (...) => ...`.',
      extra:
        'A hook file holds imports and one hook. Move types to types.ts, constants to constants.ts and pure helpers to utils.ts.',
    },
  },
  create(context) {
    const file = describeFile(context)
    if (!file.inHooks || file.isTest) return {}
    const expected = toCamel(file.base)

    return {
      Program(node) {
        let found = false
        for (const statement of node.body) {
          if (statement.type === 'ImportDeclaration' || isDirective(statement))
            continue
          const declarator = exportedArrow(statement)
          if (declarator?.id.name === expected && !found) {
            found = true
            continue
          }
          context.report({ node: statement, messageId: 'extra' })
        }
        if (!found)
          context.report({
            node,
            messageId: 'missing',
            data: { name: expected },
          })
      },
    }
  },
}

const exportedNames = (statement) => {
  const declaration = statement.declaration
  if (!declaration) return []
  if (declaration.type === 'VariableDeclaration')
    return declaration.declarations
      .filter((item) => item.id.type === 'Identifier')
      .map((item) => ({ node: item, name: item.id.name, init: item.init }))
  return declaration.id
    ? [{ node: declaration, name: declaration.id.name, init: null }]
    : []
}

/** True for `z.infer<typeof <name>Schema>`. */
const infersSchema = (alias, name) => {
  const type = alias.typeAnnotation
  if (type.type !== 'TSTypeReference') return false
  const { typeName } = type
  const isInfer =
    typeName.type === 'TSQualifiedName' &&
    typeName.left.type === 'Identifier' &&
    typeName.left.name === 'z' &&
    ['infer', 'output', 'input'].includes(typeName.right.name)
  const [argument] = (type.typeArguments ?? type.typeParameters)?.params ?? []
  return (
    isInfer &&
    argument?.type === 'TSTypeQuery' &&
    argument.exprName.type === 'Identifier' &&
    argument.exprName.name === `${name}Schema`
  )
}

const moduleCheckers = {
  schema(context, program) {
    for (const statement of program.body) {
      if (statement.type !== 'ExportNamedDeclaration') continue
      const declaration = statement.declaration
      if (declaration?.type === 'TSTypeAliasDeclaration') {
        if (!infersSchema(declaration, declaration.id.name))
          context.report({
            node: declaration,
            messageId: 'schemaType',
            data: { name: declaration.id.name },
          })
        continue
      }
      if (declaration?.type !== 'VariableDeclaration') {
        context.report({ node: statement, messageId: 'schemaOnly' })
        continue
      }
      for (const item of exportedNames(statement))
        if (!SCHEMA_NAME.test(item.name))
          context.report({
            node: item.node,
            messageId: 'schemaName',
            data: { name: item.name },
          })
    }
  },

  actions(context, program) {
    const [first] = program.body
    if (!first || !isDirective(first) || first.directive !== 'use server')
      context.report({ node: first ?? program, messageId: 'useServer' })

    for (const statement of program.body) {
      if (statement.type !== 'ExportNamedDeclaration') continue
      const declaration = statement.declaration
      const isAction =
        declaration?.type === 'FunctionDeclaration' &&
        declaration.async &&
        VERB_NOUN.test(declaration.id.name)
      if (!isAction) context.report({ node: statement, messageId: 'action' })
    }
  },

  atoms(context, program) {
    for (const statement of program.body) {
      if (statement.type !== 'ExportNamedDeclaration') continue
      if (statement.declaration?.type !== 'VariableDeclaration') {
        context.report({ node: statement, messageId: 'atomName' })
        continue
      }
      for (const item of exportedNames(statement))
        if (!ATOM_NAME.test(item.name))
          context.report({ node: item.node, messageId: 'atomName' })
    }
  },

  types(context, program) {
    for (const statement of program.body) {
      if (statement.type === 'ImportDeclaration' || isTypeExport(statement))
        continue
      context.report({ node: statement, messageId: 'typesOnly' })
    }
  },

  constants(context, program) {
    for (const statement of program.body) {
      if (statement.type === 'ImportDeclaration') continue
      const declaration = statement.declaration
      const isConst =
        statement.type === 'ExportNamedDeclaration' &&
        declaration?.type === 'VariableDeclaration' &&
        declaration.kind === 'const'
      if (!isConst) {
        context.report({ node: statement, messageId: 'constantsOnly' })
        continue
      }
      for (const item of exportedNames(statement)) {
        if (!UPPER_SNAKE.test(item.name))
          context.report({
            node: item.node,
            messageId: 'constantName',
            data: { name: item.name },
          })
        if (isFunction(item.init))
          context.report({ node: item.node, messageId: 'constantsOnly' })
      }
    }
  },

  utils(context, program) {
    for (const statement of program.body) {
      if (statement.type !== 'ExportNamedDeclaration') continue
      const declarator = exportedArrow(statement)
      if (!declarator || !CAMEL.test(declarator.id.name))
        context.report({ node: statement, messageId: 'utilsOnly' })
    }
  },
}

const moduleShape = {
  meta: {
    type: 'problem',
    docs: {
      description: 'What each route module file may export, and how.',
    },
    schema: [],
    messages: {
      schemaName:
        'Name schemas <Name>Schema, for example `export const OrderSchema = z.object({...})`; "{{name}}" does not fit.',
      schemaType:
        'Pair each schema with `export type {{name}} = z.infer<typeof {{name}}Schema>`. Other types go in types.ts.',
      schemaOnly: 'schema.ts exports Zod schemas and their inferred types.',
      useServer: "actions.ts starts with the 'use server' directive.",
      action:
        'actions.ts exports only `export async function <verbNoun>(...)`, for example createPosition.',
      atomName: 'atoms.ts exports atoms named <name>Atom.',
      typesOnly:
        'types.ts holds only `export type` and `export interface` declarations.',
      constantsOnly:
        'constants.ts holds only `export const` values. Functions go in utils.ts.',
      constantName: 'Name constants in UPPER_SNAKE_CASE; rename "{{name}}".',
      utilsOnly:
        'utils.ts exports pure helpers as `export const name = (...) => ...`.',
    },
  },
  create(context) {
    const file = describeFile(context)
    if (!file.isSource || file.isUi || file.isTest) return {}
    if (file.inComponents || file.inHooks) return {}
    if (file.extension !== '.ts' || file.relative === 'lib/utils.ts') return {}
    const check = moduleCheckers[file.base]
    if (!check) return {}

    return {
      Program(node) {
        check(context, node)
      },
    }
  },
}

export const conventions = {
  meta: { name: 'conventions', version: '1.0.0' },
  rules: {
    'file-names': fileNames,
    'default-exports': defaultExports,
    'relative-imports': relativeImports,
    'component-shape': componentShape,
    'hook-shape': hookShape,
    'module-shape': moduleShape,
  },
}
