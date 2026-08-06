# Vue 3 SPA instead of React

The original draft SPEC assumed React. We chose **Vite + Vue 3 + TypeScript** as a static SPA because the product is a client-only preset browser/editor with no SSR, accounts, or audio engine — Vue matches that shape and the author’s preference. Nuxt was rejected for v1: no server needs. React remains a viable alternative only if the team standardizes on it later; swapping UI frameworks is costly, so this locks the default.
