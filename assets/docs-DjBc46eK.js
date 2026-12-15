import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{n as t,t as n}from"./server.browser-CRtpYEZZ.js";var r=e(),i={title:`Get started`,description:`Give your AI agent a sandboxed shell and filesystem from Python or Node, with pip and npm packages. No Docker, VM or hosted service needed.`};function a(e){if(!n())return null;let{Callout:i,Tab:a,Tabs:o}=t(e.components);return(0,r.jsxs)(r.Fragment,{children:[`Trapezium is an open-source sandbox library for Python and Node. It gives an AI agent a sandboxed shell
and filesystem inside your own app, with Python, JavaScript, and pip and npm packages. The agent's code
runs in a locked-down process, with no Docker, VM or hosted service needed.

## Install [#install]

\`\`\`sh
pip install trapezium-sandbox    # Python 3.10 or later
npm install trapezium-sandbox    # Node 20 or later
\`\`\`

In Python the package is called \`trapezium-sandbox\` and the import is \`trapezium\`.

`,(0,r.jsx)(i,{title:`Platforms`,children:`
Trapezium runs on Linux with glibc (x64 and arm64), and on macOS 26 or later on Apple silicon. Windows,
Intel Macs and Alpine Linux aren't supported. On macOS, an app that already runs in a sandbox gets an \`isolation_unavailable\` error, because macOS allows only one sandbox per process.
`}),`

## Run some code [#run-some-code]

`,(0,r.jsxs)(o,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[`
`,(0,r.jsx)(a,{value:`Python`,children:`
\`\`\`python
from trapezium import Sandbox

with Sandbox() as sb:
    sb.fs.write("notes.txt", "buy milk\\nTODO: call Sam\\nTODO: book flights\\n")
    print(sb.shell("grep -c TODO notes.txt").stdout)  # 2
    print(sb.run_python("print(len(open('notes.txt').readlines()))").stdout)  # 3
\`\`\`
`}),`
`,(0,r.jsx)(a,{value:`TypeScript`,children:`
\`\`\`ts
import { Sandbox } from "trapezium-sandbox";

const sb = await Sandbox.create();
await sb.fs.write("notes.txt", "buy milk\\nTODO: call Sam\\nTODO: book flights\\n");
console.log((await sb.shell("grep -c TODO notes.txt")).stdout); // 2
console.log((await sb.runPython("print(len(open('notes.txt').readlines()))")).stdout); // 3
await sb.close();
\`\`\`
`}),`
`]}),"\n\nUse `run_js` and `run_ts` (`runJs` and `runTs`) for JavaScript and TypeScript. In the shell, `pip install`,\n`npm install`, `python` and `node` work too.\n\n## Give it to an agent [#give-it-to-an-agent]\n\nPass your agent one function as a tool. It works with any framework that supports tools:\n\n",(0,r.jsxs)(o,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[`
`,(0,r.jsx)(a,{value:`Python`,children:`
\`\`\`python
from trapezium import Sandbox

sb = Sandbox()

def bash(script: str) -> str:
    """Run a bash script in the sandbox."""
    result = sb.shell(script)
    return result.stdout + result.stderr
\`\`\`
`}),`
`,(0,r.jsx)(a,{value:`TypeScript`,children:`
\`\`\`ts
import { Sandbox } from "trapezium-sandbox";

const sb = await Sandbox.create();

async function bash(script: string) {
  const result = await sb.shell(script);
  return result.stdout + result.stderr;
}
\`\`\`
`}),`
`]}),`

Keep one sandbox for each conversation, so files and installed packages carry over between calls.

## Handle errors [#handle-errors]

An error in the sandboxed code isn't an exception in yours. The run returns a nonzero \`exit_code\`
(\`exitCode\` in TypeScript) with the message on \`stderr\`, so the agent can read it and try again.

Problems with the sandbox itself raise \`SandboxError\`, which has a stable \`code\`: for example
\`timeout\` when a run takes too long.

## Next [#next]

- [Files and shell](/docs/files-and-shell): move files in and out, and run bash scripts
- [Packages](/docs/packages): install from PyPI and npm
- [Network access](/docs/network): allow the hosts your agent needs
- [Security](/docs/security): what the sandbox protects, and how
- [Deploy](/docs/deploy): run it in Docker and Kubernetes
`]})}var o=e=>[{content:`Trapezium is an open-source sandbox library for Python and Node. It gives an AI agent a sandboxed shell
and filesystem inside your own app, with Python, JavaScript, and pip and npm packages. The agent's code
runs in a locked-down process, with no Docker, VM or hosted service needed.`},{content:`Install`,id:`install`},{content:"In Python the package is called `trapezium-sandbox` and the import is `trapezium`."},{content:"Trapezium runs on Linux with glibc (x64 and arm64), and on macOS 26 or later on Apple silicon. Windows,\nIntel Macs and Alpine Linux aren't supported. On macOS, an app that already runs in a sandbox gets an `isolation_unavailable` error, because macOS allows only one sandbox per process."},{content:`Run some code`,id:`run-some-code`},{content:"Use `run_js` and `run_ts` (`runJs` and `runTs`) for JavaScript and TypeScript. In the shell, `pip install`,\n`npm install`, `python` and `node` work too."},{content:`Give it to an agent`,id:`give-it-to-an-agent`},{content:`Pass your agent one function as a tool. It works with any framework that supports tools:`},{content:`Keep one sandbox for each conversation, so files and installed packages carry over between calls.`},{content:`Handle errors`,id:`handle-errors`},{content:"An error in the sandboxed code isn't an exception in yours. The run returns a nonzero `exit_code`\n(`exitCode` in TypeScript) with the message on `stderr`, so the agent can read it and try again."},{content:"Problems with the sandbox itself raise `SandboxError`, which has a stable `code`: for example\n`timeout` when a run takes too long."},{content:`Next`,id:`next`},{content:`Files and shell: move files in and out, and run bash scripts`},{content:`Packages: install from PyPI and npm`},{content:`Network access: allow the hosts your agent needs`},{content:`Security: what the sandbox protects, and how`},{content:`Deploy: run it in Docker and Kubernetes`}],s=e=>[{depth:2,url:`#install`,title:(0,r.jsx)(r.Fragment,{children:`Install`})},{depth:2,url:`#run-some-code`,title:(0,r.jsx)(r.Fragment,{children:`Run some code`})},{depth:2,url:`#give-it-to-an-agent`,title:(0,r.jsx)(r.Fragment,{children:`Give it to an agent`})},{depth:2,url:`#handle-errors`,title:(0,r.jsx)(r.Fragment,{children:`Handle errors`})},{depth:2,url:`#next`,title:(0,r.jsx)(r.Fragment,{children:`Next`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...e.components},{Callout:n,Tab:i,Tabs:a}=t;return n||u(`Callout`,!0),i||u(`Tab`,!0),a||u(`Tabs`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:`Trapezium is an open-source sandbox library for Python and Node. It gives an AI agent a sandboxed shell
and filesystem inside your own app, with Python, JavaScript, and pip and npm packages. The agent's code
runs in a locked-down process, with no Docker, VM or hosted service needed.`}),`
`,(0,r.jsx)(t.h2,{id:`install`,children:`Install`}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`pip `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`install`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` trapezium-sandbox`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`    # Python 3.10 or later`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`npm `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`install`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` trapezium-sandbox`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`    # Node 20 or later`})]})]})})}),`
`,(0,r.jsxs)(t.p,{children:[`In Python the package is called `,(0,r.jsx)(t.code,{children:`trapezium-sandbox`}),` and the import is `,(0,r.jsx)(t.code,{children:`trapezium`}),`.`]}),`
`,(0,r.jsx)(n,{title:`Platforms`,children:(0,r.jsxs)(t.p,{children:[`Trapezium runs on Linux with glibc (x64 and arm64), and on macOS 26 or later on Apple silicon. Windows,
Intel Macs and Alpine Linux aren't supported. On macOS, an app that already runs in a sandbox gets an `,(0,r.jsx)(t.code,{children:`isolation_unavailable`}),` error, because macOS allows only one sandbox per process.`]})}),`
`,(0,r.jsx)(t.h2,{id:`run-some-code`,children:`Run some code`}),`
`,(0,r.jsxs)(a,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[(0,r.jsx)(i,{value:`Python`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`from`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` trapezium `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`import`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox`})]}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`with`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox() `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`as`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb:`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`    sb.fs.write(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"notes.txt"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`, `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"buy milk\\nTODO: call Sam\\nTODO: book flights\\n"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`)`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`    print(sb.shell(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"grep -c TODO notes.txt"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`).stdout)  `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`# 2`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`    print(sb.run_python(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"print(len(open('notes.txt').readlines()))"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`).stdout)  `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`# 3`})]})]})})})}),(0,r.jsx)(i,{value:`TypeScript`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`import`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` { Sandbox } `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`from`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` "trapezium-sandbox"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`;`})]}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`const`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb = `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox.create();`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.fs.write(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"notes.txt"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`, `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"buy milk\\nTODO: call Sam\\nTODO: book flights\\n"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`);`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`console.log((`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.shell(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"grep -c TODO notes.txt"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`)).stdout); `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`// 2`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`console.log((`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.runPython(`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"print(len(open('notes.txt').readlines()))"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`)).stdout); `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`// 3`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.close();`})]})]})})})})]}),`
`,(0,r.jsxs)(t.p,{children:[`Use `,(0,r.jsx)(t.code,{children:`run_js`}),` and `,(0,r.jsx)(t.code,{children:`run_ts`}),` (`,(0,r.jsx)(t.code,{children:`runJs`}),` and `,(0,r.jsx)(t.code,{children:`runTs`}),`) for JavaScript and TypeScript. In the shell, `,(0,r.jsx)(t.code,{children:`pip install`}),`,
`,(0,r.jsx)(t.code,{children:`npm install`}),`, `,(0,r.jsx)(t.code,{children:`python`}),` and `,(0,r.jsx)(t.code,{children:`node`}),` work too.`]}),`
`,(0,r.jsx)(t.h2,{id:`give-it-to-an-agent`,children:`Give it to an agent`}),`
`,(0,r.jsx)(t.p,{children:`Pass your agent one function as a tool. It works with any framework that supports tools:`}),`
`,(0,r.jsxs)(a,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[(0,r.jsx)(i,{value:`Python`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`from`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` trapezium `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`import`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox`})]}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsx)(t.span,{className:`line`,children:(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`sb = Sandbox()`})}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`def`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` bash(script: str) -> str:`})]}),`
`,(0,r.jsx)(t.span,{className:`line`,children:(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`    """Run a bash script in the sandbox."""`})}),`
`,(0,r.jsx)(t.span,{className:`line`,children:(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`    result = sb.shell(script)`})}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`    return`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` result.stdout + result.stderr`})]})]})})})}),(0,r.jsx)(i,{value:`TypeScript`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`import`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` { Sandbox } `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`from`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` "trapezium-sandbox"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`;`})]}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`const`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb = `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox.create();`})]}),`
`,(0,r.jsx)(t.span,{className:`line`}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`async`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:` function`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` bash(script: string) {`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  const`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` result = `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.shell(script);`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  return`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` result.stdout + result.stderr;`})]}),`
`,(0,r.jsx)(t.span,{className:`line`,children:(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`}`})})]})})})})]}),`
`,(0,r.jsx)(t.p,{children:`Keep one sandbox for each conversation, so files and installed packages carry over between calls.`}),`
`,(0,r.jsx)(t.h2,{id:`handle-errors`,children:`Handle errors`}),`
`,(0,r.jsxs)(t.p,{children:[`An error in the sandboxed code isn't an exception in yours. The run returns a nonzero `,(0,r.jsx)(t.code,{children:`exit_code`}),`
(`,(0,r.jsx)(t.code,{children:`exitCode`}),` in TypeScript) with the message on `,(0,r.jsx)(t.code,{children:`stderr`}),`, so the agent can read it and try again.`]}),`
`,(0,r.jsxs)(t.p,{children:[`Problems with the sandbox itself raise `,(0,r.jsx)(t.code,{children:`SandboxError`}),`, which has a stable `,(0,r.jsx)(t.code,{children:`code`}),`: for example
`,(0,r.jsx)(t.code,{children:`timeout`}),` when a run takes too long.`]}),`
`,(0,r.jsx)(t.h2,{id:`next`,children:`Next`}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/files-and-shell`,children:`Files and shell`}),`: move files in and out, and run bash scripts`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/packages`,children:`Packages`}),`: install from PyPI and npm`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/network`,children:`Network access`}),`: allow the hosts your agent needs`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/security`,children:`Security`}),`: what the sandbox protects, and how`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/deploy`,children:`Deploy`}),`: run it in Docker and Kubernetes`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as _markdown,l as default,i as frontmatter,o as structuredData,s as toc};