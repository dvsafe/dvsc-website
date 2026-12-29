const CITIES={
  "vancouver": {
    "name": "Vancouver",
    "province": "BC",
    "url": "https://vancouver.ca/your-government/vancouver-building-bylaw.aspx",
    "label": "Vancouver Building By-law and permit guidance",
    "note": "For properties within the City of Vancouver, use its own Building By-law, based on the BC code with Vancouver-specific provisions. The 2025 Building By-law 14343 generally took effect September 15, 2025. The City page provides code volumes, errata and transition provisions; confirm the applicable edition for the project. This route does not cover every municipality in Metro Vancouver."
  },
  "surrey": {
    "name": "Surrey",
    "province": "BC",
    "url": "https://www.surrey.ca/city-government/city-departments/planning-development",
    "label": "Surrey Building Division",
    "note": "Surrey’s Building Division administers permits and inspections under the BC Building Code and City bylaws. Use Surrey for properties within its municipal boundaries, not the City of Vancouver’s separate by-law."
  },
  "victoria": {
    "name": "Victoria",
    "province": "BC",
    "url": "https://www.victoria.ca/building-business/permits-development-construction/building-renovating/apply-permit/building",
    "label": "Victoria building permits and code guidance",
    "note": "The City’s permit page identifies the BC Building Code and local building bylaw. This is the City of Victoria route; other Greater Victoria municipalities have their own permitting offices."
  },
  "calgary": {
    "name": "Calgary",
    "province": "AB",
    "url": "https://www.calgary.ca/development/permits/mechanical.html",
    "label": "Calgary mechanical permits",
    "note": "Use the City’s mechanical-permit office to confirm requirements for dryer-exhaust alterations within Calgary. The City reviews building work against the National Building Code – Alberta Edition; nearby municipalities are separate authorities."
  },
  "edmonton": {
    "name": "Edmonton",
    "province": "AB",
    "url": "https://www.edmonton.ca/residential_neighbourhoods/heating-ventilation-permit",
    "label": "Edmonton residential heating and ventilation permits",
    "note": "The City provides an HVAC-permit route for ventilation installation, repair and alteration. Ask how the proposed dryer-exhaust work fits the permit scope. This route is for Edmonton properties, not the entire metropolitan area."
  },
  "winnipeg": {
    "name": "Winnipeg",
    "province": "MB",
    "url": "https://www.winnipeg.ca/building-development/building-renovating/trade-information-contractor-licensing/mechanical-information-centre",
    "label": "Winnipeg Mechanical Information Centre",
    "note": "The City provides mechanical and residential ventilation documents, code interpretations and permit contacts. Confirm the requirements for the building and proposed dryer-exhaust work; surrounding municipalities use their own routes."
  },
  "saskatoon": {
    "name": "Saskatoon",
    "province": "SK",
    "url": "https://www.saskatoon.ca/services-residents/homebuilding-renovations-improvements/getting-started/building-permits",
    "label": "Saskatoon Building Standards and permits",
    "note": "Start with Saskatoon Building Standards for municipal permit and inspection questions. Its permit framework includes the provincial Construction Codes Act, adopted national code and City building bylaw. This route covers City properties, not surrounding rural municipalities."
  },
  "regina": {
    "name": "Regina",
    "province": "SK",
    "url": "https://www.regina.ca/bylaws-permits-licences/building-demolition/building-demo-permits/",
    "label": "Regina building permits and inspections",
    "note": "Use Regina’s building-permit office for work within city limits. Its mechanical inspection service includes residential and commercial ventilation; ask which permit and inspection requirements apply to the proposed dryer-exhaust work."
  },
  "toronto": {
    "name": "Toronto",
    "province": "ON",
    "url": "https://www.toronto.ca/services-payments/building-construction/building-permit/",
    "label": "Toronto Building · permits and inspections",
    "note": "Toronto Building reviews work under the Ontario Building Code and applicable municipal rules. Use this route for properties within the City of Toronto; surrounding Greater Toronto Area municipalities have their own building departments."
  },
  "ottawa": {
    "name": "Ottawa",
    "province": "ON",
    "url": "https://ottawa.ca/en/planning-development-and-construction/building-and-renovating/frequently-asked-questions/building-permits",
    "label": "Ottawa · Building Code Services",
    "note": "Ottawa Building Code Services handles municipal building permits and inspections under the Ontario Building Code. Confirm the proposed dryer-exhaust work with the City using the property address; this route does not cover Gatineau or neighbouring municipalities."
  },
  "mississauga": {
    "name": "Mississauga",
    "province": "ON",
    "url": "https://www.mississauga.ca/services-and-programs/building-and-renovating/building-permits/",
    "label": "Mississauga · building permits",
    "note": "Use Mississauga’s building department for city properties. The City reviews Ontario Building Code compliance and offers HVAC permit inspections. Confirm whether the proposed exhaust installation or alteration requires a permit."
  },
  "brampton": {
    "name": "Brampton",
    "province": "ON",
    "url": "https://www.brampton.ca/EN/residents/Building-Permits/homeowners/Pages/welcome.aspx",
    "label": "Brampton · residential building permits",
    "note": "Brampton reviews residential permit plans under the Ontario Building Code, zoning by-laws and other applicable rules. Use this city route for Brampton properties, rather than assuming one building-permit office covers the whole Peel region."
  },
  "hamilton": {
    "name": "Hamilton",
    "province": "ON",
    "url": "https://www.hamilton.ca/build-invest-grow/construction-renovation/residential-building-renovation/building-permit",
    "label": "Hamilton · Building Division",
    "note": "Hamilton’s Building Division reviews Ontario Building Code compliance, including applicable HVAC requirements. Ask about the specific dryer-exhaust work and property address; neighbouring municipalities are separate permit jurisdictions."
  },
  "montreal": {
    "name": "Montréal",
    "province": "QC",
    "url": "https://montreal.ca/en/how-to/renovate-interior-building",
    "label": "Montréal · select your borough’s permit requirements",
    "note": "Select the property’s borough to find the appropriate permit counter and renovation rules. Provincial requirements and applicable city or borough regulations must be considered together. The Greater Montréal region includes separate municipalities; do not use a Montréal borough office for a property outside the city."
  },
  "quebec-city": {
    "name": "Québec City",
    "province": "QC",
    "url": "https://www.ville.quebec.qc.ca/services/assistant-permis/",
    "label": "Québec City · address-based permit assistant (French)",
    "note": "Use the City’s Assistant-permis with the property address to identify local permit guidance. Confirm the applicable provincial and municipal construction requirements with the City; the provincial framework alone does not settle every building’s scope or local rules."
  },
  "laval": {
    "name": "Laval",
    "province": "QC",
    "url": "https://www.laval.ca/organisation-municipale/administration-municipale/services-municipaux/urbanisme/",
    "label": "Laval · Urbanisme and construction permits (French)",
    "note": "Laval’s Service de l’urbanisme administers construction and renovation permits. Ask the City to confirm applicable municipal and provincial requirements for the building and proposed exhaust work. Laval is a separate municipality from Montréal."
  },
  "halifax-regional-municipality": {
    "name": "Halifax Regional Municipality",
    "province": "NS",
    "url": "https://www.halifax.ca/home-property/building-development-permits",
    "label": "HRM · Building and development permits",
    "note": "Start with Halifax Regional Municipality's permit service for properties within HRM, including Halifax and Dartmouth. The regional municipality administers building approvals under Nova Scotia's framework; a Halifax mailing address alone does not establish jurisdiction."
  },
  "moncton": {
    "name": "Moncton",
    "province": "NB",
    "url": "https://www.moncton.ca/en/building-permits",
    "label": "Moncton · Building and development permits",
    "note": "The City's Planning and Development Department issues building permits within Moncton. Its permit page also flags the January 1, 2027 national-code change. Nearby municipalities are separate jurisdictions; use the property's municipality, not the broader Moncton area."
  },
  "fredericton": {
    "name": "Fredericton",
    "province": "NB",
    "url": "https://www.fredericton.ca/business-development/permits-licenses/building-permits",
    "label": "Fredericton · Building permits and inspections",
    "note": "The City's Building Inspections Division reviews construction for building-code compliance, alongside planning and engineering reviews. Use this route for Fredericton properties; surrounding communities may use a different municipality or regional service commission."
  },
  "st-john-s": {
    "name": "St. John's",
    "province": "NL",
    "url": "https://www.stjohns.ca/business-development/apply-for-a-permit-or-licence/building-permits/",
    "label": "St. John's · Building permits and inspections",
    "note": "The City's published Building By-law 1438 cites NBC 2020, while the provincial route identifies a newer edition within provincial scope. Confirm the applicable edition and any provincial review with City Building Inspection for the property and proposed work; do not assume the provincial edition automatically governs every home.",
    "additionalLinks": [
      {
        "url": "https://apps.stjohns.ca/bylaws.nsf/nwByLawNum/1438",
        "label": "City Building By-law 1438 · applicable codes",
        "type": "Official municipal bylaw · see section 46"
      }
    ]
  },
  "charlottetown": {
    "name": "Charlottetown",
    "province": "PE",
    "url": "https://www.charlottetown.ca/contact_us/planning___heritage_department",
    "label": "Charlottetown · Planning and Heritage Department",
    "note": "Charlottetown issues its own building and development permits. Contact the City's Planning and Heritage Department for the applicable code and permit route within city limits; other PEI communities may use provincial building-permit services."
  },
  "whitehorse": {
    "name": "Whitehorse",
    "province": "YT",
    "url": "https://www.whitehorse.ca/business-in-whitehorse/zoning/new-builds-renovations/permits-information/",
    "label": "Whitehorse · Building permits and code information",
    "note": "The City issues building permits within Whitehorse city limits under Yukon building standards and City bylaws. Outside city limits, use the Government of Yukon building-permit route. Development approval may be a separate step."
  },
  "yellowknife": {
    "name": "Yellowknife",
    "province": "NT",
    "url": "https://www.yellowknife.ca/building-and-renovations/building-permits",
    "label": "Yellowknife · Building permits and Building By-law 5058",
    "note": "City Planning and Development handles building permits and inspections within Yellowknife. Building By-law 5058 adopts NBC 2020 with local modifications, and the City's permit categories include mechanical-system installations and alterations. Confirm any additional territorial review with the City.",
    "additionalLinks": [
      {
        "url": "https://www.yellowknife.ca/city-bylaws/5058",
        "label": "Yellowknife Building By-law 5058",
        "type": "Official municipal bylaw"
      }
    ]
  },
  "iqaluit": {
    "name": "Iqaluit",
    "province": "NU",
    "url": "https://iqaluit.ca/node/220",
    "label": "Iqaluit · Planning and development permits",
    "note": "The City handles development approval; building permits are issued separately by Nunavut's Office of the Chief Building Official. Obtain any required City development approval before applying for the territorial building permit. Use the Nunavut building-permit link for construction-code review.",
    "additionalLinks": [
      {
        "url": "https://www.gov.nu.ca/en/service-nunavut/building-permits",
        "label": "Nunavut · apply for the building permit",
        "type": "Official territorial building authority"
      }
    ]
  }
};
