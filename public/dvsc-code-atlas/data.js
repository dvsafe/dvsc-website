const REGIONS={
  "Northeast": "CT ME MA NH RI VT NJ NY PA",
  "Southeast": "AL AR FL GA KY LA MS NC SC TN VA WV",
  "Mid-Atlantic": "DE MD DC",
  "Midwest": "IL IN IA KS MI MN MO NE ND OH SD WI",
  "Southwest": "AZ NM OK TX",
  "West": "AK CA CO HI ID MT NV OR UT WA WY"
};
const STATES={
  "AL": {
    "name": "Alabama",
    "region": "Southeast",
    "links": [
      {
        "label": "Residential code authority and rules",
        "url": "https://hblb.alabama.gov/administrative-rules-and-regulations/"
      },
      {
        "label": "DCM adopted codes and scope",
        "url": "https://dcm.alabama.gov/bldg_code.aspx"
      },
      {
        "label": "Residential code framework beginning January 2027",
        "url": "https://alison.legislature.state.al.us/code-of-alabama?section=34-14A-12.1"
      }
    ],
    "edition": "Residential: local adoption; DCM projects: 2021 IMC with amendments",
    "note": "Check the city or county residential code. Alabama DCM’s code is limited to its listed project types and does not govern ordinary residential property. HBLB applies 2015 IRC in investigations where no local residential code exists; the residential code framework changes beginning January 1, 2027.",
    "checked": "November 30, 2026"
  },
  "AK": {
    "name": "Alaska",
    "region": "West",
    "links": [
      {
        "label": "Alaska adopted codes and amendments (13 AAC 50–55)",
        "url": "https://dps.alaska.gov/wp-content/uploads/2026/05/13-AAC-50-to-13-AAC-55-Fire-Prevention_effective-10-28-2022.pdf"
      },
      {
        "label": "State scope and local review authorities",
        "url": "https://dps.alaska.gov/fire/plan-review/"
      }
    ],
    "edition": "2021 IMC with Alaska amendments; residential code depends on local jurisdiction",
    "note": "Alaska Fire and Life Safety publishes 13 AAC 50, including the 2021 IMC. Its state plan-review program exempts residential housing of three units or fewer. Do not treat this as a universal statewide IRC for houses; local requirements must be checked.",
    "checked": "November 6, 2026"
  },
  "AZ": {
    "name": "Arizona",
    "region": "Southwest",
    "links": [
      {
        "label": "Municipal code adoption authority",
        "url": "https://www.azleg.gov/ars/9/00802.htm"
      },
      {
        "label": "County code adoption authority",
        "url": "https://www.azleg.gov/ars/11/00861.htm"
      }
    ],
    "edition": "Local adoption — no single residential/mechanical edition",
    "note": "Cities, towns and counties select building codes and amendments. An address-level jurisdiction check is needed before selecting an IRC or mechanical edition. State manufactured-housing rules have a separate scope.",
    "checked": "November 6, 2026"
  },
  "AR": {
    "name": "Arkansas",
    "region": "Southeast",
    "links": [
      {
        "label": "Arkansas residential code—ICC",
        "url": "https://codes-conv.iccsafe.org/content/ARFPCVIIIR2021P1"
      },
      {
        "label": "Arkansas HVACR codes",
        "url": "https://labor.arkansas.gov/labor/code-enforcement/hvac-r/"
      },
      {
        "label": "Adopted Fire Prevention Code rules · ICC publisher",
        "url": "https://codes.iccsafe.org/content/ARFPCVIF2021P1/state-of-arkansas-arkansas-fire-prevention-code-rules-2021-edition"
      }
    ],
    "edition": "2021 Arkansas Fire Prevention Code, Volume III—Residential; 2021 IMC",
    "note": "The residential volume took effect January 1, 2023. The HVACR program lists the 2021 International Mechanical Code effective July 1, 2022. Read Arkansas amendments with the model code.",
    "checked": "November 30, 2026"
  },
  "CA": {
    "name": "California",
    "region": "West",
    "links": [
      {
        "label": "California codebooks, errata and supplements",
        "url": "https://www.dgs.ca.gov/BSC/Codes"
      },
      {
        "label": "State housing building standards",
        "url": "https://www.hcd.ca.gov/building-standards/shl/approved-building-standards"
      },
      {
        "label": "Code scope and local amendments explained",
        "url": "https://www.dgs.ca.gov/BSC/Resources/Page-Content/Building-Standards-Commission-Resources-List-Folder/Frequently-Asked-Questions"
      }
    ],
    "edition": "2025 California Residential Code and California Mechanical Code; effective January 1, 2026",
    "note": "Title 24 Part 2.5 is the California Residential Code; Part 4 is the California Mechanical Code. California does not adopt the IRC mechanical chapters into its Residential Code. Use Part 4 and applicable state and local amendments for mechanical requirements.",
    "checked": "November 6, 2026"
  },
  "CO": {
    "name": "Colorado",
    "region": "West",
    "links": [
      {
        "label": "State Buildings Program codes (state projects)",
        "url": "https://osa.colorado.gov/state-buildings/building-codes"
      },
      {
        "label": "Division of Housing 2026 code update (program scope)",
        "url": "https://content.govdelivery.com/bulletins/gd/CODOLA-421cb72?wgt_ref=CODOLA_WIDGET_26"
      },
      {
        "label": "Example local adopted codes: Jefferson County",
        "url": "https://www.jeffco.us/2055/Adopted-Building-Codes"
      }
    ],
    "edition": "Residential and mechanical editions vary by local jurisdiction",
    "note": "Ordinary site-built residential and mechanical codes are primarily adopted locally. State Buildings Program and Division of Housing codes apply to their specified projects, not automatically every home. The Division of Housing’s factory-built structures program adopted 2024 codes under rules effective July 1, 2026; consult that program for transition provisions.",
    "checked": "November 6, 2026"
  },
  "CT": {
    "name": "Connecticut",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://portal.ct.gov/en/das/office-of-state-building-inspector/connecticut-state-building-code/regulations"
      },
      {
        "label": "Next-code adoption and transition notices",
        "url": "https://portal.ct.gov/DAS/Office-of-State-Building-Inspector/Building-and-Fire-Code-Adoption-Process"
      }
    ],
    "edition": "2022 Connecticut State Building Code",
    "note": "Based on the 2021 IRC and IMC; applies to permit applications from October 1, 2022. The state reports a delay to the proposed 2026 replacement; check its adoption notices before filing.",
    "checked": "November 6, 2026"
  },
  "DE": {
    "name": "Delaware",
    "region": "Mid-Atlantic",
    "links": [
      {
        "label": "State HVACR rules",
        "url": "https://regulations.delaware.gov/AdminCode/title24/1800.shtml"
      },
      {
        "label": "State HVACR adoption authority",
        "url": "https://www.delcode.delaware.gov/title24/c018/sc01/index.html"
      },
      {
        "label": "Example: New Castle County adopted codes",
        "url": "https://www.newcastlede.gov/229/County-Laws-Code"
      },
      {
        "label": "State HVACR adoption text · Official March 2025 register",
        "url": "https://archive.regulations.delaware.gov/register/march2025/final/28%20DE%20Reg%20679%2003-01-25.htm"
      }
    ],
    "edition": "Residential: local editions; state HVACR rule names 2015 IMC",
    "note": "Start with the local building department for the residential code and applicable mechanical edition. The state board’s published rule names 2015 IMC, while some localities have newer codes; these must not be presented as one uniform statewide edition.",
    "checked": "November 6, 2026"
  },
  "DC": {
    "name": "Washington, DC",
    "region": "Mid-Atlantic",
    "edition": "2017 District of Columbia Construction Codes",
    "note": "Based on the 2015 model codes with District amendments; effective May 29, 2020. Read the model codes with DCMR Title 12 and later amendments: the District warns that integrated reference editions may not include subsequent amendments.",
    "checked": "November 6, 2026",
    "links": [
      {
        "label": "DC residential & mechanical codes and amendments",
        "url": "https://dob.dc.gov/page/2017-dc-construction-codes-0"
      },
      {
        "label": "Current construction code resources",
        "url": "https://dob.dc.gov/page/dc-construction-codes"
      }
    ]
  },
  "FL": {
    "name": "Florida",
    "region": "Southeast",
    "links": [
      {
        "label": "Florida Building Code / official resources",
        "url": "https://floridabuilding.org/c/default.aspx?menu=Building_Codes"
      }
    ],
    "edition": "2023 Florida Building Code, 8th Edition",
    "note": "Florida publishes its own Residential and Mechanical volumes. The 8th Edition (2023) took effect December 31, 2023. The next edition is under development; use the state portal for adoption and transition updates.",
    "checked": "November 6, 2026"
  },
  "GA": {
    "name": "Georgia",
    "region": "Southeast",
    "links": [
      {
        "label": "Current mandatory codes",
        "url": "https://dca.georgia.gov/community-assistance/construction-codes/current-state-minimum-codes-construction"
      },
      {
        "label": "Residential amendments",
        "url": "https://dca.georgia.gov/document/document/irc-2026-amendment-packet-2024-edition/download"
      },
      {
        "label": "Mechanical amendments",
        "url": "https://dca.georgia.gov/document/document/imc-2026-amendment-packet-2024-editionpdf/download"
      },
      {
        "label": "Codified state adoption rules · see 110-11-1-.25 and -.27",
        "url": "https://rules.sos.ga.gov/gac/110-11-1"
      }
    ],
    "edition": "2024 IRC / IMC with 2026 Georgia amendments",
    "note": "The Secretary of State’s published rules and DCA’s current code list adopt the 2024 IRC and IMC with Georgia amendments effective January 1, 2026. Read the state amendments with the model codes and confirm any local administrative requirements with the enforcing department.",
    "checked": "November 6, 2026"
  },
  "HI": {
    "name": "Hawaii",
    "region": "West",
    "links": [
      {
        "label": "Hawaii current state codes and adoption notices",
        "url": "https://ags.hawaii.gov/bcc/building-code-rules/"
      },
      {
        "label": "State Residential Code amendments (2018 IRC)",
        "url": "https://ags.hawaii.gov/bcc/files/2021/09/2018StateResidentialCode_20201117rev1.pdf"
      }
    ],
    "edition": "State Residential Code based on 2018 IRC; county mechanical requirements vary",
    "note": "The State Building Code Council lists the 2018 IRC-based State Residential Code. Its current code index does not list a standalone statewide mechanical code. Counties may amend and adopt codes; the state index also describes emergency suspensions affecting adoption deadlines. Confirm the county's adopted code for the project.",
    "checked": "November 6, 2026"
  },
  "ID": {
    "name": "Idaho",
    "region": "West",
    "links": [
      {
        "label": "Idaho official adopted-code list",
        "url": "https://dopl.idaho.gov/wp-content/uploads/2025/06/2025-Updated-Idaho-Adopted-Codes.pdf"
      },
      {
        "label": "HVAC code information",
        "url": "https://dopl.idaho.gov/hvac/hvac-faqs/"
      },
      {
        "label": "Building rules and amendments",
        "url": "https://adminrules.idaho.gov/rules/current/24/243930.pdf"
      },
      {
        "label": "HVAC rules and amendments",
        "url": "https://adminrules.idaho.gov/rules/current/24/243970.pdf"
      }
    ],
    "edition": "2018 IRC-based Idaho Residential Code; 2018 IMC and IRC Parts V–VI",
    "note": "Idaho calls its amended building portions of the 2018 IRC the Idaho Residential Code (2020 Edition). The 2020 label identifies the amendment session, not a 2020 model IRC. Mechanical adoption separately includes the 2018 IMC and IRC Parts V and VI.",
    "checked": "November 6, 2026"
  },
  "IL": {
    "name": "Illinois",
    "region": "Midwest",
    "links": [
      {
        "label": "Illinois building codes and regulations",
        "url": "https://cdb.illinois.gov/business/codes/buildingcodesregulations.html"
      },
      {
        "label": "Illinois Code Directory",
        "url": "https://illinois-code-directory.powerappsportals.us/"
      },
      {
        "label": "State code guidance and FAQ",
        "url": "https://cdb.illinois.gov/business/codes/illinois-codes-faq.html"
      }
    ],
    "edition": "Local edition varies; statewide minimum framework effective January 1, 2025",
    "note": "Illinois distinguishes jurisdictions with compliant adopted codes from non-building-code jurisdictions. Do not assign a single statewide IRC or IMC edition. Residential repair requirements depend on the local authority. Use the state's local code directory and statutory guidance.",
    "checked": "November 6, 2026"
  },
  "IN": {
    "name": "Indiana",
    "region": "Midwest",
    "links": [
      {
        "label": "Current codes, rules and Indiana amendments",
        "url": "https://www.in.gov/dhs/boards-and-commissions/fpbsc-rules/"
      }
    ],
    "edition": "2020 Indiana Residential Code (2018 IRC); 2014 Indiana Mechanical Code (2012 IMC)",
    "note": "Residential code effective December 26, 2019; mechanical code effective December 1, 2014. Use Indiana amendments with the model codes. The official rules table supplies current rules and code access.",
    "checked": "November 6, 2026"
  },
  "IA": {
    "name": "Iowa",
    "region": "Midwest",
    "links": [
      {
        "label": "State building codes and residential rules",
        "url": "https://dial.iowa.gov/licenses/building/plan-review"
      },
      {
        "label": "Mechanical code and Iowa amendments",
        "url": "https://dial.iowa.gov/licenses/building/plumbing-mechanical/plumbing-licensure"
      },
      {
        "label": "State mechanical adoption and amendments · 481 IAC 426",
        "url": "https://www.legis.iowa.gov/docs/iac/chapter/01-07-2026.481.426.pdf"
      }
    ],
    "edition": "2024 IRC in state building-code program; 2024 IMC with Iowa amendments",
    "note": "The state plan-review index lists the 2024 IRC under 481 IAC 301. The mechanical code took effect March 26, 2025; its current amendments are indexed under 481 IAC 426. Residential jurisdiction and program coverage require checking rather than assuming all projects receive state review.",
    "checked": "November 6, 2026"
  },
  "KS": {
    "name": "Kansas",
    "region": "Midwest",
    "links": [
      {
        "label": "Kansas official code-adoption context",
        "url": "https://www.kcc.ks.gov/kansas-energy-office/ks-building-energy-codes"
      },
      {
        "label": "Example local authority: Johnson County adopted codes",
        "url": "https://www.jocogov.org/department/building-codes/code-regulation-building-and-construction"
      }
    ],
    "edition": "Local adoption; no single residential/mechanical edition assigned",
    "note": "Start with the local city or county code authority. Kansas's official energy-code page describes local code adoption authority; it is not a statewide IRC/IMC adoption list. State-facility and specialized programs can have separate requirements.",
    "checked": "November 6, 2026"
  },
  "KY": {
    "name": "Kentucky",
    "region": "Southeast",
    "links": [
      {
        "label": "Kentucky codes and amendments",
        "url": "https://dhbc.ky.gov/newstatic_info.aspx?static_id=297"
      },
      {
        "label": "Currently adopted codes",
        "url": "https://dhbc.ky.gov/Documents/Find%20Currently%20Enforced%20Code.pdf"
      },
      {
        "label": "Kentucky enforcement guidance",
        "url": "https://dhbc.ky.gov/newstatic_info.aspx?static_id=333"
      }
    ],
    "edition": "2018 Kentucky Residential Code (2015 IRC basis); 2015 IMC",
    "note": "Kentucky’s code year differs from its model-code year. Use the Kentucky amendments; the state page supplies the residential Third Edition and building Fourth Edition. Residential requirements apply even where there is no local inspection program.",
    "checked": "November 6, 2026"
  },
  "LA": {
    "name": "Louisiana",
    "region": "Southeast",
    "links": [
      {
        "label": "Louisiana codes and amendments",
        "url": "https://lsuccc.la/codes-standards/"
      },
      {
        "label": "Louisiana amended codes—ICC",
        "url": "https://codes.iccsafe.org/codes/united-states/louisiana"
      },
      {
        "label": "Amendment compilation—March 20, 2024",
        "url": "https://luccc.louisiana.gov/wp-content/uploads/2025/10/ucc_amendments_03-20-24.pdf"
      },
      {
        "label": "LUCCC · current codes and January 2027 cycle",
        "url": "https://luccc.louisiana.gov/wp-content/uploads/2025/11/LSUCCC_Louisiana-Construction-Code-Information.pdf"
      }
    ],
    "edition": "2021 IRC and 2021 IMC with Louisiana amendments",
    "note": "Louisiana State Uniform Construction Code uses the 2021 residential and mechanical codes. The 2021 cycle began January 1, 2023; read subsequent Louisiana amendments. Residential scope includes new construction, reconstruction, qualifying additions and extensive alterations. LUCCC lists January 1, 2027 for the next cycle based on the 2024 ICC codes; check the commission’s amendments and transition guidance for the project.",
    "checked": "November 30, 2026"
  },
  "ME": {
    "name": "Maine",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://www1.maine.gov/moca/programs/code-enforcement/laws-rules/rules"
      }
    ],
    "edition": "2021 IRC & IMC · Maine amendments",
    "note": "2021 IRC and IMC with Maine amendments, effective April 7, 2025. Current rules place residential amendments in Chapter 6 and mechanical amendments in Chapter 8. Statewide compliance and municipal enforcement are different questions; follow the administrative rules.",
    "checked": "November 6, 2026"
  },
  "MD": {
    "name": "Maryland",
    "region": "Mid-Atlantic",
    "links": [
      {
        "label": "Maryland building-code directory",
        "url": "https://www.dllr.state.md.us/labor/build/buildstatecodes.shtml"
      },
      {
        "label": "Current adopted code matrix",
        "url": "https://www.dllr.state.md.us/labor/build/buildcodematrix.pdf"
      },
      {
        "label": "State mechanical-code guidance",
        "url": "https://www.dllr.state.md.us/labor/build/buildmech.shtml"
      },
      {
        "label": "State building regulations",
        "url": "https://www.dllr.state.md.us/labor/build/buildcodes.shtml"
      }
    ],
    "edition": "2021 IRC under Maryland Building Performance Standards; 2021 IMC with HVACR amendments",
    "note": "Maryland’s 2021 building standards took effect May 29, 2023, with local implementation required by May 29, 2024. Local amendments matter. State-owned and modular buildings follow the Model Performance Code; the official matrix separates these scopes.",
    "checked": "November 6, 2026"
  },
  "MA": {
    "name": "Massachusetts",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://www.mass.gov/handbook/tenth-edition-of-the-ma-state-building-code-780"
      },
      {
        "label": "Mechanical systems amendments · Chapter 28",
        "url": "https://www.mass.gov/regulations/780-CMR-tenth-edition-chapter-28-mechanical-systems-amendments"
      },
      {
        "label": "Residential exhaust systems amendments · Chapter 15",
        "url": "https://www.mass.gov/regulations/780-CMR-tenth-edition-residential-chapter-15-exhaust-systems"
      }
    ],
    "edition": "780 CMR · Tenth edition",
    "note": "Based on modified 2021 codes. The previous-edition concurrency period ended June 30, 2025.",
    "checked": "November 6, 2026"
  },
  "MI": {
    "name": "Michigan",
    "region": "Midwest",
    "links": [
      {
        "label": "Michigan current codes and code books",
        "url": "https://www.michigan.gov/en/lara/bureau-list/bcc/rules-acts/codes/code-books"
      },
      {
        "label": "Rulemaking and residential court-order status",
        "url": "https://www.michigan.gov/lara/bureau-list/bcc/rules-acts/rules/currently-open"
      }
    ],
    "edition": "2015 Michigan Residential Code; 2021 Michigan Mechanical Code",
    "note": "The current state index lists residential effective February 8, 2016 and mechanical effective March 12, 2024. LARA reports a court order preventing implementation of the 2021 residential rules; the 2015 residential code remains in effect while that order applies. Residential mechanical work falls under the residential code where applicable.",
    "checked": "November 6, 2026"
  },
  "MN": {
    "name": "Minnesota",
    "region": "Midwest",
    "links": [
      {
        "label": "Minnesota codes, amendments and code access",
        "url": "https://www.dli.mn.gov/business/codes-and-laws/2020-minnesota-state-building-codes"
      }
    ],
    "edition": "2020 Minnesota Residential Code and 2020 Minnesota Mechanical and Fuel Gas Code (2018 model codes)",
    "note": "Residential effective March 31, 2020; mechanical/fuel gas effective April 6, 2020. Minnesota adopts selected IRC chapters; do not assume the IRC mechanical chapters apply. Consult the Minnesota Mechanical and Fuel Gas Code for applicable mechanical requirements. State code is the minimum construction standard statewide, while municipal enforcement depends on local adoption and statutory exceptions.",
    "checked": "November 6, 2026"
  },
  "MS": {
    "name": "Mississippi",
    "region": "Southeast",
    "links": [
      {
        "label": "Mississippi Uniform Building Codes",
        "url": "https://www.mid.ms.gov/sfmo/mississippi-uniform-building-codes/"
      },
      {
        "label": "State legislative summary",
        "url": "https://www.mid.ms.gov/legal/legislation/2014_Legislative_Summary.pdf"
      }
    ],
    "edition": "Local adopted residential and mechanical editions",
    "note": "Mississippi’s official guidance directs counties and municipalities to adopt uniform codes, with qualifying opt-outs. There is no single local edition that can safely be assigned to every address. Confirm the adopted IRC, mechanical code and amendments with the permit office.",
    "checked": "November 6, 2026"
  },
  "MO": {
    "name": "Missouri",
    "region": "Midwest",
    "links": [
      {
        "label": "Missouri official city and county code directories",
        "url": "https://dnr.mo.gov/energy/efficiency/codes-jurisdiction"
      }
    ],
    "edition": "Local adoption; edition varies by city or county",
    "note": "Missouri DNR provides official city and county building-code directories. Its listings omit trade-code details and local amendments, so mechanical requirements must be confirmed with the local authority.",
    "checked": "November 6, 2026"
  },
  "MT": {
    "name": "Montana",
    "region": "West",
    "links": [
      {
        "label": "Montana current adopted codes",
        "url": "https://bsd.dli.mt.gov/building-codes-permits/current-codes"
      },
      {
        "label": "2024 code adoption amendments",
        "url": "https://bsd.dli.mt.gov/_docs/building-codes-permits/2024-BUILDING-CODE-ADOPTION-AMENDMENTS.pdf"
      },
      {
        "label": "State and certified local program scope",
        "url": "https://bsd.dli.mt.gov/Building-Codes-Permits/"
      }
    ],
    "edition": "2024 IRC and 2024 IMC with Montana amendments; effective September 26, 2026",
    "note": "Montana adopts amended state codes; certified local programs may administer them. The residential amendments retain IRC Chapter 15 exhaust systems as an alternative to the IMC and remove other mechanical chapters. Use the state amendments with the model code.",
    "checked": "November 6, 2026"
  },
  "NE": {
    "name": "Nebraska",
    "region": "Midwest",
    "links": [
      {
        "label": "State building-code adoption and exclusions",
        "url": "https://nebraskalegislature.gov/laws/statutes.php?statute=71-6403"
      },
      {
        "label": "Local adoption and amendment authority",
        "url": "https://nebraskalegislature.gov/laws/statutes.php?print=true&statute=71-6406"
      }
    ],
    "edition": "State building code adopts 2018 IRC with statutory exclusions; mechanical edition varies locally",
    "note": "Nebraska statute adopts the 2018 IRC excluding R313 and Chapters 25–33. Local codes may conform generally through authorized amendments and newer editions. Check local mechanical adoption; the statewide adoption statute does not separately name an IMC edition.",
    "checked": "November 6, 2026"
  },
  "NV": {
    "name": "Nevada",
    "region": "West",
    "links": [
      {
        "label": "Nevada local adoption authority (NRS 278.580)",
        "url": "https://www.leg.state.nv.us/Division/Legal/Lawlibrary/NRS/NRS-278.html"
      },
      {
        "label": "State Public Works adopted codes (limited scope)",
        "url": "https://publicworks.nv.gov/uploadedFiles/publicworksnvgov/content/Documents/Permitting_Code_Enforcement/2024%20Adopted_Codes.pdf"
      },
      {
        "label": "Example local adopted codes: Washoe County",
        "url": "https://www.washoecounty.gov/building/getting_started/building_codes.php"
      }
    ],
    "edition": "Residential and mechanical codes vary by local jurisdiction; state public works uses 2024 IRC/UMC",
    "note": "Nevada authorizes city and county code adoption. The State Public Works Division's 2024 IRC and Uniform Mechanical Code apply within that program's authority, not automatically to every private home. Local mechanical adoption may use UMC, IMC, or both.",
    "checked": "November 6, 2026"
  },
  "NH": {
    "name": "New Hampshire",
    "region": "Northeast",
    "links": [
      {
        "label": "State building codes and New Hampshire amendments",
        "url": "https://www.firemarshal.dos.nh.gov/laws-rules-regulatory/state-building-code"
      },
      {
        "label": "Official state code adoption statute",
        "url": "https://gc.nh.gov/rsa/html/xii/155-a/155-a-mrg.htm"
      },
      {
        "label": "2026 transition guidance · City of Nashua",
        "url": "https://nashuanh.gov/275/Building-Safety-Department"
      }
    ],
    "edition": "2024 IRC & IMC · State amendments",
    "note": "2024 editions effective July 1, 2026, with state amendments. Official municipal guidance identifies a transition through December 31, 2026; confirm permit eligibility during that period.",
    "checked": "November 6, 2026"
  },
  "NJ": {
    "name": "New Jersey",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://nj.gov/dca/codes/codreg/current.shtml"
      },
      {
        "label": "Previous codes and six-month grace-period rule",
        "url": "https://nj.gov/dca/codes/codreg/previous.shtml"
      }
    ],
    "edition": "2024 IRC / NJ & 2024 IMC",
    "note": "Adopted August 17, 2026. A six-month grace period allows qualifying complete applications, including required prior approvals, under the preceding subcodes. Confirm the filing deadline and eligibility with the construction official.",
    "checked": "November 6, 2026"
  },
  "NM": {
    "name": "New Mexico",
    "region": "Southwest",
    "links": [
      {
        "label": "Residential and mechanical codes / amendments",
        "url": "https://www.rld.nm.gov/construction-industries/rules-laws-and-building-codes/"
      },
      {
        "label": "2024 mechanical adoption rule",
        "url": "https://prod-rf-lambda.rtssaas.com/PublicFiles/d89c47bd0d70402dba89b03a22bda6d1/cd28b525-039d-4e4e-848a-960c70885497/14.009.0002.html"
      }
    ],
    "edition": "2021 NM Residential · 2024 NM Mechanical (transition)",
    "note": "The residential code remains the 2021 New Mexico Residential Building Code. The 2024 New Mexico Mechanical Code adopts the 2024 Uniform Mechanical Code with amendments, effective August 1, 2026. RLD permits either prior or new mechanical rules during the transition until January 1, 2027; after that date only the new rule. Mechanical rules apply to work within CID jurisdiction, subject to permit exceptions.",
    "checked": "November 6, 2026"
  },
  "NY": {
    "name": "New York",
    "region": "Northeast",
    "links": [
      {
        "label": "New York code books · ICC publisher",
        "url": "https://codes.iccsafe.org/public/collections/NY"
      },
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://dos.ny.gov/node/37691"
      },
      {
        "label": "Adoption & effective-date notices",
        "url": "https://dos.ny.gov/notice-adoption"
      },
      {
        "label": "New York City · Separate construction codes",
        "url": "https://www.nyc.gov/site/buildings/codes/codes.page"
      }
    ],
    "edition": "2025 New York State codes",
    "note": "Based on the 2024 I-Codes; effective December 31, 2025. New York City has its own construction codes. Read current state adoption notices for amendments and suspended provisions, and use the NYC code gateway for NYC projects.",
    "checked": "November 6, 2026"
  },
  "NC": {
    "name": "North Carolina",
    "region": "Southeast",
    "links": [
      {
        "label": "Current codes, free-view links and amendments",
        "url": "https://www.ncosfm.gov/codes/codes-current-and-past"
      },
      {
        "label": "Delayed 2024-code implementation and interim use",
        "url": "https://www.ncosfm.gov/news/press-releases/2025/04/07/north-carolina-delays-implementation-2024-state-building-code"
      }
    ],
    "edition": "2018 North Carolina Residential / Mechanical Codes",
    "note": "OSFM continues to identify 2018 North Carolina codes, based on 2015 International Codes and state amendments, as current; effective January 1, 2019. The adopted 2024 package has a delayed effective date and should not be labeled current merely because manuals are available.",
    "checked": "November 6, 2026"
  },
  "ND": {
    "name": "North Dakota",
    "region": "Midwest",
    "links": [
      {
        "label": "State code book, amendments and local enforcement directory",
        "url": "https://www.commerce.nd.gov/community-services/building-codes"
      }
    ],
    "edition": "2026 North Dakota State Building Code (2024 IRC and IMC)",
    "note": "Effective January 1, 2026. Enforcement is by jurisdictions electing to administer building codes; local amendments and home-rule exceptions matter. The Commerce index links the state amendment book and local enforcement directory.",
    "checked": "November 6, 2026"
  },
  "OH": {
    "name": "Ohio",
    "region": "Midwest",
    "links": [
      {
        "label": "Residential Code of Ohio · current rule index",
        "url": "https://codes.ohio.gov/ohio-administrative-code/4101%3A8"
      },
      {
        "label": "Mechanical exhaust systems · current Ohio rule",
        "url": "https://codes.ohio.gov/ohio-administrative-code/rule-4101%3A2-5-01"
      },
      {
        "label": "Ohio residential code · Official rules",
        "url": "https://codes.ohio.gov/ohio-administrative-code/4101:8"
      },
      {
        "label": "Ohio mechanical code · Official rules",
        "url": "https://codes.ohio.gov/ohio-administrative-code/4101:2"
      }
    ],
    "edition": "2019 Residential Code of Ohio; 2024 Ohio Mechanical Code (2021 IMC)",
    "note": "Residential effective July 1, 2019, with later amendments. Mechanical effective March 1, 2024. Use the residential code for buildings within its scope and the Ohio mechanical rules for applicable other buildings. State indexes distinguish amended rules from incorporated model text.",
    "checked": "November 6, 2026"
  },
  "OK": {
    "name": "Oklahoma",
    "region": "Southwest",
    "links": [
      {
        "label": "State codes and amendments",
        "url": "https://oklahoma.gov/oubcc/codes-and-rules.html"
      },
      {
        "label": "2026 code adoption notice",
        "url": "https://oklahoma.gov/cib/news/2026-updated-building-code.html"
      }
    ],
    "edition": "2024 IRC / IMC with Oklahoma amendments",
    "note": "2024 residential and mechanical codes with state amendments took effect September 14, 2026. Confirm any project-specific transition with the enforcing office. The licensing-exam transition does not by itself extend construction-code deadlines.",
    "checked": "November 6, 2026"
  },
  "OR": {
    "name": "Oregon",
    "region": "West",
    "links": [
      {
        "label": "Residential code, phase-in and amendments",
        "url": "https://www.oregon.gov/bcd/codes-stand/pages/residential-structures.aspx"
      },
      {
        "label": "Mechanical code and amendments",
        "url": "https://www.oregon.gov/bcd/codes-stand/Pages/mechanical.aspx"
      },
      {
        "label": "Oregon online codebooks",
        "url": "https://www.oregon.gov/bcd/codes-stand/Pages/adopted-codes.aspx"
      },
      {
        "label": "Residential adoption and phase-in details",
        "url": "https://www.oregon.gov/bcd/codes-stand/pages/orsc-adoption.aspx"
      }
    ],
    "edition": "2026 ORSC in phase-in; 2025 OMSC mandatory April 1, 2026",
    "note": "The 2026 Oregon Residential Specialty Code is based on the 2024 IRC. Chapter 1 generally became mandatory October 1, 2026; section R109.1.7 follows the Chapter 11 transition to April 1, 2027. Construction chapters phase in until April 1, 2027, with 2023 ORSC also permitted during that period. The 2025 Oregon Mechanical Specialty Code is based on the 2024 IMC and became mandatory April 1, 2026. Use the state adoption documents while the integrated 2026 residential codebook is being published.",
    "checked": "November 6, 2026"
  },
  "PA": {
    "name": "Pennsylvania",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://www.pa.gov/agencies/dli/programs-services/labor-management-relations/bureau-of-occupational-and-industrial-safety/uniform-construction-code-home"
      }
    ],
    "edition": "2021 I-Codes · Pennsylvania UCC",
    "note": "The triennial update took effect January 1, 2026. Pennsylvania adopts modifications and exclusions; use its UCC resources alongside the model books.",
    "checked": "November 6, 2026"
  },
  "RI": {
    "name": "Rhode Island",
    "region": "Northeast",
    "links": [
      {
        "label": "Official residential & mechanical code resources",
        "url": "https://ribcc.ri.gov/e-permitting-regulations-and-forms-resources/laws-rules-and-regulations"
      },
      {
        "label": "Mechanical code amendments · Active rule",
        "url": "https://rules.sos.ri.gov/Regulations/part/510-00-00-4"
      }
    ],
    "edition": "2021 IRC & IMC · Rhode Island amendments",
    "note": "The state lists December 1, 2025 as the effective date. Read the model codes together with Rhode Island amendments.",
    "checked": "November 6, 2026"
  },
  "SC": {
    "name": "South Carolina",
    "region": "Southeast",
    "links": [
      {
        "label": "Code adoption and current codes",
        "url": "https://www.llr.sc.gov/bcc/BCAdoption.aspx"
      },
      {
        "label": "2024 modifications and future implementation date",
        "url": "https://www.llr.sc.gov/bcc/PDFfiles/2024%20Final%20Modification%20Index%20with%20Hyperlinks.pdf"
      }
    ],
    "edition": "2021 South Carolina codes; 2024 begins January 1, 2027",
    "note": "2021 South Carolina residential/mechanical codes with modifications are effective from January 1, 2023. The adopted 2024 IRC/IMC package is scheduled for local implementation January 1, 2027; do not present it as already effective in November 2026.",
    "checked": "November 6, 2026"
  },
  "SD": {
    "name": "South Dakota",
    "region": "Midwest",
    "links": [
      {
        "label": "South Dakota construction-code adoption law",
        "url": "https://sdlegislature.gov/Statutes/11-10"
      }
    ],
    "edition": "2024 IRC authorized for municipal residential adoption; local mechanical adoption varies",
    "note": "The current statute allows municipalities to adopt the 2024 IRC with amendments subject to state limits. Do not describe the IRC as uniformly enforced statewide. A separate 2024 IBC default applies to qualifying nonresidential work begun after July 1, 2026, with statutory exclusions.",
    "checked": "November 6, 2026"
  },
  "TN": {
    "name": "Tennessee",
    "region": "Southeast",
    "links": [
      {
        "label": "State adopted codes and dates",
        "url": "https://www.tn.gov/commerce/fire/codes-enforcement/history.html"
      },
      {
        "label": "Residential scope and local exemptions",
        "url": "https://www.tn.gov/content/tn/commerce/fire/residential-permits/fire-residential-faqs.html"
      }
    ],
    "edition": "State program: 2018 IRC; 2021 IMC",
    "note": "State residential code effective July 16, 2020; state mechanical code effective April 17, 2025. Local governments may enforce their own qualifying codes or opt out of the state residential program. Check whether the address is covered by the state or a local program.",
    "checked": "November 6, 2026"
  },
  "TX": {
    "name": "Texas",
    "region": "Southwest",
    "links": [
      {
        "label": "State building-code guide",
        "url": "https://guides.sll.texas.gov/building-codes/texas"
      },
      {
        "label": "Industrialized housing/building codes",
        "url": "https://www.tdlr.texas.gov/ihb/codes.htm"
      },
      {
        "label": "Municipal residential-code statute · Section 214.212",
        "url": "https://statutes.capitol.texas.gov/GetStatute.aspx?Code=LG&Value=214.212"
      }
    ],
    "edition": "State residential baseline; local editions vary",
    "note": "Texas law sets a 2012 IRC municipal residential baseline and permits municipal amendments and later editions. Do not treat any single IMC edition as statewide for all buildings. TDLR's 2021-code adoption effective July 1, 2024 is specifically for industrialized housing/buildings, not all Texas construction.",
    "checked": "November 6, 2026"
  },
  "UT": {
    "name": "Utah",
    "region": "West",
    "links": [
      {
        "label": "Utah State Construction and Fire Codes Act (codes and amendments)",
        "url": "https://le.utah.gov/xcode/Title15a/C15A_1800010118000101.pdf"
      },
      {
        "label": "Official local summary of July 2026 state code set",
        "url": "https://msd.utah.gov/316/Codes-and-Design-Criteria"
      }
    ],
    "edition": "2021 IRC and 2024 IMC with Utah amendments; current July 1, 2026 code set",
    "note": "Utah retained the 2021 IRC while adopting the 2024 IMC. Title 15A includes the edition adoption plus statewide and authorized local amendments. Do not assume residential and mechanical model-code years match.",
    "checked": "November 6, 2026"
  },
  "VT": {
    "name": "Vermont",
    "region": "Northeast",
    "links": [
      {
        "label": "Official adopted codes & standards",
        "url": "https://firesafety.vermont.gov/buildingcode/codes"
      },
      {
        "label": "2025 rule · Official adoption status",
        "url": "https://secure.vermont.gov/SOS/rules/display.php?r=1014"
      }
    ],
    "edition": "2025 Vermont Fire & Building Safety Code",
    "note": "The 2025 rules establish the state fire and building safety framework for public buildings, including covered rental properties. This is not a general statewide IRC adoption. Use the adopted standards and agency guidance to determine building coverage and mechanical requirements.",
    "checked": "November 6, 2026"
  },
  "VA": {
    "name": "Virginia",
    "region": "Southeast",
    "links": [
      {
        "label": "Virginia code directory",
        "url": "https://www.dhcd.virginia.gov/codes"
      },
      {
        "label": "Virginia regulations and amendments",
        "url": "https://www.dhcd.virginia.gov/building-and-fire-regulations-archives"
      }
    ],
    "edition": "2021 Virginia Residential Code; 2021 Virginia Mechanical Code",
    "note": "Virginia’s Uniform Statewide Building Code uses the 2021 model-code cycle with Virginia amendments, effective January 18, 2024. Use the Virginia editions rather than the unamended IRC or IMC.",
    "checked": "November 6, 2026"
  },
  "WA": {
    "name": "Washington",
    "region": "West",
    "links": [
      {
        "label": "Washington adopted codes and amendments",
        "url": "https://sbcc.wa.gov/state-codes-regulations-guidelines"
      },
      {
        "label": "2024 adoption cycle and upcoming changes",
        "url": "https://sbcc.wa.gov/2024-code-adoption-cycle"
      },
      {
        "label": "State Building Code Council updates",
        "url": "https://sbcc.wa.gov/"
      }
    ],
    "edition": "2021 IRC and 2021 IMC with Washington amendments; effective March 15, 2024",
    "note": "Use Washington amendments with the model books. The SBCC identifies May 3, 2027 as the effective date for the 2024 code cycle; do not substitute future-cycle provisions for the currently effective 2021 codes.",
    "checked": "November 6, 2026"
  },
  "WV": {
    "name": "West Virginia",
    "region": "Southeast",
    "links": [
      {
        "label": "Active rule and pending versions",
        "url": "https://apps.sos.wv.gov/adlaw/csr/rule.aspx?rule=87-04"
      },
      {
        "label": "Active State Building Code PDF",
        "url": "https://firemarshal.wv.gov/media/39311/download?fs_ppc_ext=8113"
      },
      {
        "label": "Proposed rule · legislative in progress, not active",
        "url": "https://apps.sos.wv.gov/adlaw/csr/ruleview.aspx?KeyWord=&document=18565"
      }
    ],
    "edition": "State Building Code: 2018 IRC and 2018 IMC",
    "note": "Active State Building Code rule took effect August 1, 2022. Counties and municipalities choose whether to adopt and enforce it; check the local authority. The Secretary of State also lists a newer rule as in progress, not active.",
    "checked": "November 30, 2026"
  },
  "WI": {
    "name": "Wisconsin",
    "region": "Midwest",
    "links": [
      {
        "label": "Uniform Dwelling Code and residential HVAC rules",
        "url": "https://dsps.wi.gov/a-z-boards-and-councils-list/uniform-dwelling/statutes/"
      },
      {
        "label": "Commercial building and HVAC rules",
        "url": "https://dsps.wi.gov/a-z-boards-and-councils-list/commercial-building/statutes/"
      },
      {
        "label": "Commercial code resources and amendments",
        "url": "https://dsps.wi.gov/a-z-programs-list/commercial-buildings/"
      }
    ],
    "edition": "Wisconsin Uniform Dwelling Code (SPS 320–325); commercial HVAC under SPS 364 and 2021 IMC",
    "note": "One- and two-family dwellings use Wisconsin's own Uniform Dwelling Code, including SPS 323 for HVAC, rather than a statewide IRC edition. Commercial-code updates adopting the 2021 I-Codes took effect September 1, 2025, with updated-code plan compliance required November 1, 2025.",
    "checked": "November 6, 2026"
  },
  "WY": {
    "name": "Wyoming",
    "region": "West",
    "links": [
      {
        "label": "Wyoming code list, scope and rules",
        "url": "https://wsfm.wyo.gov/fire-prevention/plan-review"
      },
      {
        "label": "State rules, statutes and jurisdictions",
        "url": "https://wsfm.wyo.gov/electrical-safety/rules-statutes-and-jurisdictions"
      }
    ],
    "edition": "2024 IMC for state-regulated projects; local residential code must be identified",
    "note": "The State Fire Marshal lists 2024 IBC/IMC/IFGC/IFC/IEBC, adopted June 28, 2024. Its published list does not include an IRC. State plan review covers specified building types; a local residential code must not be inferred from that list.",
    "checked": "November 6, 2026"
  }
};
