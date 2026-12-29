import { describe, it, expect, beforeEach, vi } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import App from '@/App.vue';

vi.mock('@/components/CoccoleHead.vue', () => ({
  default: {
    name: 'CoccoleHead',
    template: '<div class="mockedHead"></div>',
    props: ['msg'],
  },
}));

vi.mock('@/components/CoccoleMain.vue', () => ({
  default: {
    name: 'CoccoleMain',
    template: '<div class="mockedMain"></div>',
    props: ['msg'],
  },
}));

vi.mock('@/components/CoccoleFoot.vue', () => ({
  default: {
    name: 'CoccoleFoot',
    template: '<div class="mockedFoot"></div>',
    props: ['msg'],
  },
}));

vi.mock('@/assets/images/logo/Coccole_logo-04.png', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/logo/Coccole_logo-06.png', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/shop/Shop_003.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/shop/Shop_002.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/002.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/003.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/004.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/021.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/006.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/010.jpg', () => ({ default: 'test-file-stub' }));
vi.mock('@/assets/images/pan/012.jpg', () => ({ default: 'test-file-stub' }));

describe('App.vue', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(App);
  });

  it('renders all child components', () => {
    expect(wrapper.findComponent({ name: 'CoccoleHead' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'CoccoleMain' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'CoccoleFoot' }).exists()).toBe(true);
  });

  it('passes correct props to child components', () => {
    expect(wrapper.findComponent({ name: 'CoccoleHead' }).props('msg')).toBe(
      'coccole'
    );
    expect(wrapper.findComponent({ name: 'CoccoleMain' }).props('msg')).toBe(
      'main'
    );
    expect(wrapper.findComponent({ name: 'CoccoleFoot' }).props('msg')).toBe(
      '2022'
    );
  });

  it('contains the correct component structure', () => {
    expect(wrapper.vm.$options.components).toHaveProperty('CoccoleHead');
    expect(wrapper.vm.$options.components).toHaveProperty('CoccoleMain');
    expect(wrapper.vm.$options.components).toHaveProperty('CoccoleFoot');
  });

  it('handles missing components gracefully', () => {
    // Mock console.error to prevent error output during test
    const originalConsoleError = console.error;
    console.error = vi.fn();

    const unavailableComponent = {
      name: 'UnavailableComponent',
      template: '<div></div>',
    };

    const wrapper = shallowMount(App, {
      stubs: {
        CoccoleHead: unavailableComponent,
        CoccoleMain: unavailableComponent,
        CoccoleFoot: unavailableComponent,
      },
    });

    // コンポーネントが存在しない場合でもエラーを発生させずにレンダリングされることを確認
    expect(wrapper.exists()).toBe(true);
    expect(() => wrapper.vm.$forceUpdate()).not.toThrow();

    // Restore console.error
    console.error = originalConsoleError;
  });

  it('renders with different msg prop values', () => {
    const mockHead = vi.fn();
    const mockMain = vi.fn();
    const mockFoot = vi.fn();

    const wrapper = shallowMount(App, {
      global: {
        stubs: {
          CoccoleHead: {
            name: 'CoccoleHead',
            template: '<div class="mockedHead"></div>',
            props: ['msg'],
            setup(props) {
              mockHead(props.msg);
            },
          },
          CoccoleMain: {
            name: 'CoccoleMain',
            template: '<div class="mockedMain"></div>',
            props: ['msg'],
            setup(props) {
              mockMain(props.msg);
            },
          },
          CoccoleFoot: {
            name: 'CoccoleFoot',
            template: '<div class="mockedFoot"></div>',
            props: ['msg'],
            setup(props) {
              mockFoot(props.msg);
            },
          },
        },
      },
    });

    // デフォルト値の確認
    expect(mockHead).toHaveBeenCalledWith('coccole');
    expect(mockMain).toHaveBeenCalledWith('main');
    expect(mockFoot).toHaveBeenCalledWith('2022');

    // コンポーネントが存在することを確認
    expect(wrapper.findComponent({ name: 'CoccoleHead' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'CoccoleMain' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'CoccoleFoot' }).exists()).toBe(true);
  });
});
