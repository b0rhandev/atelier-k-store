import { useEffect, useMemo, useReducer } from 'react'
import { CartContext } from './cart-context'
import { products } from '../data/products'
import { PROMO_CODE } from '../data/storefront'

const STORAGE_KEY = 'atelier-k-store'
const legacyColorNames = {
  Black: 'مشکی',
  Cream: 'کرم',
  Oatmeal: 'جو دوسر',
  Charcoal: 'ذغالی',
  Moss: 'خزه‌ای',
  Ink: 'جوهر',
  Stone: 'سنگی',
  Ivory: 'عاجی',
  Clay: 'رسی',
  Midnight: 'نیمه‌شب',
  Tobacco: 'تنباکویی',
  Sand: 'شنی',
  Forest: 'جنگلی',
  Heather: 'ملانژ',
  Olive: 'زیتونی',
  Espresso: 'اسپرسو',
  Taupe: 'خاکی',
  Oat: 'جو دوسر',
  Plum: 'آلویی',
  Natural: 'طبیعی',
}

function readStore() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { items: [], wishlist: [], promoCode: '' }
    const parsed = JSON.parse(saved)
    const items = Array.isArray(parsed.items) ? parsed.items.map((item) => {
      const product = products.find((entry) => entry.id === item.id)
      const color = legacyColorNames[item.color] ?? item.color
      return {
        ...item,
        color: product?.colors.find((option) => option.name === color)?.name ?? color,
        size: item.size === 'One Size' ? 'ONE_SIZE' : item.size,
      }
    }) : []
    return {
      items,
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      promoCode: parsed.promoCode === PROMO_CODE || parsed.promoCode === 'SAVE10'
        ? PROMO_CODE
        : '',
    }
  } catch (error) {
    console.error('Unable to read the saved shopping bag.', error)
    return { items: [], wishlist: [], promoCode: '' }
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((item) =>
        item.id === action.item.id && item.color === action.item.color && item.size === action.item.size,
      )
      return {
        ...state,
        items: existing
          ? state.items.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
          : [...state.items, { ...action.item, quantity: 1 }],
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) =>
          !(item.id === action.id && item.color === action.color && item.size === action.size),
        ),
      }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: action.quantity < 1
          ? state.items.filter((item) =>
            !(item.id === action.id && item.color === action.color && item.size === action.size),
          )
          : state.items.map((item) =>
            item.id === action.id && item.color === action.color && item.size === action.size
              ? { ...item, quantity: action.quantity }
              : item,
          ),
      }
    case 'TOGGLE_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      }
    case 'APPLY_PROMO':
      return { ...state, promoCode: PROMO_CODE }
    case 'CLEAR_PROMO':
      return { ...state, promoCode: '' }
    case 'CLEAR_CART':
      return { ...state, items: [], promoCode: '' }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [store, dispatch] = useReducer(cartReducer, undefined, readStore)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch (error) {
      console.error('Unable to save the shopping bag.', error)
    }
  }, [store])

  const items = useMemo(() => store.items
    .map((line) => ({ ...line, product: products.find((product) => product.id === line.id) }))
    .filter((line) => line.product), [store.items])
  const subtotal = useMemo(() => items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  ), [items])
  const value = useMemo(() => {
    const applyPromo = (value) => {
      const normalized = value.trim().replace(/[۰-۹]/g, (digit) =>
        String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)),
      )
      const expectedCode = PROMO_CODE.replace(/[۰-۹]/g, (digit) =>
        String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)),
      )
      if (normalized !== expectedCode) return false
      dispatch({ type: 'APPLY_PROMO' })
      return true
    }

    return {
      items,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal,
      discount: store.promoCode ? Math.round(subtotal * 0.1 * 100) / 100 : 0,
      promoCode: store.promoCode,
      wishlist: store.wishlist,
      addItem: (product, color, size) => dispatch({
        type: 'ADD_ITEM',
        item: { id: product.id, color, size },
      }),
      removeItem: (id, color, size) => dispatch({ type: 'REMOVE_ITEM', id, color, size }),
      updateQuantity: (id, color, size, quantity) => dispatch({
        type: 'UPDATE_QUANTITY', id, color, size, quantity,
      }),
      toggleWishlist: (id) => dispatch({ type: 'TOGGLE_WISHLIST', id }),
      applyPromo,
      clearPromo: () => dispatch({ type: 'CLEAR_PROMO' }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }
  }, [dispatch, items, store, subtotal])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
