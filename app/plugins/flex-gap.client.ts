export default defineNuxtPlugin(() => {
  const flex = document.createElement('div')

  flex.style.display = 'flex'
  flex.style.flexDirection = 'column'
  flex.style.rowGap = '1px'
  flex.style.position = 'absolute'
  flex.style.left = '-9999px'

  flex.appendChild(document.createElement('div'))
  flex.appendChild(document.createElement('div'))
  document.body.appendChild(flex)

  const isSupported = flex.scrollHeight === 1
  document.body.removeChild(flex)

  if (!isSupported) {
    document.documentElement.classList.add('no-flex-gap')
  }
})
