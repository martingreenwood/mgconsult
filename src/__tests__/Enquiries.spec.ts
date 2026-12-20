import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import router from '@/router'
import ContactReceivedView from '@/views/ContactReceivedView.vue'
import ContactView from '@/views/ContactView.vue'
import ContactModal from '@/modals/ContactModal.vue'
import { submitContactForm } from '@/services/contactApi'
import { trackContact } from '@/services/analyticsConsent'

vi.mock('@/router', () => ({ default: { replace: vi.fn().mockResolvedValue(undefined) } }))
vi.mock('@/services/contactApi', () => ({ submitContactForm: vi.fn() }))
vi.mock('@/services/analyticsConsent', () => ({ trackContact: vi.fn() }))

afterEach(() => {
  vi.clearAllMocks()
  history.replaceState({}, '', '/')
})

describe('Contact conversions', () => {
  it('adapts the message prompt without overwriting a draft', async () => {
    history.replaceState({}, '', '/contact?topic=integration')
    const wrapper = mount(ContactView, { global: { directives: { reveal: {} } } })
    await flushPromises()
    expect(wrapper.get('#message-hint').text()).toContain('share data')
    await wrapper.get('textarea').setValue('Existing draft')
    await wrapper.get('select[name=projectType]').setValue('Booking journey')
    expect(wrapper.get('#message-hint').text()).toContain('trying to book')
    expect(wrapper.get('textarea').element.value).toBe('Existing draft')
    wrapper.unmount()
  })

  it('prefills the topic and sends optional details only to the enquiry API', async () => {
    history.replaceState({}, '', '/contact?topic=integration')
    const wrapper = mount(ContactView, { global: { directives: { reveal: {} } } })
    await wrapper.get('select[name=budget]').setValue('Under £2,500')
    await wrapper.get('select[name=timing]').setValue('Within a month')
    await wrapper.get('textarea').setValue('Private brief')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(submitContactForm).toHaveBeenCalledWith(
      expect.objectContaining({
        projectType: 'Systems integration',
        message: 'Private brief\n\nBudget: Under £2,500\n\nPreferred start: Within a month',
      }),
    )
    expect(vi.mocked(trackContact).mock.calls).toEqual([['enquiry_sent']])
    expect(router.replace).toHaveBeenCalledExactlyOnceWith('/contact/received')
    wrapper.unmount()
  })

  it('does not count direct visits or reloads of the receipt as leads', () => {
    history.replaceState({}, '', '/contact/received')
    for (let visit = 0; visit < 2; visit++) {
      const wrapper = mount(ContactReceivedView, { global: { stubs: { RouterLink: true } } })
      expect(wrapper.get('h1').text()).toBe('Message received.')
      wrapper.unmount()
    }
    expect(trackContact).not.toHaveBeenCalled()
  })

  it('confirms once inline if the receipt cannot load', async () => {
    vi.mocked(router.replace).mockRejectedValueOnce(new Error('Offline'))
    const wrapper = mount(ContactView, { global: { directives: { reveal: {} } } })
    const form = wrapper.get('form')
    await Promise.all([form.trigger('submit'), form.trigger('submit')])
    await flushPromises()
    expect(submitContactForm).toHaveBeenCalledTimes(1)
    expect(trackContact).toHaveBeenCalledExactlyOnceWith('enquiry_sent')
    expect(wrapper.get('[role=status]').text()).toContain('message has been sent')
    wrapper.unmount()
  })

  it('does not count a failed submission', async () => {
    vi.mocked(submitContactForm).mockRejectedValueOnce(new Error('Try again'))
    const wrapper = mount(ContactView, { global: { directives: { reveal: {} } } })
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(router.replace).not.toHaveBeenCalled()
    expect(trackContact).not.toHaveBeenCalled()
    expect(wrapper.get('[role=status]').text()).toBe('Try again')
    wrapper.unmount()
  })

  it('counts the widget confirmation once and ignores errors', async () => {
    const wrapper = mount(ContactModal, { props: { visible: true } })
    await flushPromises()
    const widget = wrapper.get('#choom-booking-widget').element
    widget.innerHTML = '<p>Could not complete booking</p>'
    await flushPromises()
    expect(vi.mocked(trackContact).mock.calls).toEqual([['booking_open']])
    widget.innerHTML = '<div><h3>✓ Booking Confirmed!</h3></div>'
    await flushPromises()
    widget.append('View confirmation')
    await flushPromises()
    expect(vi.mocked(trackContact).mock.calls).toEqual([['booking_open'], ['booking_confirmed']])
    wrapper.unmount()
  })
})
