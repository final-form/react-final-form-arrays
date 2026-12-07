import * as React from 'react'
import { FieldSubscription, FieldState } from 'final-form'

interface Meta {
  active?: boolean
  data?: Record<string, unknown>
  dirty?: boolean
  dirtySinceLastSubmit?: boolean
  error?: any
  initial?: any
  invalid?: boolean
  length?: number
  modified?: boolean
  pristine?: boolean
  submitError?: any
  submitFailed?: boolean
  submitSucceeded?: boolean
  submitting?: boolean
  touched?: boolean
  valid?: boolean
  visited?: boolean
  [key: string]: any // Allow additional properties
}

export interface FieldArrayRenderProps<FieldValue = any> {
  fields: {
    forEach: (iterator: (name: string, index: number) => void) => void
    insert: (index: number, value: FieldValue) => void
    map: <T>(iterator: (name: string, index: number) => T) => T[]
    move: (from: number, to: number) => void
    name: string
    pop: () => FieldValue | undefined
    push: (value: FieldValue) => void
    remove: (index: number) => FieldValue | undefined
    shift: () => FieldValue | undefined
    swap: (indexA: number, indexB: number) => void
    unshift: (value: FieldValue) => void
    update: (index: number, value: FieldValue) => void
    value: FieldValue[]
    length: number
  }
  meta: Meta
}

export interface RenderableProps<T> {
  children?: (props: T) => React.ReactNode
  component?: React.ComponentType<T>
  render?: (props: T) => React.ReactNode
}

export interface UseFieldArrayConfig<FieldValue = any> {
  subscription?: FieldSubscription
  defaultValue?: FieldValue[]
  initialValue?: FieldValue[]
  isEqual?: (a: FieldValue[], b: FieldValue[]) => boolean
  validate?: (value: FieldValue[] | undefined, allValues: Record<string, unknown>, meta: FieldState | undefined) => any | undefined
}

export type FieldArrayProps<FieldValue = any> = { name: string } & UseFieldArrayConfig<FieldValue> &
  RenderableProps<FieldArrayRenderProps<FieldValue>> 