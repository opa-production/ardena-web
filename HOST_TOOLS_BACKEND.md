# Host tools backend

The Host tools pages (`/host-tools`, `/host-tools/carculator`, `/host-tools/photo-shoot`, `/host-tools/insurance`) work on their own. The carculator uses one API call to replace its built-in typical rates with real ones when enough similar cars are live.

The endpoint lives in the backend repo at `app/routers/host_tools.py` (tests in `tests/test_host_tools.py`) and is mounted under `/api/v1`.

## GET /api/v1/host-tools/earnings-estimate

Public. No token. Cached for 1 hour (`Cache-Control: public, max-age=3600`).

| Query | Required | Notes |
| --- | --- | --- |
| `car` | yes | Make and model as the website sends it, for example `Toyota Axio`. Matched by word against the car's name and model, case-insensitive. |
| `city` | no | A host city or pickup area, for example `Nairobi`. |

Response:

```json
{
  "currency": "KES",
  "commission_rate": 0.09,
  "listings": 7,
  "daily_rate": { "low": 3800, "median": 4500, "high": 5200 },
  "occupancy": 0.41,
  "basis": "car_city",
  "cities": ["Nairobi", "Nakuru"]
}
```

- `daily_rate` is the 25th, 50th and 75th percentile of the daily rates of similar verified, visible, rentable cars. It is `null` when fewer than 3 similar cars are live.
- `occupancy` is booked car days over available car days across the last 90 days (confirmed, active and completed bookings), capped at 0.9. It is `null` with fewer than 3 cars or no bookings.
- `basis` says which group of cars answered: `car_city` (same car in the city), `car` (same car anywhere), `make_city`, `make`, or `none`. The search widens in that order until at least 3 cars match.
- `commission_rate` is `PLATFORM_COMMISSION_RATE` from settings, the single source of truth.

The site uses `daily_rate` for the suggested rate and the range, `occupancy` to set the starting "days booked" slider, and `commission_rate` for the service fee line.

## Open point: the service fee

`PLATFORM_COMMISSION_RATE` is 0.09 in the backend config, but `host.html` tells hosts "ardena charges a 15% service fee". The carculator shows whatever the API returns and falls back to 15% (the figure on the site) when the API is unreachable. Decide which number is true and make the two agree.

## Request forms

The photo shoot and insurance forms post to Formspree. Both currently use the car tracker form's endpoint, with a `_subject` and a `request_type` field to tell them apart. For separate inboxes, create a Formspree form for each and change the `action` on `host-tools-photo-shoot.html` and `host-tools-insurance.html`.
