import { Button } from '../components/Button.jsx'
import './pagination.css'

export function Pagination({ page, pageCount, onPrev, onNext }) {
  const safePageCount = Math.max(1, Number(pageCount) || 1)
  const safePage = Math.min(safePageCount, Math.max(1, Number(page) || 1))

  return (
    <div className="pagination">
      <Button variant="ghost" type="button" onClick={onPrev} disabled={safePage <= 1}>
        Prev
      </Button>
      <div className="paginationLabel">
        Page <strong>{safePage}</strong> of <strong>{safePageCount}</strong>
      </div>
      <Button variant="ghost" type="button" onClick={onNext} disabled={safePage >= safePageCount}>
        Next
      </Button>
    </div>
  )
}


