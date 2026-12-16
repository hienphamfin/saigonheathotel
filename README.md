# Saigon Heat Hotel

A responsive, English-language hotel website built with plain HTML, CSS, and JavaScript. It includes two branch profiles, branch-specific room discovery, an animated mascot, and an accessible photo lightbox.

The visual system carries a warm ivory-and-sand palette across the page, with a logo-orange contact finale. A white-to-orange mascot intro plays on every page load before the hero reveal. Refined numbered branch tabs switch the overview and finite curved room carousel; selecting a room photo opens its branch-specific gallery. The closing Locations / Contact section lists both branches' verified contact details and map links alongside shared social and booking destinations.

## Run locally

From the project directory, start a static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

Optimized hotel and room photographs, the original hotel logo, mascot artwork, and local Zalo, Facebook, Google Maps, Booking.com, and Agoda brand assets are stored in `public/assets`. The Google Maps mark is the supplied Downloads image (`google-maps-logo.webp`); the Agoda logo was downloaded from Agoda's official CDN, and the Booking.com mark uses its Simple Icons brand icon. The hero opens on `gallery-detail.jpg`, a hotel photo of peach flowers and the Sai Gon Heat Hotel plaque. Curated 2026 room photographs came from the branch-named SGHH 1 and SGHH 2 folders in Downloads; each room collection uses images from its matching branch and room-type folder.

## Information to confirm

- The supplied rate sheets omit branch names. Their page-specific room categories match the room-type folders in the separate SGHH 1 and SGHH 2 photo collections; this assignment is inferred from the supplied photo collections.
- Room prices show the supplied first-two-hours, additional-hour, overnight-after-22:00, and day-and-night rates. The sheets state rates include VAT and service charge, and late check-out after 18:00 is charged at 100% of the room rate.
- Maximum occupancy, bed configurations, amenities, opening hours, and an email address were not verified. Unconfirmed details are omitted from the visitor-facing page.
- The booking menu follows the selected branch's Zalo contact and uses the hotel's official Facebook page. Hotel 2's Beacons profile links a separate Zalo number (0976 213 657); the main profile links to 0981 223 657. Only one shared Facebook page is present in the supplied project data, so it is listed once rather than assigned to either branch.
- Hotel 1's address includes Khu phố 3 as shown in its map listing. Hotel 2's address is 63/15 Đường số 19, An Khánh, Hồ Chí Minh 71109, Vietnam.

Branch addresses, map links, phone numbers, social links, and published room rates were checked against the supplied rate sheets and the linked Google Maps / social profiles. Booking.com and Agoda links are from the hotel's Beacons profile.
