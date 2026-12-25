# Open questions for the site owner

The content is written without these claims until they're answered. Write an answer under
a question and the next daily run will use it.

1. **Founding year:** the About page says both "since 1995" and "Established in 2006". Which is correct?
2. **Transit times:** the town pages say "sea transit approximately 14–28 days" for every
   country, including the USA and Mexico. What are the real typical transit times per region
   (GCC, Europe, Americas, Africa, South-East Asia)?
3. **Ex-stock dispatch:** is "24–48 hours" still accurate, and for which items or sizes?
4. **MOQ:** is there a minimum order quantity or value for export orders?
5. **Export track record:** which countries have you actually shipped flanges to? Can past
   projects or industries be named (without client names)?
6. **Approvals:** do you hold any end-user vendor approvals (Aramco, ADNOC, KOC, QatarEnergy,
   PDO), PED or other third-party certifications? They won't be claimed unless you confirm.
7. **Duplicate country page:** `/export/usa/` and `/export/united-states/` target the same
   searches. Can `/export/usa/` be redirected (301) to `/export/united-states/`? Until you
   decide, both stay and are written differently.
8. **Incoterms:** which do you offer (EXW, FOB Nhava Sheva, CIF, DAP)?
9. **"Get Quote in 30 Min":** the navbar and several pages promise a quote within 30
   minutes, and the flange pages said "standard orders dispatched in 7–14 days". Are both
   accurate? I removed them from the pages I rewrote and left the navbar button as it is.
10. **Coatings and stub ends:** do you supply coated (galvanised or epoxy) flanges, and stub
    ends, or only bare forged flanges? The pages currently say "state it in the RFQ and the
    quotation confirms it".
11. **US exports and duties:** have you shipped flanges to the USA, and do you have a company-specific
    AD/CVD rate or entry history? The US pages tell buyers to check the rate with their broker.
12. **ThomasNet:** the old `/export/usa/` page said "ThomasNet Listed Manufacturer". Is there a real
    listing? It was removed until confirmed.
13. **Regional standards:** can you make flanges to KS B 1503 (Korea) and SANS 1123 (South Africa)
    tables, and supply EN grades such as P250GH and 1.4404 with PED documentation? The pages say
    "quoted against your specification" and claim neither.
14. **Letters of credit:** can export documents be prepared to match a buyer's LC (Bangladesh,
    Nigeria)? The pages say only that we supply the MTC and shipping documents.
15. **Classification societies:** can you arrange KR, ABS, DNV or Lloyd's Register witnessing? The
    Korea page says "we confirm in the quotation what can be arranged".
16. **Removed sales claims (GSC fix, 2026-11-14):** these were removed site-wide because FACTS.md
    can't support them. Confirm any you want back, with evidence:
    - "Get a quote in 30 min" / "30-min quote" / "Price within 30 minutes" / "Same-day quote"
      (navbar, floating button, trust bar, about 150 metas and pages)
    - "same-day / next-day dispatch" FAQs on flange pages
    - "Exporting to 45+ countries" / "45+ exports" (metas). The "45+ Countries Exported" stat
      counters on hub pages are still live and need the same decision.
    - "Trusted by ONGC & L&T" (home meta). The client logos (ONGC and others) on hub pages are
      still live: are these real customers you may name?
    - "~N-day delivery ex-Mumbai" (264 Indian city metas) and the "~N-day delivery via NH..."
      text on market-area pages, which is still live
    - "alloy, duplex and NACE-tested lots typically 7–14 days" (oil & gas page)
17. **/certification/ meta** claimed IBR approval, PED 2014/68/EU and TUV/SGS/DNV certifications.
    It now lists only ISO 9001:2015, GST, Udyam and EN 10204 MTCs. Do you hold IBR or PED
    approval? Is "IBR Approved Pipe Fittings Guide" accurate?
    *Day 17 (2026-12-20):* older FAQs written before this programme still say yes to IBR and are live on
    /products/flanges/weld-neck-flange/ ("IBR approved weld neck flanges", Form IIIC), /products/pipes/alloy-steel-pipes/
    (P91 with IBR-approved certificates), /product-details/boiler-quality-plate/ (IBR-approved test reports),
    /products/forged-fittings/ and /buttweld-fittings-exporter-india/ (IBR certificate in the document list; the second
    also names PED). Left unchanged. Confirm IBR, or they can say "state IBR on the RFQ; the quote confirms the documents".
18. **Cannibalization, redirect suggestion only (not done):** `/export/singapore/singapore/`
    competes with `/export/singapore/` for "flange supplier singapore" and ranks far lower.
    Could it be 301-redirected to `/export/singapore/`? Until you decide, the city page title now
    targets "Singapore city" delivery and links to the hub. Also check why `/export/singapore`
    (no trailing slash) is still getting impressions.
19. **City page template (all 132 Indian city pages):** `CityPage.jsx` still shows "Dispatch Schedule:
    24–48 Hours (Ex-Stock Items)", "Custom Forgings Lead Time: 7–15 Working Days" and a "We export
    to 45+ countries ... held in stock" card. FACTS.md has no evidence for 7–15 days or 45+ countries,
    and 24–48 h is pending (Q3). Can these rows be replaced with "stated on your written quote"? They
    were left as they are because they are shared template text.
    The same template data (`marketAreaData.js`) also says "road freight ≈ N days to <city>" on 98
    city pages and "Packing: (seaworthy) crates or pallets with rust-preventive coating" on all 132,
    and each page shows a "Seaworthy Packing" card. Some India strategy pages (`cityStrategyData.js`)
    describe packing in detail (rust-preventive grease or varnish, plastic face protectors,
    moisture-barrier film, VCI wrapping, treated wooden crates). None of this is confirmed. Confirm
    the road transit times and your standard packing, or allow these lines to say "stated on your
    written quote", as the export town pages now do (Q34). Left unchanged until you answer.
20. **Removed from the 20 improved city pages (2026-11-14):** the "We keep MOQs low ... roughly 100 pieces
    or 500 kg per grade" FAQ (see Q4), "Documentation is aligned to operator vendor-approval formats"
    (Dibrugarh, see Q6), "100% PMI is standard on alloy and stainless", "grades held in stock", and the
    industrial areas that could not be verified (e.g. Richhai in Jabalpur, Gaya BIADA area). Confirm any
    you want back, with evidence. The other 112 city pages still carry the MOQ and "~N-day" text.
    *Day 17:* /itanagar/ also says "No minimum order value; freight is quoted at actual cost" (older text). Left until Q4 is answered.
21. **Vendor status:** the new city FAQs say plainly that we are not an approved vendor for NHPC, NEEPCO,
    Oil India, SAIL, the ordnance factories or Milkfed, and that orders come through contractors. If you
    hold any of these registrations, tell us and the FAQs will be updated.
22. **Galvanised finish, IS 6392 and wall/puddle flanges:** the product pages don't say whether we supply
    hot-dip galvanised flanges, flanges to IS 6392, or wall/puddle flanges. The 13 new city pages
    (Nagaland, Tripura, Assam, Meghalaya, Bihar, Mizoram) only say "the quote will state the finish we can
    offer" or "we will confirm on the quote". Some of the first 20 city pages still say "galvanised ... on
    request" (e.g. /gaya/ grades row). Confirm which of these we supply.
23. **More vendor status:** the new FAQs also say we are not a registered vendor of ONGC, OTPC, TSECL or
    MePGCL (as well as NEEPCO), and that supply goes through contractors. Tell us if this is wrong.
24. **Qatar towns without a verifiable source (Day 3):** /export/qatar/shagra/ and /export/qatar/al-jeryan/ have no Wikipedia article and no other source was found, so they were left unchanged (still thin). Is there a correct spelling or a source for these places, or should they be dropped from the town list? *Update 2026-11-20:* Shagra is now sourced (Wikipedia "Shagra, Qatar") and done. Al Jeryan is still open: the search returns Jeryan Nejaima and Jeryan Jenaihat, and it is not clear which one the page means. Please confirm.
25. **Qatar "standards" field:** the town data said "ASME B16.5 + QatarEnergy specs", which reads like a vendor approval. On the 38 Day 3 pages it now says "ASME B16.5 / B16.47". Confirm whether to change it on the other 81 Qatar town pages too (planned for Days 4–5).
26. **Socket weld fittings pages:** the 8 pages under /products/socket-weld-fittings/ (bushing, cap, coupling, cross, lateral-tee, reducer-insert, tee, union) score 222–247 unique words, just under the bar. They are outside this flanges-only programme. Should they be added?
27. **/export/uae/ and /export/united-arab-emirates/:** two country pages for the same country (scores 182 and 104). Day 16 will make their text different, but they compete for the same searches. Should one redirect to the other? URLs are not changed without your answer.

28. **Qatar town sources missing:** bani-hajer (the English Wikipedia article is about the tribe, not the Al Rayyan district), new-salata and al-souq (no article found) and al-mearad (fetch rate-limited). These 4 pages are not written yet and are moved to Day 13 catch-up. A municipal or census source would help (2026-11-21).

29. **Flange dimension table data (flange_dimensions.json):** the slip-on Class 150 table on the product pages lists hub OD 35 mm for NPS 1/2. Published ASME B16.5 tables give about 1.19 in (30 mm). The other columns were not checked row by row. Can you send the source these tables came from, or should they be checked against B16.5 and corrected?
30. **Brochure and exit-intent forms:** they only push a dataLayer event to GTM-RF2026X, and that container has no tags. So they count as neither an Ads conversion nor a GA4 lead. Should they count as leads like the 3 quote forms? And is the GTM container meant to be empty? Removing it would save about 88 KB of script. *Update 2026-12-25:* the site now has one shared form. The exit form counts as a lead like every quote form; a brochure download is counted on its own (`brochure_download`), not as a lead. Still open: the empty GTM container.

- Do we make orifice flanges (ASME B16.36, with pressure taps and jack screws)? Buyers search for them, but no product page lists them. If yes, an orifice flange page can be added.
- 2026-12-04: Nu'ayjah and Bu Samra (Qatar) have no Wikipedia article and no other source checked. Is there local information (zone, landmarks, projects) for these two towns, or should their pages stay as they are?

31. **Thin Saudi town sources (Day 6):** Al-Oyoon has no Wikipedia article of its own (its page uses Al-Ahsa Governorate facts) and the Ghawiyah article is very short. Is there local information (projects, industrial areas, utilities) for these two towns?
32. **Hajrah location (Day 6):** the Wikipedia article gives a 150 km distance that does not match its mapped location, so the page gives no distance. Confirm where the town is if you know it.
33. **Duba port (Day 6):** no source confirms a container service into Duba, so the page quotes via Yanbu or Jeddah. Tell us if you have shipped flanges into Duba directly.
34. **Finishes and packing on town pages (Day 6 fix):** 35 programme town pages (Saudi Arabia and Qatar) said we supply galvanised, painted or coated flanges, or described packing we have not confirmed (seaworthy wooden cases, covers on raised faces and RTJ grooves, rust preventive, case-weight marking). They now say "state it on the RFQ; the quote confirms what we can offer", as in Q10/Q22. Lines that began "Orders are..." (an order history we cannot show) now describe the work instead. Confirm which finishes and packing you supply and the pages can say so. A second sweep the same day rewrote 45 more lines on 30 town pages in Saudi Arabia, Qatar and the UAE (case marking, labelling, packing per site or job) as RFQ requests. Pages still say each flange is marked with grade, size, class and heat number: confirm this matches your marking.
35. **Raghbah and Al Mawain (Day 7):** no Wikipedia article was found for Raghbah, and "Al Mawain" could not be matched to one (the nearest title, Al Muwayh in Makkah Province, does not mention the name). Both pages carry no local facts and quote the port "confirmed with your quote". Tell us where these towns are (province or a nearby city) and the pages can get a local section and a port distance.
36. **Lihyan and Gerrha (Day 7):** both are ancient names (the Lihyan kingdom around today's Al-Ula, and the trading city Gerrha in today's Al-Ahsa). The pages say so and quote via Yanbu and Dammam. Confirm you want to keep these URLs, or redirect them to Al-Ula and Al-Ahsa pages.
37. **Al Qadeeh, Al-Omran and Al-Saih (Day 8):** no Wikipedia article was found for Al Qadeeh, so its page has no local facts and quotes "the Saudi port that suits the site address". Al-Omran and Al-Saih have no article of their own (they redirect to Al-Ahsa Governorate and Al-Kharj), so their pages use governorate facts. Where is Al Qadeeh, and are these the places you meant?
38. **Mudhaireb, Raysut and Khasab (Day 9, Oman):** no Wikipedia article was found for Mudhaireb (it is not Al-Mudhaibi, which has its own page at /export/oman/mudhaybi/), so its page has no local facts and quotes "the Omani port that suits the site address". Tell us which town is meant. Raysut's Wikipedia article is a stub, so its page leans on the Port of Salalah article. Khasab (Musandam) is cut off from the rest of Oman by UAE territory; its page says the route is confirmed with the quote. Which route do you ship Musandam orders by? Also: Oman pages name SOHAR Port and Freezone and the Port of Salalah as the cargo ports, because Port Sultan Qaboos in Muttrah moved its cargo to Sohar in 2014. Confirm these are the ports you quote to.
39. **Bahrain (Day 10):** every page quotes Khalifa Bin Salman Port at Hidd (opened 2009, handles most of Bahrain's cargo per Wikipedia). The Mina Salman article still calls itself the primary cargo port, so please confirm which port you quote to. Also unverified, so left out of the pages: Gudaibiya has no coordinates (its port line is written by hand), Jurdab's governorate conflicts between articles (page says "south of Manama, beside Isa Town"), Jidhafs is now Capital Governorate per the article text (infobox says Northern), and Al-Malikiyah is the Bahrain village Malkiya (the Wikipedia "Al-Malikiyah" is a Syrian city). The national oil company is not named anywhere.
40. **Kuwait (Day 11):** every page quotes Shuwaikh Port (Wikipedia: Kuwait's most important commercial port) with a straight-line distance. Shuaiba Port on the Ahmadi coast has no Wikipedia article to cite, so the southern towns (Fahaheel, Mangaf, Mahboula, Abu Halifa, Al Khiran, Al Nuwaiseeb) do not mention it. Which port do you actually ship Kuwait orders to? Al Khiran has no article of its own (facts come from Sabah Al Ahmad Sea City) and no stated coordinates; Mahboula's coordinates come from the Arabic article; Fintas is placed in Ahmadi or Mubarak Al-Kabeer depending on the source; the Nuwaiseeb border crossing was not verified and is not mentioned. The national oil companies are not named.
41. **Day 12 (44 towns in 12 countries):** PLAN.md says "remaining 41" but its per-country counts add up to 44, so all 44 were done. Each page names the town's own port (or the nearest port plus road, rail or barge for inland towns such as Mannheim, Monterrey, Mexico City, Johannesburg, Secunda, Hanoi, Dhaka and Narayanganj) and a main airport. Port and airport names for Bremen, Senai, King Shaka, Sepinggan, Incheon, Çukurova, Cat Bi, Tanjung Perak, Tanjung Priok, Tanjung Pelepas, Alsancak, Mersin, Chittagong, Apapa/Lekki, Warri, Onne, Rotterdam, Amsterdam and Singapore come from the Wikipedia articles; the other airport names, and Cái Mép for Vung Tau, are general knowledge and were not checked against a source. Please confirm the ports you actually quote to. Several articles were read partly from a summary, so figures that conflicted between text and infobox were left out. No company names are used (national oil companies, refiners, carmakers, shipyards); EN 1092-1 is not mentioned on the German or Dutch pages.
42. **Day 15 (40 extra towns: Qatar 31, United States 5, Oman 2, Kuwait 1, Turkey 1):** Facts come from the English Wikipedia articles listed in each page's sources (fetched 2026-12-18); Qatar pages name Hamad Port and Hamad International Airport. Please check: (a) **Al Madina A'Zarqa (Blue City)** was a planned city that came close to liquidation in 2010 and was bought by Oman's sovereign wealth fund and closed down in 2012; the page says so plainly. Keep it, redirect it to a nearby live town page (e.g. Barka), or set it to noindex? (b) **Khor Al Adaid** had 7 residents in 2015 (Zone 98); is a page for it useful to you? (c) **New Fereej Al Khulaifat** has no article of its own; its page uses the Zone 56 listing and Al Rayyan municipality figures only. (d) **Al Thumama (Al Wakrah)** uses the same article as the existing al-thumama Doha page (the district straddles both municipalities), so the two pages share their facts but not their wording. (e) **Jalan Bani Bu Hassan** has no coordinates in its article, so its port line is the generic Oman one. The US (Chicago, Corpus Christi, New Orleans, Pittsburgh, Tulsa) and Kocaeli port lines are written by hand from those articles; Pittsburgh has no airport line. (f) Keywords for the US and Kocaeli pages come from the city field ("chicago, il", "kocaeli (gebze)"). (g) Every unused ASME B16.5 size/class combination for the generated FAQs is nearly used up (14 dimension and 70 rating combinations left), so several Qatar building pages carry Class 900–2500 FAQs. Day 16 will need another FAQ type or must reuse combinations. (h) Found while checking, not changed (outside the Day 15 batch): qatar/abu-hamour mentions NODCO as a QatarEnergy subsidiary; the Istanbul FAQ and the Duisburg page mention packing-list details; the Doha page uses "spectacle blinds" and "Series A/B"; 19 older rating FAQs read "an duplex F51". These break the house rules and should be fixed on Day 17 unless you say otherwise. *Fixed on Day 17 (2026-12-20):* abu-hamour now says only "It has a refined petroleum products depot" (NODCO and QatarEnergy removed); the Istanbul FAQ and the Duisburg paragraph ask buyers to state packing and labelling on the RFQ instead of describing it; "an duplex" is now "a duplex" in the 19 FAQs. Kept: "spectacle blinds" (Spectacle Blind Flange is in productsData.js) and "B16.47 Series A/B" (used on the site's own flange and standards pages).
43. **Day 16 (11 Gulf towns, 4 Gulf hubs):** (a) **Sabt Al Alaya:** the page follows Saudipedia and the census tables (seat of Balqarn Governorate, Aseer), but Wikipedia lists it under Al Bahah; it has no verified coordinates, so no straight-line port distance is given, and sources disagree on the distance to Abha Airport (the page says 242 km). Please confirm. (b) **Jabal Umm al Ru'us** is a hill near Dhahran (GeoNames), not a town; its page says so and ships to King Abdulaziz Port in Dammam. Keep it? (c) **Al-Gwei'iyyah** facts come from Saudipedia (Al-Quway'iyah Governorate), and **As Sulayyil**'s 2022 population differs between sources (35,271 and 35,572), so the page says "roughly 35,000". (d) **/export/uae/ and /export/united-arab-emirates/** are now told apart the way /export/usa/ and /export/united-states/ were: united-arab-emirates is the supplier hub (ports, sectors, grades) and uae is the guide to importing from India (CEPA, HS 7307, documents, inspection, free zone or mainland). Q27 (keep both or merge) stays open. The old ExportUAE.jsx copy broke house rules (Hardox, "3-7 days" transit, a named national oil company, spectacle blinds, an inspection agency) and was replaced. (e) The GCC common external tariff rate was not verified, so no duty rate is quoted anywhere. (f) Found while checking, not changed (outside the Day 16 batch), to fix on Day 17 unless you say otherwise: the Kuwait hub names the national oil companies and mentions spectacle blinds; one older Bahrain town page names a shipyard company; the sheet4MetaData /certificates row mentions PED and vendor approvals. *Fixed on Day 17 (2026-12-20):* the Kuwait hub no longer names KNPC, KOC or KIPIC (refineries are named by place; the vendor FAQs say "Kuwaiti end user"), and "spacers" was removed from its FAQ and table (not in the product data; spectacle blinds stay); the Al Hidd page says "a ship repair dry dock"; the /certification, /certificates/ and /certificates meta rows now match /certification/ (ISO 9001:2015, GST, Udyam, EN 10204 MTCs, no IBR/PED/TUV). Also changed, beyond this list: the Al Ahmadi town page (Owner 24 batch) named KNPC and KOC; one sentence now says "the head offices of Kuwait's state oil companies".

44. **Hardox (2026-12-24):** which grades do you supply, do you cut plate, and is there a minimum order? Also open: payment terms, how long a quote is valid, delivery to any pin code in India, plate numbers on the packing list, third-party inspection, the 30-minute quote at night and on Sundays, Hardox sheet and round bar, and whether SSAB has certified you. None of it is on the pages.
45. **IBR (see also 17):** the Indian Boiler Regulations, 2026 replaced Form III-C with Form IV (Part D). The maker and an inspecting authority sign it during manufacture. Can you supply flanges with it, and through which authority? The pages say "write IBR on your enquiry, the quote will say if we can supply it".
46. **What goes with a flange:** do you supply studs and nuts, gaskets, RTJ rings, stub ends (see also 10), alloy overlay, copper nickel flanges, forged blanks, discs and rings? Buyers ask for complete sets. The pages only say "quote if you can supply".
47. **"Spec sheet" popup on computers (see also 30):** it has a file box, but only the file's name is sent, and then it says "Spec Sheet Received!". A buyer may think that you have the drawing. Shall it say "please send the drawing by email", or shall the file box go? *Resolved 2026-12-25:* the file now really goes with the enquiry (one file, up to 3 MB), and if it does not get through, the buyer and you are both told.
48. **Small Indian town pages:** 20 of the 132 Indian city pages now have their own content. Many of the others are nearly the same page with another town's name, which Google can treat as doorway pages. Options: rewrite more of them in groups of 20, or point the smallest towns to their State page. Nothing was removed.
49. **Video of the spectacle blind:** someone who does this job on site should look at the six steps once.
50. **Your own photos:** the home page still uses two stock photos from another website (Unsplash). Photos of your works, of a stamped flange, of a packed crate and of the SSAB stamp on a Hardox plate would show buyers that you are real. No phone number or email address may be visible in them. The picture on /products/buttweld-fittings/90-elbow/ shows an elbow with a thread inside, not a butt weld elbow: a buyer who knows fittings will see that.
51. **When the quote popup opens on computers:** it still opens after 1 second, as you decided on 27 November. The visitor has seen nothing of the page by then, and once closed it never opens by itself again. Shall we test 7 seconds for a month and compare? The new counts (opened, started, sent, closed) make that possible.
52. **Catalogue (PDF):** the file has 8 picture pages, 10 MB, with dimension tables only for ASME B16.5 Class 150 and 300 flanges and for BS 10 Tables D, E, F and H. The website promised a catalogue for each flange type, up to Class 900, with weight charts. Those promises are gone (2026-12-25). Three things to decide: (a) The PDF itself makes claims that the website does not make, because nobody has confirmed them (more than 30 years, 90 countries, more than 130 certifications, the PED mark). Are they true? If not, the PDF needs a new version. (b) It lists orifice flanges, paddle blanks and spacers, stub ends, fasteners, copper nickel and IBR pipes. Do you supply these (see also 45 and 46)? (c) A smaller file would open faster on a phone.
53. **Privacy page:** the site has none, and the form only says "Your details stay private." India's Digital Personal Data Protection Rules, 2025 ask everyone who collects personal data for a clear notice; that part starts in May 2027 (https://www.barandbench.com/law-firms/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025). A short page with a link under the form would also answer a buyer who asks what happens to the details. To write it I need to know who reads the enquiries, how long you keep them and whether you pass them on to anyone.
