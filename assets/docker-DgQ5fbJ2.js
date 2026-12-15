import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{n as t,t as n}from"./server.browser-CRtpYEZZ.js";var r=e(),i={title:`Docker`,description:`A Dockerfile for a Python or Node app that uses Trapezium, and the locked-down docker run settings it works with.`};function a(e){if(!n())return null;let{Tab:i,Tabs:a}=t(e.components);return(0,r.jsxs)(r.Fragment,{children:[`Install the package in your image as usual:

`,(0,r.jsxs)(a,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[`
`,(0,r.jsx)(i,{value:`Python`,children:`
\`\`\`dockerfile
FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
# requirements.txt lists trapezium-sandbox
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 1000
CMD ["python", "app.py"]
\`\`\`
`}),`
`,(0,r.jsx)(i,{value:`TypeScript`,children:`
\`\`\`dockerfile
FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "app.js"]
\`\`\`
A \`package-lock.json\` made on a Mac also works on Linux: it lists the package for every platform. The
package for your system is an optional dependency, so don't use \`--omit=optional\`.
`}),`
`]}),`

No \`docker run\` flags are needed. These locked-down settings work too:

\`\`\`sh
docker run --read-only --user 1000:1000 --cap-drop ALL \\
  --security-opt no-new-privileges --memory 3g my-agent
\`\`\`

Size \`--memory\` for your sandboxes, as described in [Memory](/docs/deploy#memory).
`]})}var o=e=>[{content:`Install the package in your image as usual:`},{content:"A `package-lock.json` made on a Mac also works on Linux: it lists the package for every platform. The\npackage for your system is an optional dependency, so don't use `--omit=optional`."},{content:"No `docker run` flags are needed. These locked-down settings work too:"},{content:"Size `--memory` for your sandboxes, as described in Memory."}],s=e=>[];function c(e){let t={a:`a`,code:`code`,p:`p`,pre:`pre`,span:`span`,...e.components},{Tab:n,Tabs:i}=t;return n||u(`Tab`,!0),i||u(`Tabs`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:`Install the package in your image as usual:`}),`
`,(0,r.jsxs)(i,{groupId:`language`,persist:!0,items:[`Python`,`TypeScript`],children:[(0,r.jsx)(n,{value:`Python`,children:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`FROM`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` python:3.14-slim`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`WORKDIR`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` /app`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`COPY`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` requirements.txt .`})]}),`
`,(0,r.jsx)(t.span,{className:`line`,children:(0,r.jsx)(t.span,{style:{"--shiki-light":`#76747D`,"--shiki-dark":`#8B8992`},children:`# requirements.txt lists trapezium-sandbox`})}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`RUN`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` pip install --no-cache-dir -r requirements.txt`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`COPY`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` . .`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`USER`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` 1000`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`CMD`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` [`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"python"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`, `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"app.py"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`]`})]})]})})})}),(0,r.jsxs)(n,{value:`TypeScript`,children:[(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`FROM`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` node:24-slim`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`WORKDIR`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` /app`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`COPY`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` package.json package-lock.json ./`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`RUN`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` npm ci --omit=dev`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`COPY`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` . .`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`USER`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` node`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`CMD`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:` [`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"node"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`, `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"app.js"`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`]`})]})]})})}),(0,r.jsxs)(t.p,{children:[`A `,(0,r.jsx)(t.code,{children:`package-lock.json`}),` made on a Mac also works on Linux: it lists the package for every platform. The
package for your system is an optional dependency, so don't use `,(0,r.jsx)(t.code,{children:`--omit=optional`}),`.`]})]})]}),`
`,(0,r.jsxs)(t.p,{children:[`No `,(0,r.jsx)(t.code,{children:`docker run`}),` flags are needed. These locked-down settings work too:`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`docker `}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`run`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` --read-only`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` --user`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` 1000:1000`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` --cap-drop`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` ALL`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` \\`})]}),`
`,(0,r.jsxs)(t.span,{className:`line`,children:[(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`  --security-opt`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` no-new-privileges`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` --memory`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` 3g`}),(0,r.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:` my-agent`})]})]})})}),`
`,(0,r.jsxs)(t.p,{children:[`Size `,(0,r.jsx)(t.code,{children:`--memory`}),` for your sandboxes, as described in `,(0,r.jsx)(t.a,{href:`/docs/deploy#memory`,children:`Memory`}),`.`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as _markdown,l as default,i as frontmatter,o as structuredData,s as toc};