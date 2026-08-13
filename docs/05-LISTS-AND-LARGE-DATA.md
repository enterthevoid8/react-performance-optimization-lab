# Lists and Large Data

## The three separate costs

1. Data transfer and parsing.
2. React element creation and reconciliation.
3. Browser DOM, style, layout, paint, accessibility tree, and memory.

Memoizing rows addresses only part of item 2. Virtualization attacks items 2 and 3. Pagination attacks all three.

## Fixed-height virtualization

Calculate a visible start/end range from scroll offset, viewport height, row height, and overscan. Render a spacer with total height and translate the visible window into place.

## Dynamic heights

Dynamic rows require measurement and a position cache. Updates above the viewport can shift scroll position, so production libraries include anchoring and recalculation strategies.

## Accessibility

Preserve roles, row/column counts where applicable, focus management, keyboard navigation, and understandable screen-reader behavior. Virtualization can make browser find-in-page and printing incomplete; provide alternatives where necessary.

## Progressive rendering

For grids that should eventually place all elements in the DOM, append chunks between yields rather than blocking on a single huge render. Do not confuse this with virtualization, which intentionally keeps DOM size bounded.
