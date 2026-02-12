---
title: "Building this blog"
summary: "A little write up on the tools used to build this blog"
date: 2026-02-11
author: "Brendan"
protected: true
---

### Adding Tailwind

```sh
npx rwsdk-tools tailwind
```

```sh
$ git status
On branch rainkinz/add-styling
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   package.json
        modified:   pnpm-lock.yaml
        modified:   src/app/Document.tsx
        modified:   vite.config.mts

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        src/app/styles.css
```

### Install Shadcn

```sh
npx rwsdk-tools shadcn
Setting up shadcn for your project...
🔨 Setting up shadcn for your RedwoodSDK project...
🔨 Setting up shadcn for your RedwoodSDK project...
📋 Copying components.json configuration...
✅ components.json copied to project root
📋 Checking if Tailwind is installed...
✅ Tailwind is already installed.
📋 Setting up shadcn manually...
💾 Installing shadcn dependencies...
Packages: +7
+++++++
Progress: resolved 620, reused 495, downloaded 0, added 7, done
 WARN  Issues with peer dependencies found
.
└─┬ @content-collections/vite 0.2.4
  └── ✕ unmet peer vite@^5: found 6.3.5

dependencies:
+ @radix-ui/react-slot 1.2.4
+ class-variance-authority 0.7.1
+ clsx 2.1.1
+ lucide-react 0.563.0
+ tailwind-merge 3.4.0
+ tw-animate-css 1.4.0

╭ Warning ───────────────────────────────────────────────────────────────────────────────────╮
│                                                                                            │
│   Ignored build scripts: @parcel/watcher@2.5.1.                                            │
│   Run "pnpm approve-builds" to pick which dependencies should be allowed to run scripts.   │
│                                                                                            │
╰────────────────────────────────────────────────────────────────────────────────────────────╯
Done in 2.7s using pnpm v10.28.1
📂 Creating lib directory and utility files...
✅ Created utils.ts with cn helper function
📝 Setting up styles.css...
✅ Appended ShadCN styles to existing styles.css
✅ Updated styles.css successfully
📝 Updating Document.tsx...
✅ Styles import already exists in Document.tsx
✅ Stylesheet link already exists in Document.tsx
ℹ️ No changes needed for Document.tsx
✅ shadcn manual setup completed successfully!

🎉 shadcn setup complete!

📄 components.json has been added to your project root

📦 You can now add components using:

   To add components in bulk:
   pnpm dlx shadcn@latest add

   To add a single component:
   pnpm dlx shadcn@latest add <COMPONENT-NAME>

   Components will be added to the src/app/components/ui folder as configured in components.json.
✅ shadcn setup completed successfully!
```

The following changes were made:

```sh
➜ rwsdk-content-collections rainkinz/add-shadcn ✗ git status
On branch rainkinz/add-shadcn
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   package.json
        modified:   pnpm-lock.yaml
        modified:   src/app/styles.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        components.json
        src/app/lib/
```
