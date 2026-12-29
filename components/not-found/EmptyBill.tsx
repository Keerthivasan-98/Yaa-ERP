import s from './EmptyBill.module.css';

/** The bill for a page that doesn’t exist. */
export const EmptyBill = () => (
  <div aria-hidden className={s.empty}>
    <div className="slot">
      <div className="feed torn">
        <div>
          <b>Bill no. 404</b>
          <span>1 of 1</span>
        </div>
        <div>
          <span>Page you asked for</span>
          <b>0 pieces</b>
        </div>
        <div className="gold" style={{ '--i': 20 } as object}>
          <span>To pay</span>
          <b>₹0.00</b>
        </div>
      </div>
    </div>
  </div>
);
