import html2canvas from 'html2canvas'

export const buildResultUrl = (sessionId: string) => {
  const siteUrl = (import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined) || window.location.origin
  return `${siteUrl}/result/${sessionId}`
}

export const copyToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text)
}

export const getXShareUrl = (text: string, url: string) => {
  const query = new URLSearchParams({ text, url })
  return `https://twitter.com/intent/tweet?${query.toString()}`
}

export const downloadElementAsImage = async (element: HTMLElement, fileName: string) => {
  const canvas = await html2canvas(element, {
    backgroundColor: '#fffaf4',
    scale: 2,
    useCORS: true,
  })

  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = fileName
  link.click()
}
