# Verified company facts (only these may be stated about Remax Forge)

Each fact is taken from the live site source. Add a new fact only with a source.

| Fact | Source |
|---|---|
| Company name: Remax Forge & Fittings | site-wide |
| Works / dispatch location: Mumbai, India | `ExportCityPage.jsx`, `AboutUs.jsx` |
| ISO 9001:2015 certified | `AboutUs.jsx:12`, `Certification.jsx` |
| Mill test certificates: EN 10204 3.1 (3.2 also listed) | `Certification.jsx:360` |
| Founded by Mr. Revaram Purohit; led today by Mr. Vikas Purohit | `AboutUs.jsx:35,38` |
| GST registered and MSME Udyam registered | `Certification.jsx:41-65` |
| Export documents: Certificate of Origin, commercial invoice, packing list, MTC, bill of lading | `ExportCityPage.jsx` FAQ |
| Inspection: hydrostatic testing, UT, PMI | `ExportCityPage.jsx` FAQ |
| Ex-stock dispatch 24–48 hours (owner's existing claim; confirmation pending) | `ExportCityPage.jsx` FAQ |
| Hardox plate: the Hardox plate we supply is made by SSAB and comes with SSAB's certificate (owner-confirmed 2026-12-24, in the words "We supply SSAB Hardox", answering "Do you supply genuine Hardox plate made by SSAB, with SSAB's certificate?") | `HardoxPlate.jsx`, `flange_faqs.json` |
| Hardox plate goes from Mumbai to Delhi NCR (Faridabad included) and ships to the UAE (owner chose "Write both pages" on 2026-12-24 after being told the pages only make sense if they deliver Hardox there; the UAE page is held until their Hardox supplier agrees) | `HardoxPlateDelhiNcr.jsx` (`HardoxPlateUae.jsx` is held, see PROGRESS.md) |
| Flange types, sizes, classes and materials: use only what the product pages in `src/assets/data/productsData.js`, `newFlangePagesData.js` and `materialsData.js` already state | data files |

## Do not state (unverified or in conflict)

- **Founding year:** the site says both "since 1995" (`AboutUs.jsx:12`) and "Established in
  2006" (`AboutUs.jsx:35`). See QUESTIONS.md.
- "45+ countries" (`AboutUs.jsx:12`): no supporting list. Don't repeat it.
- Sea transit days, MOQ, prices, stock tonnage, named customers or projects.
- Vendor approvals or registrations (Aramco, ADNOC, KOC, QatarEnergy, PDO, ...), PED, API 6A, NORSOK.
- SSAB dealer, distributor, "certified supplier" or Hardox Wearparts status: the owner has not said they have it, and
  SSAB forbids suggesting it when it isn't so. The Hardox fact above does not cover Strenx, Raex or AR plate.
- Any contact detail (CLAUDE.md contact gate).

- Quote turnaround (owner-confirmed 2026-11-27): written quote within 30 minutes of the form being submitted.
- Form incentive (requested 2026-11-27, test): free Amazon gift card on every qualified RFQ (product, grade, size, quantity; one per company). Funded by the requester if the owner does not. Card value not yet set.

## Writing about Hardox (SSAB's trademark rules, checked 2026-12-24)

- Use the name only for real SSAB plate. Never write "Hardox type", "Hardox-like" or "Hardox equivalent" about our plate.
- Follow it with what it is ("Hardox plate", "Hardox wear plate"). We supply plate, not "Hardox liners". Cutting is not confirmed by the owner, so do not offer it.
- Never list it as a flange or fitting material: no flange standard includes it.
- Keep the line "Hardox® is a trademark of the SSAB group of companies." on the Hardox pages.
- No Hardox or SSAB logo without SSAB's written permission.
- Source: https://www.ssab.com/en/brands-and-products/hardox/trademark
- SSAB says Hardox is only available from SSAB and the suppliers it has certified, names one distributor for India, and has
  web pages and adverts that misuse the name taken down (press release, 27 May 2025). Keep the purchase papers and SSAB certificates.
- Sizes, hardness, thickness and flatness limits live in one place, `frontend/src/assets/data/hardoxSizes.js` (checked 2026-12-24).
  Change them there: the sizes page, its checker, its table and its drawing all read from it.
- Those are the sizes SSAB makes. Never word them as our stock. The mill's order minimums (2.5, 3.5 and 4 tonnes of one size,
  a whole coil of sheet) are SSAB's rules, not our minimum order.
- **Not confirmed by the owner** (asked in the brief of 8 December 2026, "Buy Hardox Plates Online in India"): which grades we
  supply, sheet, round bar, cutting and how, minimum order, payment terms, how long a quote is valid, delivery to any pin code in
  India, plate numbers on the packing list, third-party inspection, whether the 30-minute quote holds at night and on Sundays, and
  SSAB dealer status. Don't state any of these about Hardox. Write "the quote will say if we can supply it". Confirmed since then:
  the plate is made by SSAB with SSAB's certificate, and it goes to Delhi NCR.
- The body builders on the Hardox 450 page (KH-Kipper, Joper, Fuhrmann) are SSAB's customers. Never suggest that they are ours.
- Yield strength and impact energy of Hardox 400 to 600 are typical values. SSAB guarantees hardness, thickness, flatness and
  bending. Only Hardox 500 Tuf has a guaranteed impact value.
- SSAB sells Hardox itself in the UAE (its own centre in Hamriyah Free Zone, Sharjah) and opened a centre of its own in the
  Mumbai area in March 2026 (https://www.ssab.com/en/news/2026/03/ssab-opens-new-steel-service-center-in-mumbai). Say that
  honestly where it helps the buyer. Never suggest we are part of SSAB, and never print SSAB's contact details.

## Writing about flanges for buyers in India (checked 2026-12-24 and 25)

- **IBR:** never say that we are IBR approved. Flanges and fittings on steam lines above 3.5 kg/cm2 need Form IV (Part D) of the Indian
  Boiler Regulations, 2026, called Form III-C before October 2026. Write both names. The quote will say if we can supply it.
- **EN 10204:** a 3.2 is signed by the maker's inspector and by the buyer's inspector or one named by official rules. A trader passes on the
  maker's certificate unchanged. Loose flanges are not normally pressure tested, so don't promise that test on a certificate.
- **A105:** for standard flanges heat treatment is compulsory only above Class 300. A105N has to be ordered for Class 150 and 300.
- **Class limits in ASME B16.5:** socket weld up to Class 1500 and NPS 3 (NPS 2-1/2 in Class 400, 900 and 1500), no slip-on and no socket weld in Class
  2500, threaded above Class 900 only up to NPS 2-1/2, Class 2500 up to NPS 12. The full list is in `data/pageGuides.js`.
- **Not confirmed by the owner:** studs, gaskets, RTJ rings, stub ends, alloy overlay, copper nickel, forged blanks, discs and rings. Write
  "quote if you can supply", never "we supply".
- **Plants and tender rules** may be named to help with specifications, never as our customers.
- **Weights** are worked out in `data/flangeWeight.js`. Never type one by hand.
- The quote form takes one file: Excel, PDF, Word, text, DWG, DXF, STEP or a photo, up to 3 MB (large photos are made smaller by the form).
  "Attach your list or drawing" is fine. Our phone numbers and email address appear in the thank-you message and in the footer after the form
  is sent.
