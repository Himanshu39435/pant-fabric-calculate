import { useEffect, useState } from 'react'
export default function usePaged(rows, size = 8) {
  const [page, setPage] = useState(1); const pages = Math.max(1, Math.ceil(rows.length / size))
  useEffect(() => { if (page > pages) setPage(pages) }, [page, pages])
  return { page, pages, setPage, items: rows.slice((page - 1) * size, page * size) }
}
