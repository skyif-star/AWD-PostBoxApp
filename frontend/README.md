# PostBox HK — Angular client

Street Posting Box directory for the AWD group portfolio. The front end was rebuilt from the
Lab 21 bus-route skeleton: same Angular structure and patterns, but the data model, the API and
the whole visual layer now belong to the street-box project.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Angular 22, standalone components, signals |
| Forms | Reactive Forms (FormBuilder + Validators) |
| UI shell | Angular Material dialog + hand written CSS design system |
| HTTP | `HttpClient` through `BoxService` |
| Backend | Node.js + Express + MySQL (`http://localhost:8888`) |

No jQuery, no React/Vue, no client-side rendering library — matches the module requirements.

## Run it

```bash
npm install
npm start          # ng serve on http://localhost:4200
```

The Express server must be running on port 8888. `proxy.conf.json` forwards every `/api/...`
request to it and strips the `/api` prefix, so no CORS configuration is needed. The search
filters (region, district and weekday collection time) are derived from the same API records
and from the static region dictionary in `region-data.ts`; the legacy PHP scripts that the
skeleton relied on have been removed from the repository:

```
/api/regionEN/HONG%20KONG   ->   http://localhost:8888/regionEN/HONG KONG
```

Production build: `npm run build`, output in `dist/postbox/browser`.

## Components (6 custom components)

| Component | Role |
| --- | --- |
| `search-box` | Reactive Form with region chips, district, collection-time filter and keyword |
| `display-results` | Result list, one row per posting box, emits the selected record |
| `box-detail` | Detail panel for the selected box, hosts the edit/delete actions |
| `create-modal` | Create form, POST, field-level validation messages |
| `edit-modal` | Prefilled form, sends only the changed fields (partial update) |
| `delete-modal` | Confirmation dialog, DELETE |

`app` coordinates the search flow and opens the dialogs. Selecting a record never reloads the
page: the list and the detail panel are both part of the same view.

## API contract expected by the client

`src/app/box.service.ts` is the only place that knows the URLs. It expects:

| Method | Path | Used for |
| --- | --- | --- |
| GET | `/` | all records |
| GET | `/regionEN/:regionEN` | filter by region |
| GET | `/sf/:regionEN/:weekdayCollectionTime` | region + weekday collection time |
| POST | `/` | create |
| PUT | `/id/:id` | partial update |
| DELETE | `/id/:id` | delete |

Success responses are unwrapped from `data` (the service also accepts `records`, `result` or a
bare array, so it tolerates small differences in the response shape). A non `0000` `err_code`
is turned into an error whose message is the server `errmsg`, which is what the dialogs display.

If the Express responses use different key names, change `toList()` and `assertOk()` in
`box.service.ts` — nothing else needs to move.

## Data fields

`src/app/street-box.model.ts` mirrors the 14 columns of the `street` table:
`id, boxNo, locationEN/TC/SC, districtEN/TC/SC, regionEN/TC/SC, latitude, longitude,
weekdayCollectionTime, saturdayCollectionTime`.

`src/app/region-data.ts` holds the 18 districts and 3 regions, each with its Traditional and
Simplified Chinese name, so the Chinese columns are filled automatically when a record is
created or edited. Search filter choices are loaded from the Express API so they stay aligned
with the records being searched.

## What is implemented

- Region / district / collection-time / keyword search, all without a page reload
- Master–detail layout: choose a row, the detail panel updates in place
- Create, edit (partial update), delete, each with server error feedback
- Loading, empty and API-error states
- Responsive layout down to phone width
- Traditional Chinese names shown next to the English ones

## Known gaps (next iteration)

- The 4th bonus feature, a Google Map of the boxes, is not included yet
- Results are not paginated; the whole result set is rendered
- The interface is English only — `locationTC` is displayed but the labels are not translated,
  so an Angular i18n pipe is the natural next step