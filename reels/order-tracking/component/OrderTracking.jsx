import { useId } from 'react';
import { Backdrop, Home, Parcel, Shop } from './Scene.jsx';
import Scooter from './Scooter.jsx';
import { stops, words } from './settings.js';
import { useOrderTracking } from './useOrderTracking.js';
import './OrderTracking.css';

const Phone = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.500h2.600l1.700 4.400-2.100 1.700a12 12 0 0 0 5.600 5.600l1.700-2.100 4.400 1.700v2.600a2.600 2.600 0 0 1-2.800 2.600A16.500 16.500 0 0 1 4 6.300a2.600 2.600 0 0 1 2.600-2.800z" /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.500 12.800 4.300 4.200L18.500 7.800" /></svg>;

/**
 * Order tracking for phones, tablets and desktops.
 *
 * Give it the newest `order` each time you hear from your server. It moves by itself.
 *   { step, progress, promisedAt, arrivesAt, reason, times, rider: { name, phone }, updatedAt, leaveAtDoor }
 */
export default function OrderTracking({ order, onLeaveAtDoor, locale, sound = true, vibration = true }) {
  const track = useOrderTracking({ order, onLeaveAtDoor, sound, vibration });
  const { at, late, left, delivered, quiet } = track;
  const id = useId();
  const time = (date) => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(date));
  const rainy = late > 0 && !delivered;

  return (
    <section className="trk" data-step={order.step} data-late={rainy} aria-labelledby={`${id}title`} ref={track.root}>
      <div className="trk-view">
        <Backdrop />

        <div className="trk-news">
          <h2 id={`${id}title`}>{stops[at].title}</h2>
          <p className="trk-big" key={delivered ? 'done' : left}>
            {delivered ? words.delivered : left < 1 ? words.anyMoment : <>{left}<small> {words.minutes}</small></>}
          </p>
          <p className="trk-when">
            {delivered ? words.deliveredAt : words.arrives}{' '}
            {late > 0 && !delivered && <><s>{time(order.promisedAt)}</s>{' '}</>}
            <b>{time(order.arrivesAt)}</b>
          </p>
          {(late > 0 || quiet > 0) && (
            <p className="trk-note">
              {late > 0 && <><b>{words.late(late)}</b> <span>{order.reason ?? words.reason}</span></>}
              {late === 0 && <span>{words.lastUpdate(quiet)}</span>}
            </p>
          )}
        </div>

        <div className="trk-stage">
          <Shop />
          <Home />
          <div className="trk-mover">
            <span className="trk-shade" />
            <span className="trk-puffs"><i className="trk-puff" /><i className="trk-puff" /><i className="trk-puff" /></span>
            <Scooter />
            <span className="trk-box-place" />
          </div>
          <Parcel />
        </div>
      </div>

      <div className="trk-road">
        <ol className="trk-route" style={{ '--trk-along': track.along }}>
          {stops.map((stop, i) => (
            <li key={stop.id} data-done={i < at || delivered} aria-current={i === at ? 'step' : undefined}>
              <i><Tick /></i>
              <b>{stop.name}</b>
              <span>{order.times?.[stop.id] ? time(order.times[stop.id]) : ''}</span>
            </li>
          ))}
        </ol>
        {order.rider && (
          <div className="trk-rider-card">
            <span className="trk-face" aria-hidden="true">{order.rider.name[0]}</span>
            <p><span>{words.rider}</span><b>{order.rider.name}</b></p>
            {onLeaveAtDoor && !delivered && (
              <button type="button" className="trk-leave" aria-pressed={track.door} onClick={track.toggleDoor}>
                <i><Tick /></i>{track.problem ? words.doorNotSaved : words.door}
              </button>
            )}
            {onLeaveAtDoor && delivered && <p className="trk-leave trk-given"><i><Tick /></i>{track.door ? words.leftAtDoor : words.handedOver}</p>}
            {order.rider.phone && !delivered && <a className="trk-call" href={`tel:${order.rider.phone}`} aria-label={words.callRider(order.rider.name)}><Phone />{words.call}</a>}
          </div>
        )}
      </div>

      <p className="trk-spoken" role="status">
        {stops[at].title}. {late > 0 && `${words.late(late)}. ${order.reason ?? words.reason}.`} {delivered ? '' : `${words.arrives} ${time(order.arrivesAt)}`}
      </p>
    </section>
  );
}
