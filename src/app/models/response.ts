export interface Response<T> {
  data: T
  meta: PaginationMeta
}

export interface PaginationMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
  path: string
  links: {
    url: string | null
    label: string
    active: boolean
  }[]
}
