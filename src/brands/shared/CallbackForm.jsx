import { useEffect, useState } from 'react';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { validateEnquiry, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import k from './blocks.module.css';

const REQUIRED = ['name', 'phone'];

// "We'll call you": topic, day, hour, name, phone. Days and hours come from
// the studio's opening hours in Dubai time (copy.hours), so closed days don't
// appear and today's past hours are struck out. Like the enquiry form, sending
// opens WhatsApp with the request filled in (and posts to VITE_LEAD_ENDPOINT
// if set); it is not a confirmed booking.
//
// The day strip depends on the visitor's clock, so it is built after the
// page loads (the prerendered HTML has an empty strip).

const hourText = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
const rangeText = (h) => {
  const a = h % 12 || 12;
  const b = (h + 1) % 12 || 12;
  const sameHalf = (h < 12) === (h + 1 < 12);
  return sameHalf ? `${a}–${b} ${h + 1 < 12 ? 'am' : 'pm'}` : `${hourText(h)}–${hourText(h + 1)}`;
};

// Current date and hour where the studio is.
function zoneNow(timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  return { y: +parts.year, m: +parts.month, d: +parts.day, hour: +parts.hour, minute: +parts.minute };
}

// Next `count` open days from today, each with its call slots.
function buildDays(cfg) {
  const now = zoneNow(cfg.timeZone);
  const fmt = (date, opts) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(date);
  const days = [];
  for (let i = 0; days.length < cfg.days && i < 21; i += 1) {
    const date = new Date(Date.UTC(now.y, now.m - 1, now.d + i));
    const open = cfg.hours[date.getUTCDay()];
    if (!open) continue;
    const slots = [];
    for (let h = open[0]; h < open[1]; h += 1) {
      // Today: an hour is bookable only if it hasn't started yet.
      slots.push({ hour: h, past: i === 0 && h <= now.hour });
    }
    if (!slots.some((x) => !x.past)) continue;
    days.push({
      key: date.toISOString().slice(0, 10),
      today: i === 0,
      weekday: fmt(date, { weekday: 'short' }),
      day: fmt(date, { day: 'numeric' }),
      month: fmt(date, { month: 'short' }),
      long: fmt(date, { weekday: 'short', day: 'numeric', month: 'short' }),
      slots,
    });
  }
  return days;
}

// topic: preselects "What's it about?" (e.g. the package from the builder's
// Book my call); `topic.key` changes on every request so repeats still apply.
export default function CallbackForm({ brand, copy, pageId, formId, topic = null }) {
  const f = useEnquiryForm({ pageId, formId, required: REQUIRED, whatsappHandoff: true, initial: { coverage: copy.topics[0] } });
  const [days, setDays] = useState(null);
  const [dayKey, setDayKey] = useState(null);
  const [hour, setHour] = useState(null);
  const [slotError, setSlotError] = useState('');

  useEffect(() => {
    const d = buildDays(copy);
    setDays(d);
    setDayKey(d[0]?.key ?? null);
  }, [copy]);

  useEffect(() => {
    if (topic?.name && copy.topics.includes(topic.name)) f.set('coverage', topic.name);
    // f.set is recreated each render; only a new request matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  const day = days?.find((d) => d.key === dayKey) || null;
  const when = day && hour != null ? `${day.today ? copy.todayLabel : day.long}, ${rangeText(hour)} (${copy.zoneLabel})` : '';

  const pickDay = (key) => { setDayKey(key); setHour(null); f.set('message', ''); };
  const pickHour = (h) => {
    setHour(h);
    setSlotError('');
    const d = days.find((x) => x.key === dayKey);
    f.set('message', `${d.today ? copy.todayLabel : d.long}, ${rangeText(h)} (${copy.zoneLabel})`);
    track('callback_slot', { form_id: formId });
  };

  const text = (form) => [
    `Hi ${brand.name}, please call me about ${form.coverage}.`,
    form.message && `When: ${form.message}`,
    form.name && `Name: ${form.name}`,
    form.phone && `Number: ${form.phone}`,
  ].filter(Boolean).join('\n');

  const onSubmit = (e) => {
    e.preventDefault();
    const errors = validateEnquiry(f.form, REQUIRED);
    const slotOk = Boolean(f.form.message);
    if (!slotOk) setSlotError(copy.slotError);
    if (Object.keys(errors).length === 0 && slotOk) {
      if (!f.form.website) {
        track('whatsapp_click', { location: 'form_submit' });
        window.open(whatsappUrl(brand.whatsapp, text(f.form)), '_blank', 'noopener');
      }
      f.submit(e);
      return;
    }
    // Not valid: show the errors without submitting.
    track('form_submit', { form_id: formId });
    f.check();
    const first = REQUIRED.find((x) => errors[x]);
    const target = !slotOk ? `${formId}-days` : `${formId}-${first}`;
    window.setTimeout(() => document.getElementById(target)?.focus(), 0);
  };

  return (
    <section id="callback" className={k.callback} aria-labelledby={`${formId}-title`}>
      <div className={k.callbackCard}>
        <h2 id={`${formId}-title`} className={k.callbackTitle}>{copy.title}</h2>
        {f.status === 'sent' ? (
          <div className={k.sent} role="status">
            <p className={k.sentTitle}>{f.delivered ? copy.sentTitleDelivered : copy.sentTitle}</p>
            <p className={k.sentBody}>{f.delivered ? copy.sentBodyDelivered : copy.sentBody}</p>
            <a className={k.primary} href={whatsappUrl(brand.whatsapp, text(f.form))} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'form_success' })}>
              {copy.sentCta}
            </a>
          </div>
        ) : (
          <form className={k.callbackForm} onSubmit={onSubmit} noValidate data-form-id={formId}>
            <label className={k.field}>
              <span className={k.label}>{copy.topicLabel}</span>
              <select className={k.select} {...f.bind('coverage')}>
                {copy.topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>

            <fieldset className={k.slotGroup}>
              <legend className={k.label}>{copy.dayLabel}</legend>
              <div className={k.days} id={`${formId}-days`} tabIndex={-1}>
                {(days || []).map((d) => (
                  <label key={d.key} className={k.dayChip} data-selected={d.key === dayKey || undefined}>
                    <input type="radio" className={k.hiddenInput} name={`${formId}-day`} value={d.key} checked={d.key === dayKey} onChange={() => pickDay(d.key)} />
                    <span className={k.dayWeek}>{d.today ? copy.todayLabel : d.weekday}</span>
                    <span className={k.dayNum}>{d.day}</span>
                    <span className={k.dayMonth}>{d.month}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={k.slotGroup}>
              <legend className={k.slotLegend}>
                <span className={k.label}>{copy.hourLabel}</span>
                <span className={k.zone}>{copy.zoneLabel}</span>
              </legend>
              <div className={k.hours}>
                {(day?.slots || []).map((x) => (
                  <label key={x.hour} className={k.hourChip} data-selected={(!x.past && x.hour === hour) || undefined} data-past={x.past || undefined}>
                    <input type="radio" className={k.hiddenInput} name={`${formId}-hour`} value={x.hour} disabled={x.past} checked={x.hour === hour} onChange={() => pickHour(x.hour)} />
                    {hourText(x.hour)}
                  </label>
                ))}
              </div>
              {slotError && <p className={k.error} role="alert">{slotError}</p>}
            </fieldset>

            <div className={k.twoCol}>
              <div className={k.field}>
                <label className={k.label} htmlFor={`${formId}-name`}>{copy.nameLabel}</label>
                <input id={`${formId}-name`} className={k.input} autoComplete="name" {...f.bind('name')} />
                {f.errors.name && <p className={k.error} id={`${formId}-name-error`}>{f.errors.name}</p>}
              </div>
              <div className={k.field}>
                <label className={k.label} htmlFor={`${formId}-phone`}>{copy.phoneLabel}</label>
                <input id={`${formId}-phone`} className={k.input} type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" {...f.bind('phone')} />
                {f.errors.phone && <p className={k.error} id={`${formId}-phone-error`}>{f.errors.phone}</p>}
              </div>
            </div>
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor={`${formId}-website`}>Website</label>
              <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={f.form.website || ''} onChange={(e) => f.set('website', e.target.value)} />
            </div>
            <button type="submit" className={k.primary} disabled={f.status === 'sending'}>
              {f.status === 'sending' ? copy.sending : copy.submit}
            </button>
            {when && <p className={k.hint}>{copy.confirmPrefix} {when}.</p>}
            <p className={k.hint}>{copy.note}</p>
          </form>
        )}
      </div>
    </section>
  );
}
