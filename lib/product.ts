export const PRODUCT = {
  name: 'زار',
  price: 120,
  shipping: 50,
  size: '240 مل',
  whatsappDisplay: '01127068962',
  whatsappIntl: '201127068962',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${PRODUCT.whatsappIntl}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_ORDER_MESSAGE = `السلام عليكم، عاوز أطلب مزيل البقع زار (${PRODUCT.size}).`
