import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{t}from"./server.browser-CRtpYEZZ.js";var n=e(),r={title:`Security`,description:`How Trapezium isolates AI-generated code, what it protects by default, and when to use a virtual machine instead.`};function i(e){return t()?`Trapezium assumes the code in the sandbox is hostile. By default that code can't read your files or
environment variables, has no network access, and can't start programs on your machine.

## How the isolation works [#how-the-isolation-works]

1. **A separate process.** The code never runs inside your app. Its process starts with none of your
   environment variables.
2. **Checked requests.** To read a file or call an API, the code has to ask. Trapezium allows only what
   your settings permit.
3. **An operating system lock.** The kernel stops the process from opening files or sockets and
   starting programs, even if an attacker takes it over. This uses seccomp on Linux, with Landlock where
   available, and Seatbelt on macOS.

JavaScript runs in V8, the engine in Chrome. Python runs in Pyodide, a WebAssembly build of CPython,
inside the same engine.

## Limits [#limits]

Every run has limits on time, memory and output, and each sandbox has a storage limit. See
[Configuration](/docs/configuration) for the defaults.

## What it doesn't protect against [#what-it-doesnt-protect-against]

- **Anything you pass in.** Files, \`env\` values and network handler answers are visible to the code.
  Never put secrets there.
- **Kernel bugs.** Trapezium isn't a virtual machine. An attacker who breaks both the JavaScript engine
  and the operating system's kernel reaches your machine.

Trapezium hasn't had an external security audit yet.

## When to use a virtual machine [#when-to-use-a-virtual-machine]

| Your situation | Use |
|---|---|
| Your own app runs its own agent's code | Trapezium |
| Several customers share a machine | One app process per customer, each in its own container |
| Hostile code from many customers | Trapezium inside gVisor or a microVM for each customer |

## Report a vulnerability [#report-a-vulnerability]

Please report problems privately through
[GitHub Security Advisories](https://github.com/trapezium-sandbox/trapezium/security/advisories/new).
`:null}var a=e=>[{content:`Trapezium assumes the code in the sandbox is hostile. By default that code can't read your files or
environment variables, has no network access, and can't start programs on your machine.`},{content:`How the isolation works`,id:`how-the-isolation-works`},{content:`**A separate process.** The code never runs inside your app. Its process starts with none of your
environment variables.`},{content:`**Checked requests.** To read a file or call an API, the code has to ask. Trapezium allows only what
your settings permit.`},{content:`**An operating system lock.** The kernel stops the process from opening files or sockets and
starting programs, even if an attacker takes it over. This uses seccomp on Linux, with Landlock where
available, and Seatbelt on macOS.`},{content:`JavaScript runs in V8, the engine in Chrome. Python runs in Pyodide, a WebAssembly build of CPython,
inside the same engine.`},{content:`Limits`,id:`limits`},{content:`Every run has limits on time, memory and output, and each sandbox has a storage limit. See
Configuration for the defaults.`},{content:`What it doesn't protect against`,id:`what-it-doesnt-protect-against`},{content:"**Anything you pass in.** Files, `env` values and network handler answers are visible to the code.\nNever put secrets there."},{content:`**Kernel bugs.** Trapezium isn't a virtual machine. An attacker who breaks both the JavaScript engine
and the operating system's kernel reaches your machine.`},{content:`Trapezium hasn't had an external security audit yet.`},{content:`When to use a virtual machine`,id:`when-to-use-a-virtual-machine`},{content:`| Your situation                         | Use       |
| -------------------------------------- | --------- |
| Your own app runs its own agent's code | Trapezium |`,table:`table-0`},{content:`| Your situation                    | Use                                                     |
| --------------------------------- | ------------------------------------------------------- |
| Several customers share a machine | One app process per customer, each in its own container |`,table:`table-0`},{content:`| Your situation                   | Use                                                    |
| -------------------------------- | ------------------------------------------------------ |
| Hostile code from many customers | Trapezium inside gVisor or a microVM for each customer |`,table:`table-0`},{content:`Report a vulnerability`,id:`report-a-vulnerability`},{content:`Please report problems privately through
GitHub Security Advisories.`}],o=e=>[{depth:2,url:`#how-the-isolation-works`,title:(0,n.jsx)(n.Fragment,{children:`How the isolation works`})},{depth:2,url:`#limits`,title:(0,n.jsx)(n.Fragment,{children:`Limits`})},{depth:2,url:`#what-it-doesnt-protect-against`,title:(0,n.jsx)(n.Fragment,{children:`What it doesn't protect against`})},{depth:2,url:`#when-to-use-a-virtual-machine`,title:(0,n.jsx)(n.Fragment,{children:`When to use a virtual machine`})},{depth:2,url:`#report-a-vulnerability`,title:(0,n.jsx)(n.Fragment,{children:`Report a vulnerability`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Trapezium assumes the code in the sandbox is hostile. By default that code can't read your files or
environment variables, has no network access, and can't start programs on your machine.`}),`
`,(0,n.jsx)(t.h2,{id:`how-the-isolation-works`,children:`How the isolation works`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A separate process.`}),` The code never runs inside your app. Its process starts with none of your
environment variables.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Checked requests.`}),` To read a file or call an API, the code has to ask. Trapezium allows only what
your settings permit.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`An operating system lock.`}),` The kernel stops the process from opening files or sockets and
starting programs, even if an attacker takes it over. This uses seccomp on Linux, with Landlock where
available, and Seatbelt on macOS.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`JavaScript runs in V8, the engine in Chrome. Python runs in Pyodide, a WebAssembly build of CPython,
inside the same engine.`}),`
`,(0,n.jsx)(t.h2,{id:`limits`,children:`Limits`}),`
`,(0,n.jsxs)(t.p,{children:[`Every run has limits on time, memory and output, and each sandbox has a storage limit. See
`,(0,n.jsx)(t.a,{href:`/docs/configuration`,children:`Configuration`}),` for the defaults.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-it-doesnt-protect-against`,children:`What it doesn't protect against`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Anything you pass in.`}),` Files, `,(0,n.jsx)(t.code,{children:`env`}),` values and network handler answers are visible to the code.
Never put secrets there.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Kernel bugs.`}),` Trapezium isn't a virtual machine. An attacker who breaks both the JavaScript engine
and the operating system's kernel reaches your machine.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`Trapezium hasn't had an external security audit yet.`}),`
`,(0,n.jsx)(t.h2,{id:`when-to-use-a-virtual-machine`,children:`When to use a virtual machine`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Your situation`}),(0,n.jsx)(t.th,{children:`Use`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Your own app runs its own agent's code`}),(0,n.jsx)(t.td,{children:`Trapezium`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Several customers share a machine`}),(0,n.jsx)(t.td,{children:`One app process per customer, each in its own container`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Hostile code from many customers`}),(0,n.jsx)(t.td,{children:`Trapezium inside gVisor or a microVM for each customer`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`report-a-vulnerability`,children:`Report a vulnerability`}),`
`,(0,n.jsxs)(t.p,{children:[`Please report problems privately through
`,(0,n.jsx)(t.a,{href:`https://github.com/trapezium-sandbox/trapezium/security/advisories/new`,children:`GitHub Security Advisories`}),`.`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};