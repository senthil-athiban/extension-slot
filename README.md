# 🧩 React Extension Slot System

A lightweight, plugin-style **extension–slot mechanism** built with **React + TypeScript + Zustand**.  
This architecture allows you to dynamically register reusable UI components (“extensions”) and render them in specific placeholder areas (“slots”).

---

## 🚀 Features

- 🧠 Built on [Zustand](https://github.com/pmndrs/zustand) for simple, global state.
- 🧩 Clean separation between **slots** (where content goes) and **extensions** (what content appears).
- ⚡ Dynamically register extensions at runtime — no recompilation needed.
- 🔗 Attach extensions to multiple slots.
- 💡 Designed for extensible dashboards, microfrontends, or modular UIs.

---

## 🏗️ Core Concepts

| Concept | Description |
|----------|--------------|
| **Extension** | A reusable React component registered globally, e.g., `<UserBadge />`, `<BillingSummary />`. |
| **Slot** | A placeholder in the UI that can host one or more extensions. |
| **Attachment** | The mapping between slots and extensions, managed via store actions. |

---

## 📦 Local setup

Installation 
```bash
npm install
```

Start locally
```bash
npm run dev
```
## Example

`register.ts`
```tsx
import { attach, registerExtension, type ExtensionDefinition } from "extension-slot-core-1";

const extensions: Array<ExtensionDefinition> = [
  {
    name: 'welcome-banner',
    component: () => <div style={{ background: 'lightblue', padding: 20 }}>Welcome!</div>,
    meta: {},
    order: 1,
    slot: 'header-slot'
  },
  {
    name: 'stats-widget',
    component: ({ count = 0 }: { count?: number }) => <div>Stats: {count}</div>,
    meta: {},
    order: 2,
    slot: 'content-slot'
  }
];

function tryRegisterExtension(appName: string, extension: ExtensionDefinition) {
  const name = extension.name;
  const component = extension.component;

  if (!name) {
    console.error('An extensions is trying to register without name. Make sure to pass the name to register the extension.', extension);
    return;
  }

  if (!component) {
    console.error('An extensions is trying to register without component. Make sure to pass the component to register the extension.', extension);
    return;
  }

  if (extension?.slot && extension?.slots?.length) {
    console.warn(`An extension is trying to register with slot and slots as well. But slots will be prefered over slot to avoid conflict.`);
  }

  const slots = extension?.slots ? extension?.slots : extension?.slot ? [extension?.slot] : [];

  // Register extensions.
  registerExtension({
    name: extension.name,
    component: extension.component,
    meta: extension.meta || {},
    moduleName: appName,
    order: extension?.order
  })


  // Attach extension with slots
  for (const slot of slots) {
    attach(slot, extension.name, appName);
  }
}

function regiserApp(appName: string, extensions: Array<ExtensionDefinition>) {

  extensions.forEach((ext) => {
    if (ext && typeof ext === 'object' && Object.hasOwn(ext, 'name') && Object.hasOwn(ext, 'component')) {
      tryRegisterExtension(appName, ext);
    } else {
      console.warn(
        `An extension for ${appName} could not be registered as it does not appear to have the required properties`,
        ext,
      );
    }
  });
}

regiserApp('app', extensions);

```
----
`App.tsx`
```tsx
import { useState } from 'react';
import './register';
import './App.css'
import { ExtensionSlot } from "extension-slot-core-1";

function App() {
  const [count, setCount ] = useState(42);

  return (
    <div>
      <p>App</p>
      <header>
        <ExtensionSlot name="header-slot" moduleName="app" />
      </header>
      <main>
        <ExtensionSlot 
          name="content-slot" 
          moduleName="app" 
          state={{ count: count }}
        />
        <button className='border p-2' onClick={() => setCount((c) => c+1)}>Increase</button>
      </main>
    </div>
  );
}

export default App
```

Demo: https://github.com/senthil-athiban/extension-slot-demo
## Architecture
<img width="1034" height="643" alt="Screenshot 2025-11-13 at 8 35 59 PM" src="https://github.com/user-attachments/assets/4852577e-6f1e-452a-a7a2-4f118642e0fc" />
# extension-slot
