---
name: Crypto API response shape
description: Shape of the /projects endpoint on localhost:8000 used by this dashboard
type: project
---

The `GET http://localhost:8000/projects` endpoint returns an array of flat objects with these fields:

```
{ name, market_cap, total_volume, fdv }
```

All numeric fields can be null. `fdv` in particular should be treated as nullable — null rows show "—" in the UI and are excluded by the FDV filter.

**Why:** Discovered during initial build; null fdv is a real edge case that would crash naive comparisons.

**How to apply:** Always guard numeric fields with `value == null` checks before arithmetic or formatting. Use `?? -Infinity` as fallback in sort comparisons so nulls sink to the bottom.
