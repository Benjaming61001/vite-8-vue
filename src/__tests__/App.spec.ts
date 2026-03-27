import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vite-plus/test'
import { createRouter, createWebHistory } from 'vue-router'

import App from '@/App.vue'
import { routes } from '@/router'

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

describe('App', () => {
  it('mounts renders properly', async (): Promise<void> => {
    await router.push('/')
    await router.isReady()
    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    })
    const component = wrapper.getComponent('#default-layout')
    expect(component.isVisible()).toBeTruthy()
  })
})
