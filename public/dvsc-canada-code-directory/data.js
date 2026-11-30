const REGIONS={"Pacific": ["BC"], "Prairies": ["AB", "SK", "MB"], "Central": ["ON", "QC"], "Atlantic": ["NB", "NS", "PE", "NL"], "North": ["YT", "NT", "NU"]};
const JURISDICTIONS={
  "AB": {
    "name": "Alberta",
    "edition": "National Building Code – 2023 Alberta Edition",
    "note": "In force since May 1, 2024. Alberta now links the second printing, published August 17, 2026. Use the Alberta edition and current STANDATA; do not substitute the unamended national model code.",
    "authority": "Use the Safety Codes Council location lookup to identify an accredited municipality or an agency serving an unaccredited area.",
    "links": [
      {
        "label": "Alberta · Current building code and updates",
        "url": "https://www.alberta.ca/building-codes-and-standards",
        "type": "Official government source"
      },
      {
        "label": "Alberta · Permits and enforcement arrangements",
        "url": "https://www.alberta.ca/permits-and-albertas-safety-code-system",
        "type": "Official government source"
      },
      {
        "label": "Safety Codes Council · Find where to get a permit",
        "url": "https://safetycodes.ab.ca/permits-inspections/where-to-get-a-permit/",
        "type": "Safety Codes Council · permit authority directory"
      }
    ],
    "localLinks": [],
    "guidance": "Search the current Alberta code for ‘laundry-drying equipment’ and ‘clothes dryer’. Do not give a uniform duct-length rule from a general model-code summary.",
    "extra": "",
    "region": "Prairies",
    "checked": "November 6, 2026"
  },
  "SK": {
    "name": "Saskatchewan",
    "edition": "National Building Code of Canada 2020 · Saskatchewan amendments",
    "note": "Effective January 1, 2024. Read the national code with Saskatchewan’s Building Code Regulations and applicable revisions and errata. Permit date can determine which edition applies.",
    "authority": "Municipal local authorities administer and enforce the standards; their building officials provide project-specific guidance.",
    "links": [
      {
        "label": "Saskatchewan · Adopted national codes",
        "url": "https://www.saskatchewan.ca/business/housing-development-construction-and-property-management/building-and-technical-standards/national-building-and-fire-code-information",
        "type": "Official government source"
      },
      {
        "label": "Saskatchewan · Building Code Regulations (PDF)",
        "url": "https://publications.saskatchewan.ca/api/v1/products/115823/formats/131604/download",
        "type": "Official government source"
      },
      {
        "label": "Saskatchewan · Local-authority responsibilities",
        "url": "https://www.saskatchewan.ca/business/housing-development-construction-and-property-management/building-and-technical-standards/building-and-accessibility-standards",
        "type": "Official government source"
      }
    ],
    "localLinks": [],
    "guidance": "In the NBC 2020 base text, Article 9.32.1.3 is ‘Venting of Laundry-Drying Equipment’. Read with provincial amendments; Part 6 may apply to mechanical systems outside Part 9’s scope.",
    "extra": "",
    "region": "Prairies",
    "checked": "November 6, 2026"
  },
  "MB": {
    "name": "Manitoba",
    "edition": "Manitoba Building Code · NBC 2020 with amendments",
    "note": "Manitoba Regulation 78/2023 adopts NBC 2020 with Manitoba amendments, effective January 1, 2024. The current consolidated regulation confirms this remains in force on November 6, 2026.",
    "authority": "The responsible office can be a municipality, planning district, or provincial Inspection and Technical Services. Geography and building classification determine the route.",
    "links": [
      {
        "label": "Manitoba · Current Building Code regulation",
        "url": "https://web2.gov.mb.ca/laws/regs/current/078-2023.php?lang=en",
        "type": "Official government source"
      },
      {
        "label": "Manitoba · Permits, inspections and responsible authority",
        "url": "https://www.gov.mb.ca/labour/its/bldg_codes/permits_and_inspections.html",
        "type": "Official government source"
      }
    ],
    "localLinks": [],
    "guidance": "In the NBC 2020 base text, Article 9.32.1.3 is ‘Venting of Laundry-Drying Equipment’. Read with Manitoba amendments and confirm applicability.",
    "extra": "",
    "region": "Prairies",
    "checked": "November 6, 2026"
  },
  "BC": {
    "name": "British Columbia",
    "edition": "BC Building Code 2024 · Vancouver exception",
    "note": "Generally effective March 8, 2024 and based mainly on NBC 2020. Use the provincial code with its revisions and bulletins. The province warns its downloadable PDF does not include all later updates. Vancouver uses its own building by-law.",
    "authority": "Contact the local authority having jurisdiction for project-specific interpretation. Use Vancouver’s separate code route for property in the City of Vancouver.",
    "links": [
      {
        "label": "British Columbia · Building Code 2024 and updates",
        "url": "https://www2.gov.bc.ca/gov/content/industry/construction-industry/building-codes-standards/bc-codes/2024-bc-codes",
        "type": "Official government source"
      },
      {
        "label": "British Columbia · Code questions and local authority",
        "url": "https://www2.gov.bc.ca/gov/content/industry/construction-industry/building-codes-standards/bc-codes/building-code-resources",
        "type": "Official government source"
      },
      {
        "label": "Vancouver · Separate Building By-law",
        "url": "https://vancouver.ca/your-government/vancouver-building-bylaw.aspx",
        "type": "Official government source"
      }
    ],
    "localLinks": [],
    "guidance": "BCBC 2024 Article 9.32.1.3 is ‘Venting of Laundry-Drying Equipment’. Section 9.32 covers residential ventilation within its stated scope; other mechanical systems may require Part 6.",
    "extra": "2025 Vancouver Building By-law 14343 generally effective September 15, 2025. The city page provides both code volumes, errata, transition guidance and older editions. Do not treat BC provincial rules alone as the Vancouver route.",
    "region": "Pacific",
    "checked": "November 6, 2026"
  },
  "NB": {
    "name": "New Brunswick",
    "edition": "National Building Code 2020 · provincial regulations",
    "note": "The current consolidated General Regulation adopts NBC 2020. Government Bulletin 2026-02 announces the 2025 codes for January 1, 2027; they are not yet effective. The bulletin ties the applicable edition to a substantially completed permit application and provides transition exceptions.",
    "authority": "Start with the local building department or regional service commission responsible for the property. Provincial technical-inspection guidance explains the framework; it does not replace local permit review.",
    "links": [
      {
        "label": "Current building-code adoption · General Regulation",
        "url": "https://laws.gnb.ca/en/document/cr/2021-2",
        "type": "Official provincial regulation"
      },
      {
        "label": "2025-code transition · Effective January 1, 2027",
        "url": "https://www.gnb.ca/content/dam/GNB3/t/ls/li-ri/technical-inspections/docs/2026-02.pdf",
        "type": "Official provincial bulletin"
      },
      {
        "label": "Building-code guidance and technical bulletins",
        "url": "https://www.gnb.ca/en/topic/laws-safety/licensing-inspections/technical-inspections/building-code.html",
        "type": "Official provincial guidance"
      },
      {
        "label": "2025-code transition · government bulletin via AANB",
        "url": "https://www.aanb.org/uploads/article_documents/69/file/Bulletin_No._2026-02_Adoption_des_codes_de_2025_Code_Adoption.pdf",
        "type": "Government bulletin hosted by AANB"
      }
    ],
    "localLinks": [
      {
        "label": "Find a local government",
        "url": "https://www.gnb.ca/en/topic/family-home-community/communty-local-gov/contacts.html",
        "type": "Official government directory"
      },
      {
        "label": "Find a regional service commission",
        "url": "https://www.gnb.ca/en/topic/family-home-community/communty-local-gov/regional-service-commissions.html",
        "type": "Official government directory"
      }
    ],
    "guidance": "",
    "extra": "",
    "region": "Atlantic",
    "checked": "November 30, 2026"
  },
  "NS": {
    "name": "Nova Scotia",
    "edition": "National Building Code 2020 · Nova Scotia amendments",
    "note": "The 2020 national codes took effect April 1, 2025. Read them with the current Nova Scotia Building Code Regulations, including subsequent amendments; the residential energy tier changed April 1, 2026.",
    "authority": "The municipality handles building permits and local building-code administration. Confirm the property’s municipality and project requirements with its building official.",
    "links": [
      {
        "label": "Nova Scotia Building Code Regulations",
        "url": "https://novascotia.ca/just/Regulations/regs/bcregs.htm",
        "type": "Government regulation consolidation"
      },
      {
        "label": "2020-code adoption and phased effective dates",
        "url": "https://news.novascotia.ca/en/2024/09/20/province-adopt-2020-national-building-codes",
        "type": "Official provincial announcement"
      }
    ],
    "localLinks": [
      {
        "label": "Building permits · municipal authority guidance",
        "url": "https://novascotia.ca/sns/access/land/land-services-information/building-subdividing.asp",
        "type": "Official provincial guidance"
      }
    ],
    "guidance": "",
    "extra": "",
    "region": "Atlantic",
    "checked": "November 6, 2026"
  },
  "PE": {
    "name": "Prince Edward Island",
    "edition": "National Building Code 2020 · provincial regulations",
    "note": "PEI adopted the 2020 national building and energy codes effective March 31, 2024. Read the adopted national code together with the Building Codes Act Regulations and applicable project-transition rules.",
    "authority": "Charlottetown, Stratford, Summerside and St. Felix issue their own building permits. The provincial Land Division issues building permits elsewhere; a separate municipal development permit may also be needed.",
    "links": [
      {
        "label": "Building and development · current code and permit guidance",
        "url": "https://www.princeedwardisland.ca/en/information/land-and-environment/building-and-development-in-pei",
        "type": "Official provincial guidance"
      },
      {
        "label": "Building Codes Regulations",
        "url": "https://www.princeedwardisland.ca/en/legislation/building-codes-act/building-codes-regulations",
        "type": "Official provincial regulation resource"
      },
      {
        "url": "https://www.princeedwardisland.ca/en/service/apply-for-a-building-permit?wbdisable=true",
        "label": "Building permits · provincial and municipal routing",
        "type": "Official provincial permit authority"
      }
    ],
    "localLinks": [
      {
        "label": "PEI municipal directory",
        "url": "https://www.princeedwardisland.ca/en/feature/municipal-directory",
        "type": "Official government directory"
      }
    ],
    "guidance": "",
    "extra": "",
    "region": "Atlantic",
    "checked": "November 6, 2026"
  },
  "NL": {
    "name": "Newfoundland and Labrador",
    "edition": "National Building Code 2025 · provincial scope exceptions",
    "note": "The province’s adoption circular states that the 2025 national building and fire codes took effect July 12, 2026. The provincial adoption excludes Part 9 as it relates to one- and two-family dwellings in Group C. For these homes, confirm municipal requirements rather than assuming the provincial edition applies.",
    "authority": "Start with the municipality for residential building requirements. Provincial Government Services handles applicable engineering/inspection and fire/life-safety review; its regional offices can clarify responsibilities.",
    "links": [
      {
        "label": "2025 national-code adoption · provincial circular",
        "url": "https://www.gov.nl.ca/ti/files/MI-Circular-Adoption-of-2025-National-Codes-2026-Jan-21.pdf",
        "type": "Official provincial bulletin"
      },
      {
        "label": "Fire Protection Services Regulations · adoption and exemptions",
        "url": "https://www.assembly.nl.ca/Legislation/sr/Regulations/rc120045.htm",
        "type": "Official provincial regulation"
      }
    ],
    "localLinks": [
      {
        "label": "Municipal directory",
        "url": "https://www.gov.nl.ca/mca/municipal-directory/",
        "type": "Official government directory"
      },
      {
        "label": "Government Services · regional inspection contacts",
        "url": "https://www.gov.nl.ca/gs/department/contact/",
        "type": "Official agency contacts"
      }
    ],
    "guidance": "",
    "extra": "",
    "region": "Atlantic",
    "checked": "November 30, 2026"
  },
  "YT": {
    "name": "Yukon",
    "edition": "National Building Code 2020 with Yukon requirements",
    "note": "Yukon currently enforces the 2020 National Building Code, adopted April 1, 2023. The government has deferred adoption of the 2025 edition to June 22, 2027. Check Yukon requirements and the project-specific permit conditions.",
    "authority": "The Government of Yukon issues building permits outside Whitehorse city limits. Within Whitehorse, start with the City’s building department and municipal requirements.",
    "links": [
      {
        "label": "Yukon code adoption and territorial updates",
        "url": "https://yukon.ca/en/housing-and-property/building-and-renovating/get-yukon-related-updates-national-building-code",
        "type": "Official territorial source"
      },
      {
        "label": "Yukon building permits and code interpretation",
        "url": "https://yukon.ca/en/apply-building-permit",
        "type": "Official territorial building authority"
      },
      {
        "label": "Whitehorse building permits and code resources",
        "url": "https://www.whitehorse.ca/business-in-whitehorse/zoning/new-builds-renovations/permits-information/",
        "type": "Official municipal authority"
      }
    ],
    "localLinks": [],
    "guidance": "",
    "extra": "",
    "region": "North",
    "checked": "November 6, 2026"
  },
  "NT": {
    "name": "Northwest Territories",
    "edition": "National Building Code 2020 under the Fire Prevention Regulations",
    "note": "The territorial Fire Prevention Regulations adopt the 2020 National Building Code and National Fire Code; the adoption amendment took effect October 1, 2024. Confirm project scope and municipal requirements with the responsible office.",
    "authority": "Start with the territorial Office of the Fire Marshal for construction-code interpretation and plan-review questions. Also confirm local permit requirements with the community government; territorial plan-review scope is not the same as every residential permitting requirement.",
    "links": [
      {
        "label": "Fire Prevention Regulations · consolidated PDF",
        "url": "https://www.justice.gov.nt.ca/en/files/legislation/fire-prevention/fire-prevention.r1.pdf",
        "type": "Official territorial legislation source"
      },
      {
        "label": "Office of the Fire Marshal · code interpretation",
        "url": "https://www.maca.gov.nt.ca/en/office-fire-marshal",
        "type": "Official territorial authority"
      },
      {
        "label": "Building plan review and scope guidance",
        "url": "https://www.maca.gov.nt.ca/en/services/plan-review",
        "type": "Official territorial authority"
      }
    ],
    "localLinks": [],
    "guidance": "",
    "extra": "",
    "region": "North",
    "checked": "November 6, 2026"
  },
  "NU": {
    "name": "Nunavut",
    "edition": "National Building Code 2015 with Nunavut modifications",
    "note": "Section 5 of the Building Code Regulations adopts the 2015 NBC with Nunavut modifications. Adoption is static, so newer national editions do not apply automatically. Read the consolidation together with subsequent amendments listed by Nunavut Legislation.",
    "authority": "The Office of the Chief Building Official handles building permits. A city or hamlet development permit may also be required before the territorial building-permit application.",
    "links": [
      {
        "label": "Building Code Regulations · consolidation and subsequent amendments",
        "url": "https://www.nunavutlegislation.ca/en/consolidated-law/building-code-regulations-consolidation",
        "type": "Official territorial legislation source"
      },
      {
        "label": "Building permits · Office of the Chief Building Official",
        "url": "https://www.gov.nu.ca/en/service-nunavut/building-permits",
        "type": "Official territorial building authority"
      },
      {
        "label": "Safety Services · building and gas-code contacts",
        "url": "https://www.gov.nu.ca/en/service-nunavut/safety-services",
        "type": "Official territorial authority"
      }
    ],
    "localLinks": [],
    "guidance": "",
    "extra": "",
    "region": "North",
    "checked": "November 30, 2026"
  },
  "ON": {
    "name": "Ontario",
    "edition": "2024 Ontario Building Code · NBC 2020 with Ontario amendments",
    "note": "In force January 1, 2025, with limited transition provisions for earlier projects. Use the current Ontario compendium and amendments, rather than the unamended national text.",
    "authority": "Contact the municipality’s building department for the property and project. Confirm which permit, inspection and code-edition requirements apply.",
    "links": [
      {
        "label": "Ontario · Current Building Code Compendium",
        "url": "https://www.ontario.ca/document/2024-building-code-compendium",
        "type": "Official government source"
      },
      {
        "label": "Ontario · Building Code regulation and transition",
        "url": "https://www.ontario.ca/laws/regulation/240163",
        "type": "Official government source"
      },
      {
        "label": "Ontario · Part 6 mechanical provisions",
        "url": "https://www.ontario.ca/document/2024-building-code-compendium/part-6-heating-ventilating-and-air-conditioning",
        "type": "Official government source"
      }
    ],
    "localLinks": [
      {
        "label": "Ontario · Building permits and municipal responsibility",
        "url": "https://www.ontario.ca/document/citizens-guide-land-use-planning/building-permits",
        "type": "Official government source"
      }
    ],
    "guidance": "In Ontario’s Part 6, search for “laundry-drying equipment” within Article 6.3.2.10. Also check the applicable Part 9 provisions for housing and small buildings. Section scope matters; this is not a universal installation specification.",
    "region": "Central",
    "checked": "November 6, 2026"
  },
  "QC": {
    "name": "Québec",
    "edition": "Québec Construction Code · Chapter I, Building · NBC 2020 modified",
    "note": "The updated chapter took effect April 17, 2025. The transition was extended: the previous chapter may still apply where construction or alteration work begins before October 17, 2027. Confirm applicability with the responsible authority; some buildings fall under municipal construction bylaws.",
    "authority": "Responsibility is shared between the Régie du bâtiment du Québec and municipalities. Ask the municipality which construction bylaw applies to the particular home; do not assume the provincial Building chapter governs every residential building.",
    "links": [
      {
        "label": "Québec · Construction Code consolidation",
        "url": "https://www.legisquebec.gouv.qc.ca/en/document/cr/B-1.1,%20r.%202",
        "type": "Official government source"
      },
      {
        "label": "Québec · 2026 regulation extending the transition (PDF)",
        "url": "https://www.publicationsduquebec.gouv.qc.ca/fileadmin/gazette/pdf_encrypte/lois_reglements/2026A/108390.pdf",
        "type": "Official government source"
      },
      {
        "label": "RBQ · building-code transition extended to October 17, 2027",
        "url": "https://www.rbq.gouv.qc.ca/salle-de-presse/les-nouvelles/nouvelles-detail/item/2026-08-26-prolongation-de-la-periode-transitoire-en-batiment-et-en-electricite-reglements-publies-pour-entree-en-vigueur/",
        "type": "Official regulator explanation"
      }
    ],
    "localLinks": [
      {
        "label": "Québec · Municipal construction bylaws and scope (French)",
        "url": "https://www.quebec.ca/habitation-territoire/amenagement-developpement-territoires/amenagement-territoire/guide-prise-decision-urbanisme/reglementation/reglement-construction",
        "type": "Official government source"
      }
    ],
    "guidance": "In French code documents, search for “sécheuse”, “séchage” and “évacuation”. In English documents, search for “laundry-drying equipment” or “clothes dryer”. Check the adopted edition and local scope before applying a provision.",
    "region": "Central",
    "checked": "November 30, 2026"
  }
};
