import{t as e}from"./jsx-runtime-CF3Ljf35.js";import{t}from"./server.browser-CRtpYEZZ.js";var n=e(),r={title:`Kubernetes`,description:`A Kubernetes Deployment for an app that uses Trapezium, meeting the restricted Pod Security Standard with no extra privileges.`};function i(e){return t()?`This Deployment meets the \`restricted\`
[Pod Security Standard](https://kubernetes.io/docs/concepts/security/pod-security-standards/), the
strictest one:

\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: agent
spec:
  replicas: 1
  selector:
    matchLabels:
      app: agent
  template:
    metadata:
      labels:
        app: agent
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 1000
        runAsGroup: 1000
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: agent
          image: registry.example.com/agent:1.0
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          resources:
            requests:
              memory: 1Gi
            limits:
              memory: 3Gi
\`\`\`

The sandbox writes nothing to disk, so it needs no volume.

Size the memory limit for your sandboxes, as described in [Memory](/docs/deploy#memory). If a
NetworkPolicy limits outgoing traffic, allow the [package registries](/docs/deploy#network).
`:null}var a=e=>[{content:`This Deployment meets the \`restricted\`
Pod Security Standard, the
strictest one:`},{content:`The sandbox writes nothing to disk, so it needs no volume.`},{content:`Size the memory limit for your sandboxes, as described in Memory. If a
NetworkPolicy limits outgoing traffic, allow the package registries.`}],o=e=>[];function s(e){let t={a:`a`,code:`code`,p:`p`,pre:`pre`,span:`span`,...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`This Deployment meets the `,(0,n.jsx)(t.code,{children:`restricted`}),`
`,(0,n.jsx)(t.a,{href:`https://kubernetes.io/docs/concepts/security/pod-security-standards/`,children:`Pod Security Standard`}),`, the
strictest one:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes trapezium-light trapezium-dark`,style:{"--shiki-light":`#1a191d`,"--shiki-dark":`#ededf0`,"--shiki-light-bg":`#00000000`,"--shiki-dark-bg":`#00000000`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`apiVersion`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`apps/v1`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`kind`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`Deployment`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`metadata`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`agent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`spec`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  replicas`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`1`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  selector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`    matchLabels`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`      app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`agent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`  template`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`    metadata`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`      labels`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`        app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`agent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`    spec`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`      automountServiceAccountToken`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`false`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`      securityContext`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`        runAsNonRoot`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`true`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`        runAsUser`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`1000`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`        runAsGroup`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`1000`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`        seccompProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`          type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`RuntimeDefault`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`      containers`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`        - `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`agent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`          image`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`registry.example.com/agent:1.0`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`          securityContext`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`            allowPrivilegeEscalation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`false`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`            readOnlyRootFilesystem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`true`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`            capabilities`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`              drop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`"ALL"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`]`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`          resources`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`            requests`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`              memory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`1Gi`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`            limits`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`:`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6231D8`,"--shiki-dark":`#B79BFA`},children:`              memory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#1A191D`,"--shiki-dark":`#EDEDF0`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#5F5D66`,"--shiki-dark":`#B3B1BA`},children:`3Gi`})]})]})})}),`
`,(0,n.jsx)(t.p,{children:`The sandbox writes nothing to disk, so it needs no volume.`}),`
`,(0,n.jsxs)(t.p,{children:[`Size the memory limit for your sandboxes, as described in `,(0,n.jsx)(t.a,{href:`/docs/deploy#memory`,children:`Memory`}),`. If a
NetworkPolicy limits outgoing traffic, allow the `,(0,n.jsx)(t.a,{href:`/docs/deploy#network`,children:`package registries`}),`.`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};