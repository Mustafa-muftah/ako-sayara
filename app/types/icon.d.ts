declare module '~icons/*' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, any>
  export default component
}

declare module '~icons/solar/*' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, any>
  export default component
}

declare module '@solar-icons/nuxt'
declare module '@solar-icons/vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, any>
  export default component
}