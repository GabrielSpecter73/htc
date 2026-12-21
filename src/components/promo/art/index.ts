import type { ComponentType } from 'react'
import type { PromoId } from '../../../promos'
import { Art as eoy } from './eoy'
import { Art as holiday } from './holiday'
import { Art as newyear } from './newyear'

export const promoArt: Record<PromoId, ComponentType> = { holiday, eoy, newyear }
