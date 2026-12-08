import Link from 'next/link'

import { HarnessDesigner } from '@/app/en/ia-y-agentes/components/harness-designer'
import {
  SERVER_COLUMNS,
  SERVER_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/ia-y-agentes/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HarnessSection = () => (
  <LessonSection id='harness' title='The agent researches and you decide'>
    <Prose>
      <p>
        An <Term term={TERMS.AGENTE}>AI agent</Term> is a language model that,
        besides answering, uses tools: it reads files, runs commands and queries
        services until it finishes a task. The program around it, which decides
        what tools it has and what it can do without asking, is called a{' '}
        <Term term={TERMS.HARNESS}>harness</Term>. This lesson uses Claude Code
        as its example because its documentation describes every piece; other
        tools have similar pieces, and the example is not a recommendation.
      </p>
      <p>In Claude Code, each piece is a file in the project:</p>
      <ul>
        <li>
          A skill lives in <code>{'.claude/skills/<name>/SKILL.md'}</code>:
          instructions with a name and a description. Only the description takes
          up context, until the task matches it or you type <code>/name</code>.
          <Cite source={SOURCES.CC_SKILLS} />
        </li>
        <li>
          A subagent lives in <code>.claude/agents/</code>. It works in its own
          context, with the tools named in its <code>tools</code> field, and
          returns a summary to the main conversation. If the field is missing,
          it inherits every tool.
          <Cite source={SOURCES.CC_SUBAGENTS} />
        </li>
        <li>
          <Term term={TERMS.MCP}>MCP</Term> servers are declared in{' '}
          <code>.mcp.json</code> and connect the agent to outside services, such
          as market data or an account at a broker.
          <Cite source={SOURCES.MCP_INTRO} />
          <Cite source={SOURCES.CC_MCP} />
        </li>
        <li>
          Permission rules and hooks go in <code>.claude/settings.json</code>.
          <Cite source={SOURCES.CC_SETTINGS} />
        </li>
      </ul>
      <p>
        Permission rules come in three lists. Whatever is in <code>allow</code>{' '}
        runs without asking, whatever is in <code>ask</code> always asks for
        your approval and whatever is in <code>deny</code> is refused. Claude
        Code checks them in the order deny, ask, allow, and the first one that
        matches wins. The program enforces them, not the model, and a deny rule
        with a tool’s name removes that tool from the agent’s context.
        <Cite source={SOURCES.CC_PERMISSIONS} />
      </p>
      <p>
        Anything that is on no list depends on the permission mode. Since
        version 2.1.283, interactive sessions in the terminal and in VS Code
        start in auto mode: a classifier model reviews each action and blocks
        the ones it judges risky, and the documentation warns that this means
        fewer permission prompts but does not guarantee safety. In dontAsk mode,
        everything that would ask for permission is denied. The
        bypassPermissions mode is meant only for isolated containers or virtual
        machines and does not protect against prompt injection. An ask rule is
        never approved on its own in any mode.
        <Cite source={SOURCES.CC_PERMISSION_MODES} />
      </p>
      <p>
        A PreToolUse <Term term={TERMS.HOOK}>hook</Term> runs before every call
        to the tools it names and can answer allow, deny, ask or defer, though
        the deny and ask rules are still evaluated. If the script fails or times
        out, the call follows the normal permission flow, unless the hook has
        the <code>onFailure</code> option set to <code>block</code>, available
        since version 2.1.295.
        <Cite source={SOURCES.CC_HOOKS} /> That is why the firm brake on orders
        lives in the rules, and the hook serves as a second layer or to keep a
        log.
      </p>
      <p>
        Claude Code’s sandbox covers Bash, PowerShell and Monitor commands; MCP
        servers and hooks run outside it.
        <Cite source={SOURCES.CC_SANDBOXING} /> A headless run with{' '}
        <code>claude -p</code> loads the servers in <code>.mcp.json</code> and
        runs the project’s hooks without asking, unless you add the{' '}
        <code>--bare</code> option, which skips hooks, skills, subagents, MCP
        and CLAUDE.md. The documentation announces that <code>--bare</code> will
        become the default behaviour of <code>-p</code>.
        <Cite source={SOURCES.CC_HEADLESS} /> Cloud scheduled tasks start in
        auto mode, can write through connectors and act with your account.
        <Cite source={SOURCES.CC_ROUTINES} />
      </p>
      <p>
        If you write your own agent with the Agent SDK, in Python or TypeScript,
        you use the same engine. Human approval is built with the{' '}
        <code>canUseTool</code> function, which the SDK calls with every tool
        that was not already approved or denied earlier. The order is: hooks,
        deny rules, ask rules, mode, allow rules and, last,{' '}
        <code>canUseTool</code>. A tool approved earlier never reaches that
        function, and deny rules hold even in bypassPermissions.
        <Cite source={SOURCES.SDK_OVERVIEW} />
        <Cite source={SOURCES.SDK_PERMISSIONS} />
        <Cite source={SOURCES.SDK_USER_INPUT} />
      </p>
      <p>
        Some market MCP servers only read data, others can move money, and the
        Interactive Brokers one is limited to drafting orders that the client
        approves. The table sums up what each one’s documentation says as of
        December 7, 2026; naming them is not recommending them. Anthropic does
        not audit or manage the security of any MCP server.
        <Cite source={SOURCES.CC_SECURITY} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='What each market server can do'
      caption={
        <>
          According to each server’s documentation (its README, its page or its
          listing in the Claude directory), read on December 7, 2026. A server
          that only reads data is not harmless for that reason: its news and
          transcripts are third-party text.
          <Cite source={SOURCES.ALPACA_MCP} />
          <Cite source={SOURCES.MASSIVE_MCP} />
          <Cite source={SOURCES.ALPHA_VANTAGE_MCP} />
          <Cite source={SOURCES.FMP_CONNECTOR} />
          <Cite source={SOURCES.COINGECKO_MCP} />
          <Cite source={SOURCES.AGENTKIT} />
          <Cite source={SOURCES.IBKR_CONNECTOR} />
        </>
      }
    >
      <CompareTable
        caption='Market data and broker MCP servers: what they offer, whether they can place orders and what their documentation warns.'
        rowHeader='Server'
        columns={SERVER_COLUMNS}
        rows={SERVER_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        The lab builds a harness for research: a skill that writes notes, a
        subagent that runs backtests and, if you want, a data server and a
        broker. With a paper broker, the agent is{' '}
        <Term term={TERMS.OPERAR_EN_PAPEL}>paper trading</Term>, with play
        money; with a live one, every order moves real money. Try out which
        brakes stop orders in a session with you and in a scheduled run.
      </p>
    </Prose>
    <HarnessDesigner />
    <Prose>
      <p>
        The <Link href='/en/bots-de-trading'>Trading bots</Link> lesson covers
        the limits that prevent a disaster when a program trades on its own.
        With an agent, those limits still apply, and one more risk is added: the
        model can make mistakes or be tricked.
      </p>
    </Prose>
  </LessonSection>
)
