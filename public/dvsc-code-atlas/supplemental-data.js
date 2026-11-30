const CODE_LIBRARIES=[
  {
    "label": "ICC \u00b7 Code adoption lookup",
    "url": "https://www.iccsafe.org/products-and-services/i-codes/pmg-code-adoptions/",
    "type": "Model-code publisher",
    "note": "Check adoption resources, then use the official state sources above to confirm the applicable edition."
  },
  {
    "label": "UpCodes \u00b7 Jurisdiction code library",
    "url": "https://up.codes/codes",
    "type": "Independent code library",
    "note": "Choose the state or listed local jurisdiction and search for clothes dryer exhaust. Some features require an account."
  },
  {
    "label": "Municode \u00b7 Local ordinance library",
    "url": "https://library.municode.com/",
    "type": "Municipal code publisher",
    "note": "Choose your municipality and check building or mechanical code adoption ordinances and amendments."
  },
  {
    "label": "eCode360 \u00b7 Local code library",
    "url": "https://www.icccodesolutions.org/library/",
    "type": "Municipal code publisher",
    "note": "Find the municipality, then check its adoption provisions. A local ordinance library may not contain the adopted model-code text."
  },
  {
    "label": "American Legal Publishing \u00b7 Local code library",
    "url": "https://codelibrary.amlegal.com/",
    "type": "Municipal code publisher",
    "note": "Choose the state and municipality to find local adoption provisions and amendments."
  }
];
const TARGETED_RESOURCES={
  "MA": {
    "note": "Chelmsford enforces state codes. Its municipal bylaws are supplementary; they are not a separate mechanical code.",
    "links": [
      {
        "label": "Chelmsford \u00b7 Building Department / Code Enforcement",
        "url": "https://www.chelmsfordma.gov/123/Building-Department",
        "type": "Official local building department"
      },
      {
        "label": "Chelmsford \u00b7 Municipal bylaws on eCode360",
        "url": "https://ecode360.com/CH1747",
        "type": "Municipal code publisher"
      },
      {
        "label": "2021 IRC \u00b7 Chapter 15, find M1502 (base text only)",
        "url": "https://codes.iccsafe.org/content/IRC2021V3.0/chapter-15-exhaust-systems",
        "type": "Model-code publisher"
      }
    ]
  },
  "NY": {
    "note": "For New York City, including Manhattan, use NYC resources rather than the New York State code books. The chapter link includes MC 504, Clothes Dryer Exhaust; check the city\u2019s current amendments and project applicability.",
    "links": [
      {
        "label": "NYC \u00b7 Mechanical Code Chapter 5, find MC 504",
        "url": "https://www.nyc.gov/assets/buildings/apps/pdf_viewer/viewer.html?file=2022MC_Chapter5_ExhaustWB.pdf&section=conscode_2022",
        "type": "Official government code resource"
      },
      {
        "label": "NYC \u00b7 Construction codes and updates",
        "url": "https://www.nyc.gov/site/buildings/codes/2022-construction-codes.page",
        "type": "Official government code resource"
      }
    ]
  },
  "NC": {
    "note": "Use the 2018 North Carolina chapter with the current amendments linked by OSFM above. Availability of a newer code book does not establish its effective date.",
    "links": [
      {
        "label": "2018 NC Mechanical Code \u00b7 Chapter 5, find 504",
        "url": "https://codes.iccsafe.org/content/NCMC2018/chapter-5-exhaust-systems",
        "type": "Code publisher \u00b7 State edition"
      }
    ]
  },
  "VA": {
    "note": "Use the Virginia edition and applicable amendments, not the unamended model code.",
    "links": [
      {
        "label": "2021 Virginia Residential Code \u00b7 Chapter 15, find M1502",
        "url": "https://codes.iccsafe.org/content/VARC2021P1/chapter-15-exhaust-systems",
        "type": "Code publisher \u00b7 State edition"
      }
    ]
  },
  "RI": {
    "note": "Read the Rhode Island edition together with the active state amendments linked above.",
    "links": [
      {
        "label": "2021 RI Mechanical Code \u00b7 Chapter 5, find 504",
        "url": "https://codes.iccsafe.org/content/RIMC2021P1/chapter-5-exhaust-systems",
        "type": "Code publisher \u00b7 State edition"
      }
    ]
  }
};
