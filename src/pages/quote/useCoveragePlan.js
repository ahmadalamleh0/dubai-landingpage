import { useMemo, useState } from 'react';
import { track } from '../../shared/tracking.js';

// Selection state for the coverage selector, shared by the car, the summary
// and the enquiry form so all three always show the same thing.
//
//   pkg      — package the selection is based on ('unsure' = not sure yet,
//              null = built from scratch)
//   areas    — selected area ids
//   touched  — the visitor has made a choice (the default preselection
//              alone is not sent as their choice)
export function useCoveragePlan(config) {
  const packageById = (id) => config.packages.find((p) => p.id === id);
  const initial = () => ({ pkg: config.defaultPackage, areas: [...(packageById(config.defaultPackage)?.areas || [])], touched: false });
  const [plan, setPlan] = useState(initial);

  const selectPackage = (id) => {
    setPlan({ pkg: id, areas: [...(packageById(id)?.areas || [])], touched: true });
    track('coverage_package_select', { package: id });
  };

  const toggleArea = (id) => {
    track('coverage_area_toggle', { area: id, selected: !plan.areas.includes(id) });
    setPlan((p) => {
      const on = p.areas.includes(id);
      return {
        pkg: p.pkg === 'unsure' ? null : p.pkg,
        areas: on ? p.areas.filter((a) => a !== id) : [...p.areas, id],
        touched: true,
      };
    });
  };

  // Back to the chosen package's own areas (or the default package).
  const resetToPackage = () => selectPackage(packageById(plan.pkg) ? plan.pkg : config.defaultPackage);
  const clearAll = () => setPlan((p) => ({ pkg: null, areas: [], touched: p.touched || p.areas.length > 0 }));
  // "Get a quote for this coverage" accepts the current selection as-is.
  const confirm = () => setPlan((p) => (p.touched ? p : { ...p, touched: true }));

  const derived = useMemo(() => {
    const base = packageById(plan.pkg);
    const ordered = config.areas.filter((a) => plan.areas.includes(a.id)); // config order, not click order
    const same = base && base.areas.length === plan.areas.length && base.areas.every((a) => plan.areas.includes(a));
    const customised = base ? !same : plan.pkg !== 'unsure';
    let label;
    if (plan.pkg === 'unsure') label = 'Not sure yet';
    else if (base) label = customised ? `${base.name} (customised)` : base.name;
    else label = ordered.length ? 'Custom selection' : 'No areas selected';
    return {
      base,
      customised,
      label,
      selected: ordered,
      unselected: config.areas.filter((a) => !plan.areas.includes(a.id)),
      // What the enquiry form receives
      formValue: plan.pkg === 'unsure' ? 'unsure' : customised ? 'custom' : plan.pkg,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, config]);

  return { plan, ...derived, selectPackage, toggleArea, resetToPackage, clearAll, confirm };
}
