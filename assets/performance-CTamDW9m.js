import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{n as t,t as n}from"./server.browser-CRtpYEZZ.js";var r=e(),i={title:`Performance`,description:`How long Trapezium takes to start a sandbox, run code, start Python and import packages, and how much memory a sandbox uses.`};function a(e){if(!n())return null;let{BarChart:i,Accordion:a,Accordions:o}=t(e.components);return(0,r.jsxs)(r.Fragment,{children:[`Most things in a sandbox take well under a millisecond once it's running. The slow step is
starting Python, which takes about 1.5 seconds the first time a sandbox runs Python code. This page
shows the numbers and how to keep that wait away from your users.

The numbers are medians measured on an Apple M1 (8 cores, 8 GB) running macOS,
from Python. Packages came from a local server, so download time isn't included. Expect
different numbers on other machines, but similar proportions.

## Starting a sandbox [#starting-a-sandbox]

`,(0,r.jsx)(i,{title:`Starting and stopping`,description:`Log scale: each gridline is ten times the one before. All timing charts on this page use the same scale.`,unit:`ms`,rows:[{label:`import trapezium`,value:36},{label:`Sandbox()`,value:49,note:`starts the locked-down process`},{label:`close()`,value:2.6},{label:`Python's first run in a sandbox`,value:1541,note:`starts Python`}]}),`

Creating a sandbox starts a new process and locks it down, which takes about 50 ms. Python starts
the first time you run Python code in that sandbox, either with \`run_python\` or with \`python\` in the
shell. Python then stays running until you close the sandbox.

## Running code [#running-code]

`,(0,r.jsx)(i,{title:`Running code in a sandbox that has started`,description:`Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`run_js / run_ts`,value:.1},{label:`A shell command`,value:.1,note:`echo hi | wc -c`},{label:`python3 -c in the shell`,value:3.1,note:`Python already running`},{label:`run_python`,value:10.8,note:`Python already running`},{label:`node -e in the shell`,value:32,note:`each node command gets a fresh JavaScript engine`},{label:`Child process from JavaScript`,value:48,note:`execSync('echo x')`},{label:`Child process from Python`,value:66,note:`subprocess.run(['echo', 'x'])`},{label:`Child process that runs python`,value:1424,note:`the child starts its own Python`}]}),`

Each run shown here takes this long on top of the work the code does itself.

A child process (from \`child_process\`, \`subprocess\` or \`os.system\`) runs in a new locked-down
process. That process doesn't share Python with its parent, so a child that runs \`python\` starts
Python again. Scripts that call \`python\` many times in a row are slow for this reason.

## Python packages [#python-packages]

`,(0,r.jsx)(i,{title:`Importing a package for the first time in a sandbox`,description:`After it's installed. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`import docx`,value:389,note:`python-docx`},{label:`import numpy`,value:549},{label:`import pandas`,value:2496}]}),`

The first import loads the package into Python. Importing it again in the same sandbox is
instant. Install time depends mostly on how fast the packages download, so it isn't shown here.

## Files [#files]

`,(0,r.jsx)(i,{title:`Copying files into and out of a sandbox`,description:`With sb.fs.write and sb.fs.read. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`Write 1 MiB`,value:.1},{label:`Read 1 MiB`,value:.1},{label:`Read 32 MiB`,value:2.4},{label:`Write 32 MiB`,value:2.5},{label:`Write 1,000 small files`,value:3.6,note:`all of them together`}]}),`

## Memory [#memory]

`,(0,r.jsx)(i,{title:`Memory of a sandbox's process`,description:`Resident memory once Python is running, then after one import.`,unit:`MiB`,scale:`linear`,reference:{label:`Default limit`,value:1024},rows:[{label:`Python running`,value:196},{label:`After import numpy`,value:258},{label:`After import docx`,value:288},{label:`After import pandas`,value:359}]}),`

A sandbox that hasn't run Python uses much less. The limit is \`limits.memory_mb\` (see
[Configuration](/docs/configuration)). Files are held in memory too, separately from this limit,
up to \`fs.max_bytes\`.

## Many sandboxes at once [#many-sandboxes-at-once]

Starting Python keeps several CPU cores busy, so sandboxes that start Python at the same moment
slow each other down. On the 8-core test machine:

| Sandboxes starting Python together | Time for each |
|---|---|
| 1 | 1.5 s |
| 4 | 2.7 s |
| 8 | 5.9 s |

Sandboxes that are already running don't slow each other down this way.

## Keep the wait away from your users [#keep-the-wait-away-from-your-users]

- **Keep one sandbox per conversation.** Python starts and packages are imported once, not on
  every tool call.
- **Start the sandbox before the agent needs it**, for example when the conversation opens. With
  \`runtimes={"python": {"load": "eager"}}\`, \`Sandbox()\` also starts Python, so the agent's first
  Python call takes milliseconds. In Node, \`Sandbox.create\` doesn't block, so you can start it and
  await it later.
- **Import big packages early.** If your agent works with data, run \`import pandas\` yourself right
  after creating the sandbox, while the model writes its first reply.
- **Give each sandbox enough CPU** when many conversations start at once, or start sandboxes ahead
  of time.

Faster Python startup is planned. The goal is a sandbox with Python ready in under 300 ms.

`,(0,r.jsxs)(o,{children:[`
`,(0,r.jsx)(a,{title:`All numbers as a table`,children:"\n| What | Median |\n|---|---|\n| `import trapezium` | 36 ms |\n| `Sandbox()` | 49 ms |\n| `close()` | 2.6 ms |\n| Python's first run in a sandbox | 1.5 s |\n| `run_js` / `run_ts` | 0.1 ms |\n| A shell command | 0.1 ms |\n| `python3 -c` in the shell, Python running | 3.1 ms |\n| `run_python`, Python running | 10.8 ms |\n| `node -e` in the shell | 32 ms |\n| Child process from JavaScript | 48 ms |\n| Child process from Python | 66 ms |\n| Child process that runs `python` | 1.4 s |\n| First `import docx` | 389 ms |\n| First `import numpy` | 549 ms |\n| First `import pandas` | 2.5 s |\n| Write / read 1 MiB | 0.1 ms / 0.1 ms |\n| Write / read 32 MiB | 2.5 ms / 2.4 ms |\n| Write 1,000 small files | 3.6 ms |\n| Memory, Python running | 196 MiB |\n| Memory after `import pandas` | 359 MiB |\n"}),`
`]}),`
`]})}var o=e=>{let{BarChart:t}=e.components;return[{content:`Most things in a sandbox take well under a millisecond once it's running. The slow step is
starting Python, which takes about 1.5 seconds the first time a sandbox runs Python code. This page
shows the numbers and how to keep that wait away from your users.`},{content:`The numbers are medians measured on an Apple M1 (8 cores, 8 GB) running macOS,
from Python. Packages came from a local server, so download time isn't included. Expect
different numbers on other machines, but similar proportions.`},{content:`Starting a sandbox`,id:`starting-a-sandbox`},{content:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t,{title:`Starting and stopping`,description:`Log scale: each gridline is ten times the one before. All timing charts on this page use the same scale.`,unit:`ms`,rows:[{label:`import trapezium`,value:36},{label:`Sandbox()`,value:49,note:`starts the locked-down process`},{label:`close()`,value:2.6},{label:`Python's first run in a sandbox`,value:1541,note:`starts Python`}]})})},{content:"Creating a sandbox starts a new process and locks it down, which takes about 50 ms. Python starts\nthe first time you run Python code in that sandbox, either with `run_python` or with `python` in the\nshell. Python then stays running until you close the sandbox."},{content:`Running code`,id:`running-code`},{content:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t,{title:`Running code in a sandbox that has started`,description:`Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`run_js / run_ts`,value:.1},{label:`A shell command`,value:.1,note:`echo hi | wc -c`},{label:`python3 -c in the shell`,value:3.1,note:`Python already running`},{label:`run_python`,value:10.8,note:`Python already running`},{label:`node -e in the shell`,value:32,note:`each node command gets a fresh JavaScript engine`},{label:`Child process from JavaScript`,value:48,note:`execSync('echo x')`},{label:`Child process from Python`,value:66,note:`subprocess.run(['echo', 'x'])`},{label:`Child process that runs python`,value:1424,note:`the child starts its own Python`}]})})},{content:`Each run shown here takes this long on top of the work the code does itself.`},{content:"A child process (from `child_process`, `subprocess` or `os.system`) runs in a new locked-down\nprocess. That process doesn't share Python with its parent, so a child that runs `python` starts\nPython again. Scripts that call `python` many times in a row are slow for this reason."},{content:`Python packages`,id:`python-packages`},{content:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t,{title:`Importing a package for the first time in a sandbox`,description:`After it's installed. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`import docx`,value:389,note:`python-docx`},{label:`import numpy`,value:549},{label:`import pandas`,value:2496}]})})},{content:`The first import loads the package into Python. Importing it again in the same sandbox is
instant. Install time depends mostly on how fast the packages download, so it isn't shown here.`},{content:`Files`,id:`files`},{content:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t,{title:`Copying files into and out of a sandbox`,description:`With sb.fs.write and sb.fs.read. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`Write 1 MiB`,value:.1},{label:`Read 1 MiB`,value:.1},{label:`Read 32 MiB`,value:2.4},{label:`Write 32 MiB`,value:2.5},{label:`Write 1,000 small files`,value:3.6,note:`all of them together`}]})})},{content:`Memory`,id:`memory`},{content:(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t,{title:`Memory of a sandbox's process`,description:`Resident memory once Python is running, then after one import.`,unit:`MiB`,scale:`linear`,reference:{label:`Default limit`,value:1024},rows:[{label:`Python running`,value:196},{label:`After import numpy`,value:258},{label:`After import docx`,value:288},{label:`After import pandas`,value:359}]})})},{content:"A sandbox that hasn't run Python uses much less. The limit is `limits.memory_mb` (see\nConfiguration). Files are held in memory too, separately from this limit,\nup to `fs.max_bytes`."},{content:`Many sandboxes at once`,id:`many-sandboxes-at-once`},{content:`Starting Python keeps several CPU cores busy, so sandboxes that start Python at the same moment
slow each other down. On the 8-core test machine:`},{content:`| Sandboxes starting Python together | Time for each |
| ---------------------------------- | ------------- |
| 1                                  | 1.5 s         |`,table:`table-0`},{content:`| Sandboxes starting Python together | Time for each |
| ---------------------------------- | ------------- |
| 4                                  | 2.7 s         |`,table:`table-0`},{content:`| Sandboxes starting Python together | Time for each |
| ---------------------------------- | ------------- |
| 8                                  | 5.9 s         |`,table:`table-0`},{content:`Sandboxes that are already running don't slow each other down this way.`},{content:`Keep the wait away from your users`,id:`keep-the-wait-away-from-your-users`},{content:`**Keep one sandbox per conversation.** Python starts and packages are imported once, not on
every tool call.`},{content:'**Start the sandbox before the agent needs it**, for example when the conversation opens. With\n`runtimes={"python": {"load": "eager"}}`, `Sandbox()` also starts Python, so the agent\'s first\nPython call takes milliseconds. In Node, `Sandbox.create` doesn\'t block, so you can start it and\nawait it later.'},{content:"**Import big packages early.** If your agent works with data, run `import pandas` yourself right\nafter creating the sandbox, while the model writes its first reply."},{content:`**Give each sandbox enough CPU** when many conversations start at once, or start sandboxes ahead
of time.`},{content:`Faster Python startup is planned. The goal is a sandbox with Python ready in under 300 ms.`},{content:`| What               | Median |
| ------------------ | ------ |
| \`import trapezium\` | 36 ms  |`,table:`table-1`},{content:`| What        | Median |
| ----------- | ------ |
| \`Sandbox()\` | 49 ms  |`,table:`table-1`},{content:`| What      | Median |
| --------- | ------ |
| \`close()\` | 2.6 ms |`,table:`table-1`},{content:`| What                            | Median |
| ------------------------------- | ------ |
| Python's first run in a sandbox | 1.5 s  |`,table:`table-1`},{content:"| What                | Median |\n| ------------------- | ------ |\n| `run_js` / `run_ts` | 0.1 ms |",table:`table-1`},{content:`| What            | Median |
| --------------- | ------ |
| A shell command | 0.1 ms |`,table:`table-1`},{content:`| What                                      | Median |
| ----------------------------------------- | ------ |
| \`python3 -c\` in the shell, Python running | 3.1 ms |`,table:`table-1`},{content:`| What                         | Median  |
| ---------------------------- | ------- |
| \`run_python\`, Python running | 10.8 ms |`,table:`table-1`},{content:`| What                   | Median |
| ---------------------- | ------ |
| \`node -e\` in the shell | 32 ms  |`,table:`table-1`},{content:`| What                          | Median |
| ----------------------------- | ------ |
| Child process from JavaScript | 48 ms  |`,table:`table-1`},{content:`| What                      | Median |
| ------------------------- | ------ |
| Child process from Python | 66 ms  |`,table:`table-1`},{content:`| What                             | Median |
| -------------------------------- | ------ |
| Child process that runs \`python\` | 1.4 s  |`,table:`table-1`},{content:`| What                | Median |
| ------------------- | ------ |
| First \`import docx\` | 389 ms |`,table:`table-1`},{content:`| What                 | Median |
| -------------------- | ------ |
| First \`import numpy\` | 549 ms |`,table:`table-1`},{content:`| What                  | Median |
| --------------------- | ------ |
| First \`import pandas\` | 2.5 s  |`,table:`table-1`},{content:`| What               | Median          |
| ------------------ | --------------- |
| Write / read 1 MiB | 0.1 ms / 0.1 ms |`,table:`table-1`},{content:`| What                | Median          |
| ------------------- | --------------- |
| Write / read 32 MiB | 2.5 ms / 2.4 ms |`,table:`table-1`},{content:`| What                    | Median |
| ----------------------- | ------ |
| Write 1,000 small files | 3.6 ms |`,table:`table-1`},{content:`| What                   | Median  |
| ---------------------- | ------- |
| Memory, Python running | 196 MiB |`,table:`table-1`},{content:`| What                         | Median  |
| ---------------------------- | ------- |
| Memory after \`import pandas\` | 359 MiB |`,table:`table-1`}]},s=e=>[{depth:2,url:`#starting-a-sandbox`,title:(0,r.jsx)(r.Fragment,{children:`Starting a sandbox`})},{depth:2,url:`#running-code`,title:(0,r.jsx)(r.Fragment,{children:`Running code`})},{depth:2,url:`#python-packages`,title:(0,r.jsx)(r.Fragment,{children:`Python packages`})},{depth:2,url:`#files`,title:(0,r.jsx)(r.Fragment,{children:`Files`})},{depth:2,url:`#memory`,title:(0,r.jsx)(r.Fragment,{children:`Memory`})},{depth:2,url:`#many-sandboxes-at-once`,title:(0,r.jsx)(r.Fragment,{children:`Many sandboxes at once`})},{depth:2,url:`#keep-the-wait-away-from-your-users`,title:(0,r.jsx)(r.Fragment,{children:`Keep the wait away from your users`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:n,Accordions:i,BarChart:a}=t;return n||u(`Accordion`,!0),i||u(`Accordions`,!0),a||u(`BarChart`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:`Most things in a sandbox take well under a millisecond once it's running. The slow step is
starting Python, which takes about 1.5 seconds the first time a sandbox runs Python code. This page
shows the numbers and how to keep that wait away from your users.`}),`
`,(0,r.jsx)(t.p,{children:`The numbers are medians measured on an Apple M1 (8 cores, 8 GB) running macOS,
from Python. Packages came from a local server, so download time isn't included. Expect
different numbers on other machines, but similar proportions.`}),`
`,(0,r.jsx)(t.h2,{id:`starting-a-sandbox`,children:`Starting a sandbox`}),`
`,(0,r.jsx)(a,{title:`Starting and stopping`,description:`Log scale: each gridline is ten times the one before. All timing charts on this page use the same scale.`,unit:`ms`,rows:[{label:`import trapezium`,value:36},{label:`Sandbox()`,value:49,note:`starts the locked-down process`},{label:`close()`,value:2.6},{label:`Python's first run in a sandbox`,value:1541,note:`starts Python`}]}),`
`,(0,r.jsxs)(t.p,{children:[`Creating a sandbox starts a new process and locks it down, which takes about 50 ms. Python starts
the first time you run Python code in that sandbox, either with `,(0,r.jsx)(t.code,{children:`run_python`}),` or with `,(0,r.jsx)(t.code,{children:`python`}),` in the
shell. Python then stays running until you close the sandbox.`]}),`
`,(0,r.jsx)(t.h2,{id:`running-code`,children:`Running code`}),`
`,(0,r.jsx)(a,{title:`Running code in a sandbox that has started`,description:`Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`run_js / run_ts`,value:.1},{label:`A shell command`,value:.1,note:`echo hi | wc -c`},{label:`python3 -c in the shell`,value:3.1,note:`Python already running`},{label:`run_python`,value:10.8,note:`Python already running`},{label:`node -e in the shell`,value:32,note:`each node command gets a fresh JavaScript engine`},{label:`Child process from JavaScript`,value:48,note:`execSync('echo x')`},{label:`Child process from Python`,value:66,note:`subprocess.run(['echo', 'x'])`},{label:`Child process that runs python`,value:1424,note:`the child starts its own Python`}]}),`
`,(0,r.jsx)(t.p,{children:`Each run shown here takes this long on top of the work the code does itself.`}),`
`,(0,r.jsxs)(t.p,{children:[`A child process (from `,(0,r.jsx)(t.code,{children:`child_process`}),`, `,(0,r.jsx)(t.code,{children:`subprocess`}),` or `,(0,r.jsx)(t.code,{children:`os.system`}),`) runs in a new locked-down
process. That process doesn't share Python with its parent, so a child that runs `,(0,r.jsx)(t.code,{children:`python`}),` starts
Python again. Scripts that call `,(0,r.jsx)(t.code,{children:`python`}),` many times in a row are slow for this reason.`]}),`
`,(0,r.jsx)(t.h2,{id:`python-packages`,children:`Python packages`}),`
`,(0,r.jsx)(a,{title:`Importing a package for the first time in a sandbox`,description:`After it's installed. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`import docx`,value:389,note:`python-docx`},{label:`import numpy`,value:549},{label:`import pandas`,value:2496}]}),`
`,(0,r.jsx)(t.p,{children:`The first import loads the package into Python. Importing it again in the same sandbox is
instant. Install time depends mostly on how fast the packages download, so it isn't shown here.`}),`
`,(0,r.jsx)(t.h2,{id:`files`,children:`Files`}),`
`,(0,r.jsx)(a,{title:`Copying files into and out of a sandbox`,description:`With sb.fs.write and sb.fs.read. Log scale: each gridline is ten times the one before.`,unit:`ms`,rows:[{label:`Write 1 MiB`,value:.1},{label:`Read 1 MiB`,value:.1},{label:`Read 32 MiB`,value:2.4},{label:`Write 32 MiB`,value:2.5},{label:`Write 1,000 small files`,value:3.6,note:`all of them together`}]}),`
`,(0,r.jsx)(t.h2,{id:`memory`,children:`Memory`}),`
`,(0,r.jsx)(a,{title:`Memory of a sandbox's process`,description:`Resident memory once Python is running, then after one import.`,unit:`MiB`,scale:`linear`,reference:{label:`Default limit`,value:1024},rows:[{label:`Python running`,value:196},{label:`After import numpy`,value:258},{label:`After import docx`,value:288},{label:`After import pandas`,value:359}]}),`
`,(0,r.jsxs)(t.p,{children:[`A sandbox that hasn't run Python uses much less. The limit is `,(0,r.jsx)(t.code,{children:`limits.memory_mb`}),` (see
`,(0,r.jsx)(t.a,{href:`/docs/configuration`,children:`Configuration`}),`). Files are held in memory too, separately from this limit,
up to `,(0,r.jsx)(t.code,{children:`fs.max_bytes`}),`.`]}),`
`,(0,r.jsx)(t.h2,{id:`many-sandboxes-at-once`,children:`Many sandboxes at once`}),`
`,(0,r.jsx)(t.p,{children:`Starting Python keeps several CPU cores busy, so sandboxes that start Python at the same moment
slow each other down. On the 8-core test machine:`}),`
`,(0,r.jsxs)(t.table,{children:[(0,r.jsx)(t.thead,{children:(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.th,{children:`Sandboxes starting Python together`}),(0,r.jsx)(t.th,{children:`Time for each`})]})}),(0,r.jsxs)(t.tbody,{children:[(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`1`}),(0,r.jsx)(t.td,{children:`1.5 s`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`4`}),(0,r.jsx)(t.td,{children:`2.7 s`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`8`}),(0,r.jsx)(t.td,{children:`5.9 s`})]})]})]}),`
`,(0,r.jsx)(t.p,{children:`Sandboxes that are already running don't slow each other down this way.`}),`
`,(0,r.jsx)(t.h2,{id:`keep-the-wait-away-from-your-users`,children:`Keep the wait away from your users`}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Keep one sandbox per conversation.`}),` Python starts and packages are imported once, not on
every tool call.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Start the sandbox before the agent needs it`}),`, for example when the conversation opens. With
`,(0,r.jsx)(t.code,{children:`runtimes={"python": {"load": "eager"}}`}),`, `,(0,r.jsx)(t.code,{children:`Sandbox()`}),` also starts Python, so the agent's first
Python call takes milliseconds. In Node, `,(0,r.jsx)(t.code,{children:`Sandbox.create`}),` doesn't block, so you can start it and
await it later.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Import big packages early.`}),` If your agent works with data, run `,(0,r.jsx)(t.code,{children:`import pandas`}),` yourself right
after creating the sandbox, while the model writes its first reply.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Give each sandbox enough CPU`}),` when many conversations start at once, or start sandboxes ahead
of time.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:`Faster Python startup is planned. The goal is a sandbox with Python ready in under 300 ms.`}),`
`,(0,r.jsx)(i,{children:(0,r.jsx)(n,{title:`All numbers as a table`,children:(0,r.jsxs)(t.table,{children:[(0,r.jsx)(t.thead,{children:(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.th,{children:`What`}),(0,r.jsx)(t.th,{children:`Median`})]})}),(0,r.jsxs)(t.tbody,{children:[(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:(0,r.jsx)(t.code,{children:`import trapezium`})}),(0,r.jsx)(t.td,{children:`36 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:(0,r.jsx)(t.code,{children:`Sandbox()`})}),(0,r.jsx)(t.td,{children:`49 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:(0,r.jsx)(t.code,{children:`close()`})}),(0,r.jsx)(t.td,{children:`2.6 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Python's first run in a sandbox`}),(0,r.jsx)(t.td,{children:`1.5 s`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[(0,r.jsx)(t.code,{children:`run_js`}),` / `,(0,r.jsx)(t.code,{children:`run_ts`})]}),(0,r.jsx)(t.td,{children:`0.1 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`A shell command`}),(0,r.jsx)(t.td,{children:`0.1 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[(0,r.jsx)(t.code,{children:`python3 -c`}),` in the shell, Python running`]}),(0,r.jsx)(t.td,{children:`3.1 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[(0,r.jsx)(t.code,{children:`run_python`}),`, Python running`]}),(0,r.jsx)(t.td,{children:`10.8 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[(0,r.jsx)(t.code,{children:`node -e`}),` in the shell`]}),(0,r.jsx)(t.td,{children:`32 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Child process from JavaScript`}),(0,r.jsx)(t.td,{children:`48 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Child process from Python`}),(0,r.jsx)(t.td,{children:`66 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[`Child process that runs `,(0,r.jsx)(t.code,{children:`python`})]}),(0,r.jsx)(t.td,{children:`1.4 s`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[`First `,(0,r.jsx)(t.code,{children:`import docx`})]}),(0,r.jsx)(t.td,{children:`389 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[`First `,(0,r.jsx)(t.code,{children:`import numpy`})]}),(0,r.jsx)(t.td,{children:`549 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[`First `,(0,r.jsx)(t.code,{children:`import pandas`})]}),(0,r.jsx)(t.td,{children:`2.5 s`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Write / read 1 MiB`}),(0,r.jsx)(t.td,{children:`0.1 ms / 0.1 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Write / read 32 MiB`}),(0,r.jsx)(t.td,{children:`2.5 ms / 2.4 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Write 1,000 small files`}),(0,r.jsx)(t.td,{children:`3.6 ms`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{children:`Memory, Python running`}),(0,r.jsx)(t.td,{children:`196 MiB`})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsxs)(t.td,{children:[`Memory after `,(0,r.jsx)(t.code,{children:`import pandas`})]}),(0,r.jsx)(t.td,{children:`359 MiB`})]})]})]})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as _markdown,l as default,i as frontmatter,o as structuredData,s as toc};