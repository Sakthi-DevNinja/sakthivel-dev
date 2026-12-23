import { useId } from 'react';
import { show, words } from './settings.js';
import { useCouponApply } from './useCouponApply.js';
import './CouponApply.css';

/**
 * A coupon ticket on top of a bill.
 *
 * lines        [{ label: 'Canvas sneakers', amount: 1899 }]
 * onApply      async (code) => ({ saves: 440 }) or ({ problem: 'Add ₹302 more to use this' })
 * offers       [{ code: 'SAVE20', title: '20% off' }]   tickets people can pick (up to 3 look best)
 * onChange     ({ code, saves, total }) => {}           called when a coupon is applied or removed
 * sound        true
 * vibration    true                                     small vibrations on Android phones
 */
export default function CouponApply({ lines, onApply, offers = [], onChange, sound = true, vibration = true }) {
  const id = useId();
  const {
    root, step, code, note, saves, total, fullTotal,
    type, apply, pick, remove,
  } = useCouponApply({ lines, onApply, onChange, sound, vibration });

  const applied = step === 'applied';
  const checking = step === 'checking';

  // The end of the ticket. It is the Apply button, until it is torn off and lands on the bill.
  const stub = (
    <div className="cpn-stub">
      {applied ? (
        <span className="cpn-saved">
          <strong>{show(-saves)}</strong>
          {words.saved}
        </span>
      ) : (
        <button type="submit" className="cpn-apply" disabled={!code || checking} aria-label={checking ? words.checking : words.apply}>
          {checking ? <span className="cpn-spinner" /> : words.apply}
        </button>
      )}
    </div>
  );

  return (
    <section className="cpn" ref={root} data-step={step} aria-label={words.form}>
      {offers.length > 0 && (
        <ul className="cpn-offers">
          {offers.map((offer, index) => (
            <li key={offer.code} style={{ '--cpn-back': offers.length - index }}>
              <button
                type="button"
                className="cpn-offer"
                data-code={offer.code}
                aria-pressed={offer.code === code}
                aria-label={words.use(offer.code, offer.title)}
                onClick={() => pick(offer.code)}
              >
                <strong>{offer.title}</strong>
                <span>{offer.code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <form className="cpn-ticket" noValidate onSubmit={(event) => { event.preventDefault(); apply(code); }}>
        <div className="cpn-body">
          <label className="cpn-label" htmlFor={id}>{applied ? words.applied : words.code}</label>
          <input
            id={id}
            className="cpn-code"
            data-long={code.length > 10}
            value={code}
            readOnly={applied || checking}
            onChange={(event) => type(event.target.value)}
            maxLength={16}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="go"
            aria-describedby={`${id}-note`}
            aria-invalid={step === 'refused'}
          />
          <div className="cpn-under">
            <p className="cpn-note" id={`${id}-note`}>{applied ? words.saving(show(saves)) : note || words.hint}</p>
            {applied && <button type="button" className="cpn-remove" onClick={remove}>{words.remove}</button>}
          </div>
        </div>
        <div className="cpn-place">{!applied && stub}</div>
      </form>

      <div className="cpn-bill">
        <div className="cpn-paper" aria-hidden="true" />
        <dl className="cpn-lines">
          {lines.map((line) => (
            <div key={line.label}><dt>{line.label}</dt><dd>{show(line.amount)}</dd></div>
          ))}
        </dl>
        <div className="cpn-end">
          <dl className="cpn-sum">
            <div className="cpn-discount"><dt>{words.discount}</dt><dd>{applied ? show(-saves) : show(0)}</dd></div>
            <div className="cpn-total">
              <dt>{words.total}</dt>
              <dd>
                <span className="cpn-amount">{show(total)}</span>
                <s className="cpn-before" aria-hidden={!applied}>{show(fullTotal)}</s>
              </dd>
            </div>
          </dl>
          <div className="cpn-slot">{applied && stub}</div>
        </div>
      </div>

      <p className="cpn-spoken" role="status">
        {checking && words.checking}
        {step === 'refused' && note}
        {applied && words.spokenApplied(show(saves), show(total))}
      </p>
    </section>
  );
}
