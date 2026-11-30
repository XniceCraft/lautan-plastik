export type PaginationMetadata = {
  total: number
  perPage: number
  currentPage: number
  lastPage: number
  firstPage: number
}

export type Paginate<T> = {
  data: T
  metadata: PaginationMetadata
}
