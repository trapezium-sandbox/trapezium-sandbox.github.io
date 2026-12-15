import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{n as t,t as n}from"./server.browser-CRtpYEZZ.js";var r=e(),i={title:`Deploy`,description:`Run Trapezium in Docker and Kubernetes. The sandbox locks itself down without privileged mode, extra capabilities or a custom seccomp profile.`};function a(e){if(!n())return null;let{Tab:i,Tabs:a}=t(e.components);return(0,r.jsxs)(r.Fragment,{children:[`Trapezium is a library, so you deploy your app the way you already do. The sandbox locks itself down
without root, privileged mode, extra capabilities or changes to the container's seccomp profile. It also
works with the strictest standard settings: a non-root user, a read-only root filesystem and every
capability dropped.

- [Docker](/docs/deploy/docker): a Dockerfile for Python or Node, and locked-down \`docker run\` settings
- [Kubernetes](/docs/deploy/kubernetes): a Deployment that meets the \`restricted\` Pod Security Standard

## Requirements [#requirements]

Use a Linux image with glibc, such as Debian, Ubuntu or Red Hat, on x64 or arm64, with Python 3.10 or
later or Node 20 or later. Alpine and other musl images aren't supported.

## Memory [#memory]

Each sandbox has a worker process that can use up to \`limits.memory_mb\` (1 GiB by default). Its files
are held in your app's memory, up to \`fs.max_bytes\` (also 1 GiB by default). Set the container's memory
limit above what your sandboxes can use together, plus your app. Otherwise, lower those limits. See
[Configuration](/docs/configuration).

## Network [#network]

Package installs come from your app's process, not from the sandbox. If your cluster limits outgoing
traffic, allow these hosts on port 443:

| Host | For |
|---|---|
| \`registry.npmjs.org\` | npm packages |
| \`pypi.org\`, \`files.pythonhosted.org\` | Python packages from PyPI |
| \`cdn.jsdelivr.net\` | Compiled Python packages that Pyodide builds, such as numpy |

Python itself and the shell are in the package, so they need no network. Set \`packages.install\` to
\`false\` if your agent shouldn't install anything, or point \`packages.registries\` at your own mirror.

The hosts that sandboxed code may reach are a separate setting. See [Network access](/docs/network).

## Check the lockdown [#check-the-lockdown]

By default, \`Sandbox()\` fails with \`isolation_unavailable\` rather than run without the lockdown. To see
what's in effect, look at \`info()\`:

`,(0,r.jsxs)(a,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[`
`,(0,r.jsx)(i,{value:`Python`,children:'\n```python\nwith Sandbox() as sb:\n    print(sb.info()["lockdown"])\n```\n'}),`
`,(0,r.jsx)(i,{value:`TypeScript`,children:"\n```ts\nconsole.log((await sb.info()).lockdown);\n```\n"}),`
`]}),`

On Linux, \`syscall_filter\` and \`no_new_privs\` should be \`true\`. Landlock is an extra layer that's used when
the kernel has it, so \`landlock: "unsupported"\` is fine.

## What's tested [#whats-tested]

- **Docker:** CI runs the escape tests and the agent tasks under Docker's default settings, as a non-root
  user, on x64 and arm64. The packages are tested in clean containers without a network, from Red Hat 8
  (glibc 2.28) to current Debian.
- **Kubernetes:** CI runs the lockdown and escape tests in a pod that meets the \`restricted\` standard, on
  x64.
- **Not tested yet:** serverless platforms such as AWS Lambda, gVisor, and Kubernetes on arm64.

If a sandbox stops with \`worker_failed\` and a signal such as \`SIGSYS\`, please
[open an issue](https://github.com/trapezium-sandbox/trapezium/issues) with the error and your platform.
`]})}var o=e=>[{content:`Trapezium is a library, so you deploy your app the way you already do. The sandbox locks itself down
without root, privileged mode, extra capabilities or changes to the container's seccomp profile. It also
works with the strictest standard settings: a non-root user, a read-only root filesystem and every
capability dropped.`},{content:"Docker: a Dockerfile for Python or Node, and locked-down `docker run` settings"},{content:"Kubernetes: a Deployment that meets the `restricted` Pod Security Standard"},{content:`Requirements`,id:`requirements`},{content:`Use a Linux image with glibc, such as Debian, Ubuntu or Red Hat, on x64 or arm64, with Python 3.10 or
later or Node 20 or later. Alpine and other musl images aren't supported.`},{content:`Memory`,id:`memory`},{content:"Each sandbox has a worker process that can use up to `limits.memory_mb` (1 GiB by default). Its files\nare held in your app's memory, up to `fs.max_bytes` (also 1 GiB by default). Set the container's memory\nlimit above what your sandboxes can use together, plus your app. Otherwise, lower those limits. See\nConfiguration."},{content:`Network`,id:`network`},{content:`Package installs come from your app's process, not from the sandbox. If your cluster limits outgoing
traffic, allow these hosts on port 443:`},{content:`| Host                 | For          |
| -------------------- | ------------ |
| \`registry.npmjs.org\` | npm packages |`,table:`table-0`},{content:"| Host                                 | For                       |\n| ------------------------------------ | ------------------------- |\n| `pypi.org`, `files.pythonhosted.org` | Python packages from PyPI |",table:`table-0`},{content:`| Host               | For                                                         |
| ------------------ | ----------------------------------------------------------- |
| \`cdn.jsdelivr.net\` | Compiled Python packages that Pyodide builds, such as numpy |`,table:`table-0`},{content:"Python itself and the shell are in the package, so they need no network. Set `packages.install` to\n`false` if your agent shouldn't install anything, or point `packages.registries` at your own mirror."},{content:`The hosts that sandboxed code may reach are a separate setting. See Network access.`},{content:`Check the lockdown`,id:`check-the-lockdown`},{content:"By default, `Sandbox()` fails with `isolation_unavailable` rather than run without the lockdown. To see\nwhat's in effect, look at `info()`:"},{content:'On Linux, `syscall_filter` and `no_new_privs` should be `true`. Landlock is an extra layer that\'s used when\nthe kernel has it, so `landlock: "unsupported"` is fine.'},{content:`What's tested`,id:`whats-tested`},{content:`**Docker:** CI runs the escape tests and the agent tasks under Docker's default settings, as a non-root
user, on x64 and arm64. The packages are tested in clean containers without a network, from Red Hat 8
(glibc 2.28) to current Debian.`},{content:"**Kubernetes:** CI runs the lockdown and escape tests in a pod that meets the `restricted` standard, on\nx64."},{content:`**Not tested yet:** serverless platforms such as AWS Lambda, gVisor, and Kubernetes on arm64.`},{content:"If a sandbox stops with `worker_failed` and a signal such as `SIGSYS`, please\nopen an issue with the error and your platform."}],s=e=>[{depth:2,url:`#requirements`,title:(0,r.jsx)(r.Fragment,{children:`Requirements`})},{depth:2,url:`#memory`,title:(0,r.jsx)(r.Fragment,{children:`Memory`})},{depth:2,url:`#network`,title:(0,r.jsx)(r.Fragment,{children:`Network`})},{depth:2,url:`#check-the-lockdown`,title:(0,r.jsx)(r.Fragment,{children:`Check the lockdown`})},{depth:2,url:`#whats-tested`,title:(0,r.jsx)(r.Fragment,{children:`What's tested`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Tab:n,Tabs:i}=t;return n||u(`Tab`,!0),i||u(`Tabs`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:`Trapezium is a library, so you deploy your app the way you already do. The sandbox locks itself down
without root, privileged mode, extra capabilities or changes to the container's seccomp profile. It also
works with the strictest standard settings: a non-root user, a read-only root filesystem and every
capability dropped.`}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/deploy/docker`,children:`Docker`}),`: a Dockerfile for Python or Node, and locked-down `,(0,r.jsx)(t.code,{children:`docker run`}),` settings`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:`/docs/deploy/kubernetes`,children:`Kubernetes`}),`: a Deployment that meets the `,(0,r.jsx)(t.code,{children:`restricted`}),` Pod Security Standard`]}),`
`]}),`
`,(0,r.jsx)(t.h2,{id:`requirements`,children:`Requirements`}),`
`,(0,r.jsx)(t.p,{children:`Use a Linux image with glibc, such as Debian, Ubuntu or Red Hat, on x64 or arm64, with Python 3.10 or
later or Node 20 or later. Alpine and other musl images aren't supported.`}),`
`,(0,r.jsx)(t.h2,{id:`memory`,children:`Memory`}),`
`,(0,r.jsxs)(t.p,{children:[`Each sandbox has a worker process that can use up to `,(0,r.jsx)(t.code,{children:`limits.memory_mb`}),` (1 GiB by default). Its files
are held in your app's memory, up to `,(0,r.jsx)(t.code,{children:`fs.max_bytes`}),` (also 1 GiB by default). Set the container's memory
limit above what your sandboxes can use together, plus your app. Otherwise, lower those limits. See
`,(0,r.jsx)(t.a,{href:`/docs/configuration`,children:`Configuration`}),`.`]}),`
`,(0,r.jsx)(t.h2,{id:`network`,children:`Network`}),`
`,(0,r.jsx)(t.p,{children:`Package installs come from your app's process, not from the sandbox. If your cluster limits outgoing
traffic, allow these hosts on port 443:`}),`
`,(0,r.jsxs)(t.table,{children:[(0,r.jsx)(t.thead,{children:(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.th,{children:`Host`}),(0,r.jsx)(t.th,{children:`For`})]})}),(0,r.jsxs)(t.tbody,{children:[(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:(0,r.jsx)(t.code,{children:`registry.npmjs.org`})}),(0,r.jsx)(t.td,{children:`npm packages`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[(0,r.jsx)(t.code,{children:`pypi.org`}),`, `,(0,r.jsx)(t.code,{children:`files.pythonhosted.org`})]}),(0,r.jsx)(t.td,{children:`Python packages from PyPI`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:(0,r.jsx)(t.code,{children:`cdn.jsdelivr.net`})}),(0,r.jsx)(t.td,{children:`Compiled Python packages that Pyodide builds, such as numpy`})]})]})]}),`
`,(0,r.jsxs)(t.p,{children:[`Python itself and the shell are in the package, so they need no network. Set `,(0,r.jsx)(t.code,{children:`packages.install`}),` to
`,(0,r.jsx)(t.code,{children:`false`}),` if your agent shouldn't install anything, or point `,(0,r.jsx)(t.code,{children:`packages.registries`}),` at your own mirror.`]}),`
`,(0,r.jsxs)(t.p,{children:[`The hosts that sandboxed code may reach are a separate setting. See `,(0,r.jsx)(t.a,{href:`/docs/network`,children:`Network access`}),`.`]}),`
`,(0,r.jsx)(t.h2,{id:`check-the-lockdown`,children:`Check the lockdown`}),`
`,(0,r.jsxs)(t.p,{children:[`By default, `,(0,r.jsx)(t.code,{children:`Sandbox()`}),` fails with `,(0,r.jsx)(t.code,{children:`isolation_unavailable`}),` rather than run without the lockdown. To see
what's in effect, look at `,(0,r.jsx)(t.code,{children:`info()`}),`:`]}),`
`,(0,r.jsxs)(i,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[(0,r.jsx)(n,{value:`Python`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`with`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` Sandbox() `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`as`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb:`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`    print(sb.info()[`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"lockdown"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`])`})]})]})})})}),(0,r.jsx)(n,{value:`TypeScript`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,r.jsx)(t.code,{children:(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`console.log((`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`await`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` sb.info()).lockdown);`})]})})})})})]}),`
`,(0,r.jsxs)(t.p,{children:[`On Linux, `,(0,r.jsx)(t.code,{children:`syscall_filter`}),` and `,(0,r.jsx)(t.code,{children:`no_new_privs`}),` should be `,(0,r.jsx)(t.code,{children:`true`}),`. Landlock is an extra layer that's used when
the kernel has it, so `,(0,r.jsx)(t.code,{children:`landlock: "unsupported"`}),` is fine.`]}),`
`,(0,r.jsx)(t.h2,{id:`whats-tested`,children:`What's tested`}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Docker:`}),` CI runs the escape tests and the agent tasks under Docker's default settings, as a non-root
user, on x64 and arm64. The packages are tested in clean containers without a network, from Red Hat 8
(glibc 2.28) to current Debian.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Kubernetes:`}),` CI runs the lockdown and escape tests in a pod that meets the `,(0,r.jsx)(t.code,{children:`restricted`}),` standard, on
x64.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Not tested yet:`}),` serverless platforms such as AWS Lambda, gVisor, and Kubernetes on arm64.`]}),`
`]}),`
`,(0,r.jsxs)(t.p,{children:[`If a sandbox stops with `,(0,r.jsx)(t.code,{children:`worker_failed`}),` and a signal such as `,(0,r.jsx)(t.code,{children:`SIGSYS`}),`, please
`,(0,r.jsx)(t.a,{href:`https://github.com/trapezium-sandbox/trapezium/issues`,children:`open an issue`}),` with the error and your platform.`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as _markdown,l as default,i as frontmatter,o as structuredData,s as toc};