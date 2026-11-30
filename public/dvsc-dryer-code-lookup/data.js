const DVSC_DATA = [
  {
    "id": "samsungtest",
    "brand": "Samsung",
    "codes": [
      "0",
      "End",
      "Ct"
    ],
    "title": "Ct; 0 / End",
    "scope": "DVE45R6300*, DVG45R6300*, DVE45R6100*, DVG45R6100* for Ct and 0; End is a general Samsung support variant.",
    "kind": "Test result / test condition",
    "lines": [
      "<b>Ct:</b> The dryer’s temperature prevents a valid test. For the listed families, let it rest for an hour at room temperature (41-95°F), then repeat the manual’s test.",
      "<b>0 / End:</b> Normal vent-test result. The model manual notes that slight restriction may still exist. End is a general-support variant."
    ],
    "action": "Use the model’s vent-test instructions.",
    "sources": [
      "2",
      "21"
    ],
    "category": "Status / test result",
    "route": "Owner action",
    "page": 38
  },
  {
    "id": "geprofile",
    "brand": "GE Profile",
    "codes": [
      "00",
      "01",
      "02",
      "03"
    ],
    "title": "Vent Health results",
    "scope": "GE Profile PTD70EBPTDG: model-linked manual 49-3000244 Rev 11, p.12. Also equipped models using this manual; some use SmartHQ.",
    "kind": "Test result / test condition",
    "lines": [
      "<b>00:</b> Invalid test associated with ambient temperature above 85°F.",
      "<b>01:</b> Normal test result.",
      "<b>02:</b> Vent condition may impair performance; assess and service as needed.",
      "<b>03 / Vent Blocked:</b> Highly restricted exhaust; servicing is needed."
    ],
    "action": "00: repeat under the manual’s temperature conditions. 01: no vent servicing indicated by this test. 02 or 03: arrange vent assessment and servicing.",
    "sources": [
      "22",
      "70"
    ],
    "category": "Status / test result",
    "route": "Owner action + Vent / airflow servicing",
    "page": 22
  },
  {
    "id": "fisher",
    "brand": "Fisher & Paykel",
    "codes": [
      "16"
    ],
    "title": "Fault code 16",
    "scope": "DEGX1, DGGX1, DEGX2, DGGX2; service manual 517760B, July 2004 / January 2006 reprint.",
    "kind": "Airflow / filter warning",
    "lines": [
      "The dryer reports an airflow restriction. Code 16 is the manual’s fault identifier; the panel indication varies."
    ],
    "action": "Follow the lint-bucket and filter-care instructions. Arrange vent servicing if the warning continues; appliance repair may also be needed.",
    "sources": [
      "25"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing + Appliance repair",
    "page": 15
  },
  {
    "id": "amana",
    "brand": "Amana",
    "codes": [
      "AF",
      "F4E3",
      "F4 E3",
      "Check Vent"
    ],
    "title": "AF / F4E3 / F4 E3 / Check Vent",
    "scope": "Equipped dryers; manufacturer support confirms the meanings.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Restricted airflow."
    ],
    "action": "Follow filter-care instructions. Check accessible ductwork for crushing or kinks. Arrange exhaust-system servicing if the warning remains.",
    "sources": [
      "7",
      "38"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 7
  },
  {
    "id": "maytag",
    "brand": "Maytag",
    "codes": [
      "AF",
      "F4E3",
      "F4 E3",
      "Check Vent"
    ],
    "title": "AF / F4E3 / F4 E3 / Check Vent",
    "scope": "Equipped dryers; manufacturer support, not a complete model list.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Restricted airflow."
    ],
    "action": "Follow the lint-filter care instructions. Arrange vent servicing if the warning persists.",
    "sources": [
      "5",
      "6"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 32
  },
  {
    "id": "whirlpool",
    "brand": "Whirlpool",
    "codes": [
      "AF",
      "F4E3",
      "F4 E3",
      "Check Vent"
    ],
    "title": "AF / F4E3 / F4 E3 / Check Vent",
    "scope": "Standalone vented dryers covered by Whirlpool dryer support. For other platforms, see <link href=\"#whirlpoolblower\" color=\"#175478\">All-In-One / Laundry Tower</link> or <link href=\"#final_whirlpool_hp_air\" color=\"#175478\">HybridCare heat-pump</link>.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Restricted airflow.",
      "Clearing the display does not establish that airflow has improved."
    ],
    "action": "Follow the lint-filter care instructions. Arrange vent servicing if the warning persists.",
    "sources": [
      "3",
      "4"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 44
  },
  {
    "id": "speedqueen",
    "brand": "Speed Queen",
    "codes": [
      "AIR FLOW 1 ERROR",
      "AIR FLOW 2 ERROR",
      "AIR FLOW ERROR"
    ],
    "title": "AIR FLOW errors",
    "scope": "Commercial Quantum Platinum controls, manual D516168ENR4. Not residential Speed Queen.",
    "kind": "Fault",
    "lines": [
      "<b>AIR FLOW 1 ERROR:</b> Starting one minute after entering Start, Pause or End of Cycle mode, the switch is sensed closed for 30 consecutive seconds instead of opening.",
      "<b>AIR FLOW 2 ERROR:</b> After starting or restarting, the switch has not closed within five seconds of the fan reaching 90% rated speed.",
      "<b>AIR FLOW ERROR:</b> Five airflow-switch bounces occur within five minutes. The control disables heat for the rest of the cycle.",
      "These are commercial airflow-switch faults. Vent servicing alone may not resolve them."
    ],
    "action": "Arrange commercial appliance repair and an airflow-system assessment.",
    "sources": [
      "34"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing + Appliance repair",
    "page": 43
  },
  {
    "id": "samsung",
    "brand": "Samsung",
    "codes": [
      "C8",
      "C80",
      "C9",
      "C90",
      "Cg",
      "Clg",
      "CL9",
      "C8o",
      "C9o",
      "Cl9"
    ],
    "title": "Clg / Cg, C80 / C8, C90 / C9",
    "scope": "DVE45R6300*, DVG45R6300*, DVE45R6100*, DVG45R6100*.",
    "kind": "Vent-test result",
    "lines": [
      "Vent blockage test indicates inadequate exhaust flow.",
      "Samsung general support also lists CL9, C8o and C9o, with capitalization variants. Match the exact model instructions."
    ],
    "action": "Arrange exhaust-system servicing; follow the owner's lint-filter care instructions.",
    "sources": [
      "2",
      "21",
      "42"
    ],
    "category": "Status / test result",
    "route": "Owner action + Vent / airflow servicing",
    "page": 39
  },
  {
    "id": "insignia",
    "brand": "Insignia",
    "codes": [
      "C9",
      "E4",
      "E5"
    ],
    "title": "C9 / E4 / E5",
    "scope": "NS-FDRE67WH8A-C, NS-FDRE67WH8A, NS-FDRG67WH8A; user guide V7.",
    "kind": "Electronic / sensor fault",
    "lines": [
      "C9: control-board failure. E4: humidity-sensor failure. E5: temperature-sensor failure. These are appliance faults, not dedicated airflow warnings."
    ],
    "action": "For C9 or E5, stop using the dryer and request service. E4 also requires service; the manual permits a timed cycle, but automatic drying can over-dry the load.",
    "sources": [
      "28"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 25
  },
  {
    "id": "midea",
    "brand": "Midea",
    "codes": [
      "C9",
      "E4",
      "E5",
      "Clean Filter"
    ],
    "title": "C9 / E4 / E5",
    "scope": "MLE45N1BWW, MLG45N1BWW, MLE45N3BWW, MLG45N3BWW; official 7.5-cu.-ft. dryer manual.",
    "kind": "Mixed faults / maintenance messages",
    "lines": [
      "C9: circuit-board fault. E4: humidity-sensor fault. E5: temperature-sensor fault.",
      "<b>Clean Filter:</b> On these Midea models, the light flashes ten times at power-on as a maintenance reminder. It does not establish measured exhaust restriction."
    ],
    "action": "For C9 or E5, stop use and arrange appliance servicing. For E4, request service; the manual permits timed drying while noting the over-drying risk.",
    "sources": [
      "29"
    ],
    "category": "Fault / maintenance message (see each display)",
    "route": "Owner action for filter reminder; appliance repair for faults",
    "page": 34
  },
  {
    "id": "ge",
    "brand": "GE",
    "codes": [
      "Check Vent",
      "VENT BLOCKED"
    ],
    "title": "Check Vent / VENT BLOCKED",
    "scope": "Equipped dryers; exact model coverage must be checked.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Low exhaust airflow or blockage alert."
    ],
    "action": "Arrange prompt exhaust-system inspection and servicing.",
    "sources": [
      "8",
      "23"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 21
  },
  {
    "id": "kenmore",
    "brand": "Kenmore",
    "codes": [
      "CHECK VENT"
    ],
    "title": "CHECK VENT",
    "scope": "Electric 796.8002#9## / 796.8027#9##; gas 796.9002#9## / 796.9027#9##. The manual defines # as a color number.",
    "kind": "Airflow / filter warning",
    "lines": [
      "In the cited manual, a blinking indicator signals serious home-exhaust restriction."
    ],
    "action": "Arrange exhaust-system servicing.",
    "sources": [
      "11"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 26
  },
  {
    "id": "bosch",
    "brand": "Bosch",
    "codes": [
      "CLn",
      "E:03",
      "E:12"
    ],
    "title": "E:12 / E:03 / CLn",
    "scope": "Vented electric-dryer platform documented in Bosch manual 9000407521_A (June 2009). Not the condensation-drainage platform below.",
    "kind": "Mixed faults / maintenance messages",
    "lines": [
      "<b>E:12:</b> A stopped cycle may involve restricted exhaust, inadequate room ventilation or another fault.",
      "<b>E:03:</b> Drying took too long or the load did not reach the selected dryness. Several causes are possible.",
      "<b>CLn:</b> Lint-filter attention is needed."
    ],
    "action": "Follow the filter-care instructions. Persistent warnings need vent servicing and/or appliance repair.",
    "sources": [
      "10"
    ],
    "category": "Fault / maintenance message (see each display)",
    "route": "Owner action + Vent / airflow servicing + Appliance repair",
    "page": 10
  },
  {
    "id": "lg",
    "brand": "LG",
    "codes": [
      "d75",
      "d80",
      "d85",
      "d90",
      "d95",
      "Flow Sense"
    ],
    "title": "d80 / d90 / d95 / Flow Sense",
    "scope": "DLE3600*, DLG3601*, DLEX4000*, DLGX4001*, DLEX4200*, DLGX4201*, DLEX4500*, DLGX4501*.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Exhaust restriction warning.",
      "<b>d85:</b> Confirmed by LG US support, but not assigned to the eight families above. Match the exact model instructions.",
      "<b>d75:</b> Confirmed in LG's general support information, but not mapped to the eight model families above. Check the exact model manual. The asterisk (*) preserves the manufacturer's model-family notation.",
      "On some gas dryers, LG also lists a gas-supply issue as a possible d80 cause. Do not assume every d80 is caused solely by lint.",
      "<b>Flow Sense display:</b> In the installation test, DLE3600* / DLG3601* show no bars for adequate airflow and four bars for severe restriction. DLEX4000* / DLGX4001* / DLEX4200* / DLGX4201* / DLEX4500* / DLGX4501* use a single LED: off at test completion means adequate airflow; on means severe restriction. Some restriction can remain even with a normal result."
    ],
    "action": "The cited manual directs owners to stop using the dryer until the restricted exhaust has been serviced.",
    "sources": [
      "1",
      "20",
      "48",
      "411"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 28
  },
  {
    "id": "electrolux",
    "brand": "Electrolux",
    "codes": [
      "EF1"
    ],
    "title": "EF1",
    "scope": "Manufacturer dryer support confirms the meaning; multiple models; not a model-specific confirmation.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Ventilation blockage."
    ],
    "action": "Follow filter-care instructions and arrange servicing of the exhaust path.",
    "sources": [
      "9"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 14
  },
  {
    "id": "frigidaire",
    "brand": "Frigidaire",
    "codes": [
      "EF1",
      "E65"
    ],
    "title": "EF1",
    "scope": "FFLG3900UW laundry-center wiring/technical document, dryer error table p. 7.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Ventilation-blocked fault.",
      "<b>E65:</b> In this same table, the heater thermostat has opened/tripped. This is a thermal fault requiring diagnosis; the table does not establish an obstructed vent as the sole cause. Meanings on other Frigidaire platforms must be checked separately."
    ],
    "action": "EF1: arrange exhaust-system servicing. E65: arrange appliance repair; an airflow assessment may also be needed.",
    "sources": [
      "27"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing for EF1; appliance repair for E65",
    "page": 20
  },
  {
    "id": "asko",
    "brand": "ASKO",
    "codes": [
      "F30"
    ],
    "title": "F30",
    "scope": "T754 W; original owner manual, troubleshooting section.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "The program has exceeded its maximum allowed duration. This is a time-limit fault, not a specific measurement of exhaust blockage."
    ],
    "action": "Attend to the lint filter as directed in the manual. Persistent faults need appliance assessment.",
    "sources": [
      "24"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 9
  },
  {
    "id": "miele",
    "brand": "Miele",
    "codes": [
      "F66",
      "Clean out airways",
      "F066",
      "F 066"
    ],
    "title": "F66 / F066 / Clean out airways",
    "scope": "F66 / Clean out airways: Miele dryer support. F066: TXD 160 WP heat-pump dryer, manual 12 123 871.",
    "kind": "Airflow / filter warning",
    "lines": [
      "<b>F66 / Clean out airways:</b> Restricted airflow through filters or internal air paths. Heat-pump models do not use an outdoor dryer exhaust duct.",
      "<b>F066 / F 066:</b> On TXD 160 WP, the manual identifies lint or detergent residue restricting the internal system. Follow both lint-filter and lower-base (plinth) filter care instructions."
    ],
    "action": "Perform the filter care allowed by your manual. Arrange appliance repair if the warning returns.",
    "sources": [
      "12",
      "13",
      "69"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 36
  },
  {
    "id": "beko",
    "brand": "Beko",
    "codes": [
      "Filter warning symbols"
    ],
    "title": "Filter warning symbols",
    "scope": "HPD24414W2, using its cited owner's manual.",
    "kind": "Maintenance / filter message",
    "lines": [
      "The manual describes an end-of-program filter reminder and a periodic filter-drawer/heat-exchanger reminder."
    ],
    "action": "Perform the owner's specified filter maintenance. Persistent poor performance warrants servicing.",
    "sources": [
      "14"
    ],
    "category": "Maintenance reminder",
    "route": "Owner action; appliance repair if unresolved",
    "page": 10
  },
  {
    "id": "blomberg",
    "brand": "Blomberg",
    "codes": [
      "Filter cleaning",
      "Drying LED flashes"
    ],
    "title": "Filter cleaning indicator",
    "scope": "DV17542; original owner manual.",
    "kind": "Maintenance / filter message",
    "lines": [
      "A steady end-of-cycle filter indication is a maintenance reminder. A flashing indication has two listed possible causes: the filter needs servicing, or the filter mesh is clogged. It does not distinguish which cause is present.",
      "<b>Drying LED flashes:</b> The same manual identifies a heat-sensor failure. Turn the dryer off, remove the load and arrange authorized appliance servicing. This is not a dedicated vent-blockage code."
    ],
    "action": "Perform the specified filter servicing. Persistent warnings or poor drying need further assessment.",
    "sources": [
      "26"
    ],
    "category": "Fault / maintenance message (see each display)",
    "route": "Owner action; appliance repair for flashing Drying LED",
    "page": 10
  },
  {
    "id": "admiral",
    "brand": "Admiral",
    "codes": [],
    "title": "Symptom-based lookup",
    "scope": "AD-1 platform; original Admiral manual 53-4623, Form A/05/04. Document-specific symptom guidance.",
    "kind": "Symptom guidance",
    "lines": [
      "No dedicated airflow error code is published in the reviewed manual. Poor drying and no-heat symptoms are addressed through troubleshooting."
    ],
    "action": "Persistent poor performance calls for assessment of the filter and exhaust system.",
    "sources": [
      "30"
    ],
    "category": "Model / symptom guidance",
    "route": "Owner action + Vent / airflow servicing",
    "page": 7
  },
  {
    "id": "hotpoint",
    "brand": "Hotpoint",
    "codes": [],
    "title": "Symptom-based lookup",
    "scope": "HTX26EASWWW official product support links to manual 49-3000367 Rev 2. US model; not unrelated UK Hotpoint platforms.",
    "kind": "Symptom guidance",
    "lines": [
      "No dedicated airflow code is published in this reviewed manual. Slow drying can involve improper or obstructed ducting."
    ],
    "action": "Arrange exhaust-system assessment if filter care does not resolve slow drying.",
    "sources": [
      "31",
      "32"
    ],
    "category": "Model / symptom guidance",
    "route": "Vent / airflow servicing",
    "page": 25
  },
  {
    "id": "roper",
    "brand": "Roper",
    "codes": [],
    "title": "Symptom-based lookup",
    "scope": "RED4516FW; official model-linked Use and Care Guide.",
    "kind": "Symptom guidance",
    "lines": [
      "The reviewed guide uses drying-performance and airflow troubleshooting rather than a dedicated airflow code."
    ],
    "action": "Have persistent long drying times assessed; attend to the filter as instructed.",
    "sources": [
      "33"
    ],
    "category": "Model / symptom guidance",
    "route": "Owner action + Vent / airflow servicing",
    "page": 37
  },
  {
    "id": "kenmoreaf",
    "brand": "Kenmore",
    "codes": [
      "AF"
    ],
    "title": "AF",
    "scope": "Elite Oasis 110.C6706 series; use and care manual p. 20 (Canadian model family).",
    "kind": "Airflow / filter warning",
    "lines": [
      "Low airflow condition."
    ],
    "action": "Follow lint-filter care instructions; arrange exhaust servicing if the condition persists.",
    "sources": [
      "35"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 25
  },
  {
    "id": "bosche01",
    "brand": "Bosch",
    "codes": [
      "E:01",
      "E01"
    ],
    "title": "E:01 / E01",
    "scope": "WTMC8521UC / WTMC8520UC; original manual reproduced by ManualsDir, p. 22.",
    "kind": "Airflow / filter warning",
    "lines": [
      "An interrupted program may involve a dirty filter, blocked or overlong exhaust duct, inadequate room ventilation, or a program malfunction."
    ],
    "action": "Service the filter and exhaust as the manual directs; seek appliance service if unresolved.",
    "sources": [
      "36"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing + Appliance repair",
    "page": 11
  },
  {
    "id": "lgfilter",
    "brand": "LG",
    "codes": [
      "F0",
      "Insert Filter",
      "Check Filter"
    ],
    "title": "F0 / INSERT FILTER; Check Filter",
    "scope": "Official LG general dryer support; multiple equipped models.",
    "kind": "Maintenance / filter message",
    "lines": [
      "<b>F0 / FO / INSERT FILTER:</b> The filter is absent or not seated correctly. <b>Check Filter:</b> A routine reminder before use, not proof of a blocked vent."
    ],
    "action": "Seat the filter as directed. If F0 persists, arrange appliance service. Follow the owner maintenance instructions for a reminder.",
    "sources": [
      "1"
    ],
    "category": "Maintenance reminder",
    "route": "Owner action + Appliance repair",
    "page": 29
  },
  {
    "id": "mielef55",
    "brand": "Miele",
    "codes": [
      "F55"
    ],
    "title": "F55",
    "scope": "Official US dryer support; residual-moisture programs, multiple equipped models.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "Laundry has not dried within the 180-minute maximum time described in this article."
    ],
    "action": "Check permitted load size, how wet the load is, and filter condition. Request Miele service if persistent.",
    "sources": [
      "41"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 36
  },
  {
    "id": "amanaextra",
    "brand": "Amana",
    "codes": [
      "F30",
      "F:30"
    ],
    "title": "F30 / F:30",
    "scope": "Amana legacy electronic-control platform, tech sheet W10258382B; service-test display only.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Restricted airflow detected during diagnostic testing."
    ],
    "action": "Arrange assessment of the filter and exhaust path, including kinks and outlet blockage.",
    "sources": [
      "53"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 8
  },
  {
    "id": "whirlpoolf30",
    "brand": "Whirlpool",
    "codes": [
      "F30",
      "F:30"
    ],
    "title": "F30 / F:30",
    "scope": "Whirlpool Duet Sport electronic-control platform, tech sheet W10177459A; service-test display only.",
    "kind": "Service-test fault",
    "lines": [
      "Restricted airflow detected during diagnostic testing."
    ],
    "action": "Attend to the filter and arrange exhaust-system servicing if persistent.",
    "sources": [
      "71"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing",
    "page": 47
  },
  {
    "id": "maytagf30",
    "brand": "Maytag",
    "codes": [
      "F30"
    ],
    "title": "F30",
    "scope": "Official Commercial Grade Residential Dryer support; exact models not listed.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Restricted airflow."
    ],
    "action": "Arrange filter and exhaust-path assessment.",
    "sources": [
      "40"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 33
  },
  {
    "id": "samsungheat",
    "brand": "Samsung",
    "codes": [
      "HC",
      "hE",
      "HC4",
      "1 HC"
    ],
    "title": "HC / hE / HC4 / 1 HC",
    "scope": "Samsung US general dryer support; confirm the actual model and dryer type. For heat-pump models, see <link href=\"#audit_samsung_hybrid\" color=\"#175478\">DV45DG6000**</link> or <link href=\"#audit_samsung_heatpump\" color=\"#175478\">DV22N685*H* / DV22N680*H*</link>.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "Heating/overtemperature error; restricted airflow can trap heat. Samsung also notes some electric cases involve insufficient heat from low voltage."
    ],
    "action": "Arrange appropriate airflow and appliance assessment; electrical supply issues require an electrician.",
    "sources": [
      "42"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing + Appliance repair + Electrical assessment",
    "page": 42
  },
  {
    "id": "samsungtemp",
    "brand": "Samsung",
    "codes": [
      "tS",
      "t5",
      "tC",
      "tO",
      "t0",
      "tE",
      "tE3",
      "tC5",
      "tCS",
      "1 tC",
      "1tC5",
      "1tCS"
    ],
    "title": "Temperature-code family",
    "scope": "Samsung US general dryer support; confirm the actual model and dryer type. For heat-pump models, see <link href=\"#audit_samsung_hybrid\" color=\"#175478\">DV45DG6000**</link> or <link href=\"#audit_samsung_heatpump\" color=\"#175478\">DV22N685*H* / DV22N680*H*</link>.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "Temperature or temperature-sensor fault; trapped heat from restrictions is one possible cause."
    ],
    "action": "Have the filter/exhaust path assessed where applicable; persistent errors require appliance service.",
    "sources": [
      "42"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing + Appliance repair",
    "page": 42
  },
  {
    "id": "samsungconditions",
    "brand": "Samsung",
    "codes": [
      "dc",
      "C1",
      "CL1"
    ],
    "title": "dc / C1 / CL1",
    "scope": "Vent Blockage test on equipped dryers; official support article.",
    "kind": "Test result / test condition",
    "lines": [
      "dc: door open. C1 or CL1: laundry detected inside the drum."
    ],
    "action": "Close the door and empty the drum before repeating the model-specific test.",
    "sources": [
      "2"
    ],
    "category": "Status / test result",
    "route": "Owner action",
    "page": 40
  },
  {
    "id": "kitchenaid",
    "brand": "KitchenAid",
    "codes": [
      "PF",
      "E1",
      "E2",
      "E3"
    ],
    "title": "Ensemble power and sensor messages",
    "scope": "KGHS01PMT/WH and KEHS01PMT/WH; original technical education, p.6-2. Not all KitchenAid dryers.",
    "kind": "Fault / power interruption",
    "lines": [
      "<b>PF:</b> Power interrupted the cycle.",
      "<b>E1 / E2:</b> Temperature sensor open/short, respectively.",
      "<b>E3:</b> Keypad or software mismatch; service-test display only."
    ],
    "action": "PF: follow the manual to resume or cancel. E1, E2 or E3: appliance repair.",
    "sources": [
      "72"
    ],
    "category": "Fault / warning",
    "route": "Owner action for PF; appliance repair for faults",
    "page": 27
  },
  {
    "id": "haier",
    "brand": "Haier",
    "codes": [
      "E6"
    ],
    "title": "E6",
    "scope": "HLTD500AEW, HLTD500AGW and HLTD500ACW; January 2015 manual 0180800442A.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Airflow problem: the dryer has detected that air is not flowing."
    ],
    "action": "Attend to the lint screen and check the exhaust for obvious blockage. Request service if persistent.",
    "sources": [
      "64"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Vent / airflow servicing + Appliance repair",
    "page": 23
  },
  {
    "id": "crosley",
    "brand": "Crosley",
    "codes": [
      "Check Vent"
    ],
    "title": "Check Vent",
    "scope": "Equipped electric dryers covered by owner manual W11744326B, p. 18. Document-specific reference; indicator-equipped models only.",
    "kind": "Airflow / filter warning",
    "lines": [
      "The external vent may be crushed or blocked."
    ],
    "action": "Arrange exhaust-system inspection and servicing.",
    "sources": [
      "45"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 11
  },
  {
    "id": "whirlpoolblower",
    "brand": "Whirlpool",
    "codes": [
      "F4E3",
      "F4 E3"
    ],
    "title": "F4E3: other platforms",
    "scope": "All-In-One Washer Dryer and Laundry Tower dryer support pages.",
    "kind": "Platform-specific appliance fault",
    "lines": [
      "All-In-One: dryer blower motor/fan failure indication. Laundry Tower: current support lists main heater as a potential cause. Neither should be assigned the standalone-dryer airflow definition."
    ],
    "action": "Follow the matching reset instructions; arrange appliance service if unresolved.",
    "sources": [
      "47",
      "56"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 47
  },
  {
    "id": "kenmored",
    "brand": "Kenmore",
    "codes": [
      "d80",
      "d90",
      "d95"
    ],
    "title": "d80 / d90 / d95",
    "scope": "796.8156*, 796.9156*, 796.8146*, 796.9146*, 796.8136*, 796.9136*; original guide MFL70442637.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Severe external exhaust restriction warning; manual describes approximately 80-95% blockage."
    ],
    "action": "Stop using the dryer until the exhaust has been serviced as directed by the manual.",
    "sources": [
      "49"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 26
  },
  {
    "id": "samsungicon",
    "brand": "Samsung",
    "codes": [
      "Vent Check"
    ],
    "title": "Vent Check icon",
    "scope": "Equipped dryers described in Samsung US icon support. Multiple equipped models.",
    "kind": "Airflow / filter warning",
    "lines": [
      "Lights at about 60% exhaust blockage; blinks for three hours after a cycle at about 80%, according to Samsung."
    ],
    "action": "Arrange exhaust-system assessment and servicing.",
    "sources": [
      "50"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing",
    "page": 42
  },
  {
    "id": "boschcond",
    "brand": "Bosch",
    "codes": [
      "E01",
      "E02",
      "E03"
    ],
    "title": "E01 / E02 / E03",
    "scope": "Equipped Bosch dryers covered by US lint-filter and condensation-drainage support. Confirm the exact model; not the vented E:03 platform.",
    "kind": "Filter / condensation-drain fault",
    "lines": [
      "E01/E02: blocked lint filter, including residue. E03: blocked or kinked condensation drainage hose.",
      "Bosch’s general dryer overview gives a conflicting E02 explanation and links to dishwasher guidance. Confirm the exact dryer model manual; do not treat that overview as a verified alternate dryer diagnosis."
    ],
    "action": "Service the filter or drainage path according to the matching model instructions.",
    "sources": [
      "412",
      "413",
      "414"
    ],
    "category": "Fault / warning",
    "route": "Owner action; appliance repair if unresolved",
    "page": 11
  },
  {
    "id": "fisherheat",
    "brand": "Fisher & Paykel",
    "codes": [
      "LOW AIRFLOW DETECTED",
      "BLOCKED DRYER FILTERS"
    ],
    "title": "Airflow / filter alerts",
    "scope": "DH9060D5, DH9060DG5, DH1060D5, DH1060DG5; AU/NZ heat-pump guide 433287A, p. 34.",
    "kind": "Airflow / filter warning",
    "lines": [
      "LOW AIRFLOW DETECTED and BLOCKED DRYER FILTERS are text alerts.",
      "These are ventless AU/NZ models; an outdoor dryer exhaust duct is not the servicing target."
    ],
    "action": "Follow the lint-filter servicing instructions, then dismiss the alert as directed.",
    "sources": [
      "52"
    ],
    "category": "Fault / warning",
    "route": "Owner action",
    "page": 15
  },
  {
    "id": "frigidaireold",
    "brand": "Frigidaire",
    "codes": [
      "E4A",
      "E8C"
    ],
    "title": "E4A / E8C",
    "scope": "Older control platform described by technical sheet 134509400C (0606).",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "E4A: cycle exceeds allowed drying time. E8C: repeated high-limit thermostat trips. Restricted exhaust is one possible cause."
    ],
    "action": "Arrange appliance and airflow-system assessment.",
    "sources": [
      "54"
    ],
    "category": "Fault / warning",
    "route": "Vent / airflow servicing + Appliance repair",
    "page": 16
  },
  {
    "id": "electroluxef3",
    "brand": "Electrolux",
    "codes": [
      "EF3",
      "E4A",
      "E8C"
    ],
    "title": "EF3 / E4A / E8C · Drying time and temperature",
    "scope": "Legacy electronic-dryer controls documented in Electrolux handbook 5995588729, section 3.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "<b>EF3 / E4A:</b> Maximum drying time or cycle time exceeded, respectively.",
      "<b>E8C:</b> Repeated safety-thermostat trips. Exhaust restriction is one possible cause; heating, sensing or other appliance faults can also require assessment."
    ],
    "action": "Arrange appliance diagnosis and assessment of the relevant airflow path. These codes alone do not establish an exhaust blockage.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + airflow assessment",
    "page": 15
  },
  {
    "id": "frigidaireef3",
    "brand": "Frigidaire",
    "codes": [
      "EF3"
    ],
    "title": "EF3",
    "scope": "XXL electronic-dryer control platform in sheet 137518700B; not the FFLG3900UW laundry center.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "Maximum drying-time fault. Exhaust restriction is among the diagnostic possibilities."
    ],
    "action": "Arrange appliance diagnosis and assessment of the relevant airflow path. EF3 alone does not establish an exhaust blockage.",
    "sources": [
      "43"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + airflow assessment",
    "page": 20
  },
  {
    "id": "electroluxeaf",
    "brand": "Electrolux",
    "codes": [
      "EAF",
      "E AF"
    ],
    "title": "EAF / E AF",
    "scope": "Legacy electronic-dryer controls documented in Electrolux handbook 5995588729, section 3.",
    "kind": "Control fault, not an airflow code",
    "lines": [
      "<b>EAF / E AF:</b> The electronic control has reset itself. This is a control fault, not an AF airflow warning."
    ],
    "action": "Arrange appliance diagnosis if the fault returns after the manufacturer reset procedure.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 14
  },
  {
    "id": "frigidaireeaf",
    "brand": "Frigidaire",
    "codes": [
      "EAF",
      "E AF"
    ],
    "title": "EAF / E AF",
    "scope": "Legacy electronic-dryer controls documented in Frigidaire sheet 134509400C.",
    "kind": "Control fault, not an airflow code",
    "lines": [
      "<b>EAF / E AF:</b> The electronic control has reset itself. This is a control fault, not an AF airflow warning."
    ],
    "action": "Arrange appliance diagnosis if the fault returns after the manufacturer reset procedure.",
    "sources": [
      "54"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 19
  },
  {
    "id": "summit",
    "brand": "Summit",
    "codes": [
      "E4"
    ],
    "title": "E4",
    "scope": "SLD242W / LDHP24; manufacturer heat-pump dryer manual, p. 23.",
    "kind": "Appliance fault; airflow may be one cause where stated",
    "lines": [
      "The dryer has overheated. This is a related thermal fault on a ventless dryer, not an external exhaust-duct code."
    ],
    "action": "Follow the door-filter servicing instructions, or contact an appliance repair service as the manual directs.",
    "sources": [
      "57"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 44
  },
  {
    "id": "magicchef",
    "brand": "Magic Chef",
    "codes": [],
    "title": "Slow or incomplete drying",
    "scope": "MCSDRY35W, 3.5-cu.-ft. compact dryer; owner manual, pp. 15-17.",
    "kind": "Symptom guidance",
    "lines": [
      "The reviewed troubleshooting section uses symptoms rather than a dedicated airflow error code."
    ],
    "action": "Check the selected settings, filter condition, load size, tangled items and room ventilation. Contact Magic Chef service if the problem persists.",
    "sources": [
      "58"
    ],
    "category": "Model / symptom guidance",
    "route": "Owner action; appliance assessment if unresolved",
    "page": 31
  },
  {
    "id": "x_lg_power",
    "brand": "LG",
    "codes": [
      "nP",
      "PS",
      "PF",
      "gAS"
    ],
    "title": "Supply and power messages",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>nP:</b> Heater current absent; supply/wiring check.",
      "<b>PS:</b> Incorrect supply/cord voltage.",
      "<b>PF:</b> Cycle interrupted by power loss.",
      "<b>gAS:</b> Gas supply not reaching dryer."
    ],
    "action": "Use the model instructions. Supply faults: qualified installer/electrician; persistent gas or appliance faults: appliance service.",
    "sources": [
      "59"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + Electrical assessment",
    "page": 30
  },
  {
    "id": "x_lg_sensors",
    "brand": "LG",
    "codes": [
      "tE1",
      "tE2",
      "tE3",
      "tE4",
      "tE5",
      "tE6",
      "HS",
      "dE",
      "dE4"
    ],
    "title": "Door and sensor faults",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>tE1 / tE2 / tE3 / tE4 / tE5 / tE6:</b> Temperature-sensor fault.",
      "<b>HS:</b> Humidity sensor fault.",
      "<b>dE / dE4:</b> Door closure problem."
    ],
    "action": "Check door obstruction; follow the matching reset/sensor-care instructions. Arrange appliance service if unresolved.",
    "sources": [
      "59"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 30
  },
  {
    "id": "x_lg_heatpump",
    "brand": "LG",
    "codes": [
      "drn",
      "OE",
      "LE1",
      "LE2",
      "AE",
      "CE1",
      "LE3",
      "IF",
      "E13"
    ],
    "title": "Heat-pump and drainage faults",
    "scope": "LG US support for equipped condensing / heat-pump models; not all LG dryers.",
    "kind": "Fault",
    "lines": [
      "<b>drn / OE:</b> Drainage problem.",
      "<b>LE1:</b> Drum motor problem.",
      "<b>LE2 / AE / CE1:</b> Compressor problem.",
      "<b>LE3:</b> Air-circulation motor problem.",
      "<b>IF:</b> Filter not detected correctly.",
      "<b>E13:</b> Hybrid condensing: drain obstruction or frozen sump."
    ],
    "action": "Check accessible tank, drain hose and filter per the model manual. Motor/compressor or persistent drainage faults need appliance service.",
    "sources": [
      "59"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 28
  },
  {
    "id": "x_lg_steam",
    "brand": "LG",
    "codes": [
      "E1",
      "E4",
      "Add",
      "Add Water",
      "E05",
      "E5"
    ],
    "title": "Steam water messages",
    "scope": "LG steam-equipped models; water-feed design varies.",
    "kind": "Fault",
    "lines": [
      "<b>E1 / E4:</b> Steam generator problem.",
      "<b>Add / Add Water:</b> Steam feeder water needed.",
      "<b>E05 / E5:</b> Steam water-supply fault."
    ],
    "action": "Follow the matching feeder or plumbed-water instructions; service persistent faults.",
    "sources": [
      "59"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 29
  },
  {
    "id": "x_lg_electronics",
    "brand": "LG",
    "codes": [
      "nE",
      "nF",
      "nC",
      "bE",
      "BE",
      "E00",
      "E03",
      "EHE",
      "F1"
    ],
    "title": "Electronics and other platform-specific faults",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>nE:</b> Control-to-Wi-Fi connection fault.",
      "<b>nF:</b> Wi-Fi module fault.",
      "<b>nC:</b> Display-to-NFC connection fault.",
      "<b>bE / BE:</b> Drum belt problem.",
      "<b>E00:</b> Software communication fault.",
      "<b>E03:</b> Water in dryer base.",
      "<b>EHE:</b> Excess heater current.",
      "<b>F1:</b> Heat-exchanger cycle fault."
    ],
    "action": "Appliance service if the model-prescribed check/reset does not resolve the fault.",
    "sources": [
      "59"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 30
  },
  {
    "id": "x_lg_status",
    "brand": "LG",
    "codes": [
      "CL",
      "FO"
    ],
    "title": "Lock and filter messages",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Status / filter prompt",
    "lines": [
      "<b>CL:</b> Control/child lock is on.",
      "<b>FO:</b> See the filter-seating entry under F0 / INSERT FILTER."
    ],
    "action": "Use the model-specific unlock or filter seating instructions.",
    "sources": [
      "59"
    ],
    "category": "Status / filter prompt",
    "route": "Owner action",
    "page": 27
  },
  {
    "id": "x_samsung_power",
    "brand": "Samsung",
    "codes": [
      "9C1",
      "9E",
      "2E",
      "9E1",
      "FC",
      "FE",
      "1FC"
    ],
    "title": "Power supply faults",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>9C1 / 9E / 2E / 9E1:</b> Abnormal supply voltage.",
      "<b>FC / FE / 1FC:</b> Invalid supply frequency.",
      "<b>9C1 with a MultiControl kit:</b> Samsung also documents a software-related message when dryer control is attempted within five seconds of washer power-on. For that setup, follow Samsung’s SmartThings software-update guidance before assuming a supply fault."
    ],
    "action": "Follow model instructions; persistent supply faults need an installer/electrician or Samsung service.",
    "sources": [
      "42"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Electrical assessment",
    "page": 38
  },
  {
    "id": "x_samsung_door_keys",
    "brand": "Samsung",
    "codes": [
      "dC",
      "dE",
      "dF",
      "do",
      "d0",
      "1DC",
      "1dF",
      "bE",
      "bE2",
      "bC2",
      "6E",
      "6E2",
      "6C2"
    ],
    "title": "Door and button faults",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>dC / dE / dF / do / d0 / 1DC / 1dF:</b> Door closure, latch or door-sensing fault.",
      "<b>bE / bE2 / bC2 / 6E / 6E2 / 6C2:</b> Button detected stuck."
    ],
    "action": "Check for trapped laundry or a jammed button. Service if unresolved.",
    "sources": [
      "42"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 40
  },
  {
    "id": "x_samsung_control",
    "brand": "Samsung",
    "codes": [
      "AC",
      "Et",
      "AE",
      "EEE",
      "AE4",
      "AE3",
      "AE5",
      "E3",
      "1AC",
      "3C",
      "oD",
      "1AC7",
      "HC2"
    ],
    "title": "Motor, ignition and control faults",
    "scope": "Samsung US general dryer support; multiple equipped models. For DV45DG6000** heat-pump models, use <link href=\"#audit_samsung_hybrid\" color=\"#175478\">the model-specific entry</link>; its 3C guidance differs.",
    "kind": "Fault",
    "lines": [
      "<b>AC / Et / AE / EEE / AE4 / AE3 / AE5 / E3 / 1AC:</b> Internal communication failure.",
      "<b>3C:</b> Motor fault.",
      "<b>oD:</b> Drying-time fault.",
      "<b>1AC7:</b> Electronic control fault.",
      "<b>HC2:</b> Gas ignition fault."
    ],
    "action": "Use the model instructions; persistent faults need appliance service.",
    "sources": [
      "42"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 39
  },
  {
    "id": "x_samsung_status",
    "brand": "Samsung",
    "codes": [
      "dn",
      "CL"
    ],
    "title": "Update and lock messages",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Status",
    "lines": [
      "<b>dn:</b> Firmware download in progress. Do not disconnect power; contact Samsung if still displayed after 24 hours.",
      "<b>CL:</b> Child lock active."
    ],
    "action": "Allow updates to finish. Use the model instructions to change child lock.",
    "sources": [
      "42"
    ],
    "category": "Status / operating message",
    "route": "Owner action",
    "page": 41
  },
  {
    "id": "x_electrolux_owner",
    "brand": "Electrolux",
    "codes": [
      "E42",
      "H4",
      "B4",
      "H2",
      "B2",
      "E4",
      "Mute",
      "AD"
    ],
    "title": "Consumer display messages",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault / status, as identified",
    "lines": [
      "<b>E42:</b> Door open or not fully closed.",
      "<b>H4 / B4:</b> Installation wiring fault.",
      "<b>H2 / B2:</b> Power supply issue.",
      "<b>E4:</b> Humidity sensor fault.",
      "<b>Mute:</b> Sounds disabled.",
      "<b>AD:</b> Automatic drying setting."
    ],
    "action": "Close an obstructed door; installer for wiring; utility/supply professional for supply problems; appliance service for persistent E4. Mute and AD are settings.",
    "sources": [
      "9"
    ],
    "category": "Fault / setting (see each message)",
    "route": "Owner action + Appliance repair + Electrical assessment",
    "page": 12
  },
  {
    "id": "x_whirlpool_power",
    "brand": "Whirlpool",
    "codes": [
      "PF",
      "L2",
      "F# E#"
    ],
    "title": "PF / L2 / F# E#",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Power / service message",
    "lines": [
      "<b>PF:</b> Power interruption stopped the cycle.",
      "<b>L2:</b> Low or absent supply voltage can prevent heating.",
      "<b>F# E#:</b> Alternating F and E numbers: record both parts for model-specific service."
    ],
    "action": "Follow restart instructions after an outage. Persistent L2: qualified electrician. An unspecified F/E combination needs the matching manual, not a guessed definition.",
    "sources": [
      "3"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Electrical assessment",
    "page": 48
  },
  {
    "id": "x_maytag_power",
    "brand": "Maytag",
    "codes": [
      "PF",
      "L2",
      "F# E#"
    ],
    "title": "PF / L2 / F# E#",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Power / service message",
    "lines": [
      "<b>PF:</b> Power interruption stopped the cycle.",
      "<b>L2:</b> Low or absent supply voltage can prevent heating.",
      "<b>F# E#:</b> Alternating F and E numbers: record both parts for model-specific service."
    ],
    "action": "Follow restart instructions after an outage. Persistent L2: qualified electrician. An unspecified F/E combination needs the matching manual, not a guessed definition.",
    "sources": [
      "5"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Electrical assessment",
    "page": 33
  },
  {
    "id": "x_amana_power",
    "brand": "Amana",
    "codes": [
      "PF",
      "L2",
      "F# E#"
    ],
    "title": "PF / L2 / F# E#",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Power / service message",
    "lines": [
      "<b>PF:</b> Power interruption stopped the cycle.",
      "<b>L2:</b> Low or absent supply voltage can prevent heating.",
      "<b>F# E#:</b> Alternating F and E numbers: record both parts for model-specific service."
    ],
    "action": "Follow restart instructions after an outage. Persistent L2: qualified electrician. An unspecified F/E combination needs the matching manual, not a guessed definition.",
    "sources": [
      "65"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Electrical assessment",
    "page": 8
  },
  {
    "id": "x_whirlpool_steam_0",
    "brand": "Whirlpool",
    "codes": [
      "F1E1",
      "F1E3",
      "F1E5",
      "F2E1",
      "F2E3",
      "F2E4",
      "F2E5"
    ],
    "title": "9.2-cu.-ft. messages | F1E1 onward",
    "scope": "WED9500E*, WGD9500E*; service manual W10881701, pp. 2-8 to 2-9.",
    "kind": "Fault / service-test message",
    "lines": [
      "<b>F1E1:</b> Motor relay reported stuck on.",
      "<b>F1E3:</b> Incorrect control component (electric models).",
      "<b>F1E5:</b> Electronic control memory problem.",
      "<b>F2E1:</b> Stuck button; reported during service testing.",
      "<b>F2E3:</b> Control components do not match.",
      "<b>F2E4:</b> Control software does not match.",
      "<b>F2E5:</b> Control memory problem."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "61"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 45
  },
  {
    "id": "x_whirlpool_steam_1",
    "brand": "Whirlpool",
    "codes": [
      "F3E1",
      "F3E2",
      "F3E3",
      "F4E1",
      "F4E2",
      "F4E4",
      "F4E5",
      "F6E2",
      "F6E3"
    ],
    "title": "9.2-cu.-ft. messages | F3E1 onward",
    "scope": "WED9500E*, WGD9500E*; service manual W10881701, pp. 2-8 to 2-9.",
    "kind": "Fault / service-test message",
    "lines": [
      "<b>F3E1:</b> Exhaust temperature sensor electrical fault.",
      "<b>F3E2:</b> Moisture-sensing problem reported during service testing.",
      "<b>F3E3:</b> Inlet temperature sensor electrical fault.",
      "<b>F4E1:</b> Heater 1/connection failure.",
      "<b>F4E2:</b> Heater 2/connection failure (electric).",
      "<b>F4E4:</b> Low incoming supply voltage (electric models).",
      "<b>F4E5:</b> Excess temperature; restriction or blower fault possible.",
      "<b>F6E2 / F6E3:</b> Control panels are not communicating."
    ],
    "action": "Arrange appliance repair. F4E4 also needs electrical assessment; F4E5 needs airflow and appliance assessment.",
    "sources": [
      "61"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair; other assessment as stated",
    "page": 46
  },
  {
    "id": "x_maytag_steam_0",
    "brand": "Maytag",
    "codes": [
      "F1E1",
      "F1E3",
      "F1E5",
      "F2E1",
      "F2E3",
      "F2E4",
      "F2E5"
    ],
    "title": "9.2-cu.-ft. messages | F1E1 onward",
    "scope": "MEDB955F*, MGDB955F*; service manual W10881701, pp. 2-8 to 2-9.",
    "kind": "Fault / service-test message",
    "lines": [
      "<b>F1E1:</b> Motor relay reported stuck on.",
      "<b>F1E3:</b> Incorrect control component (electric models).",
      "<b>F1E5:</b> Electronic control memory problem.",
      "<b>F2E1:</b> Stuck button; reported during service testing.",
      "<b>F2E3:</b> Control components do not match.",
      "<b>F2E4:</b> Control software does not match.",
      "<b>F2E5:</b> Control memory problem."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "61"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 32
  },
  {
    "id": "x_maytag_steam_1",
    "brand": "Maytag",
    "codes": [
      "F3E1",
      "F3E2",
      "F3E3",
      "F4E1",
      "F4E2",
      "F4E4",
      "F4E5",
      "F6E2",
      "F6E3"
    ],
    "title": "9.2-cu.-ft. messages | F3E1 onward",
    "scope": "MEDB955F*, MGDB955F*; service manual W10881701, pp. 2-8 to 2-9.",
    "kind": "Fault / service-test message",
    "lines": [
      "<b>F3E1:</b> Exhaust temperature sensor electrical fault.",
      "<b>F3E2:</b> Moisture-sensing problem reported during service testing.",
      "<b>F3E3:</b> Inlet temperature sensor electrical fault.",
      "<b>F4E1:</b> Heater 1/connection failure.",
      "<b>F4E2:</b> Heater 2/connection failure (electric).",
      "<b>F4E4:</b> Low incoming supply voltage (electric models).",
      "<b>F4E5:</b> Excess temperature; restriction or blower fault possible.",
      "<b>F6E2 / F6E3:</b> Control panels are not communicating."
    ],
    "action": "Arrange appliance repair. F4E4 also needs electrical assessment; F4E5 needs airflow and appliance assessment.",
    "sources": [
      "61"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair; other assessment as stated",
    "page": 32
  },
  {
    "id": "x_maytag_rear_sensor",
    "brand": "Maytag",
    "codes": [
      "F3E7"
    ],
    "title": "F3E7 | Rear moisture sensor",
    "scope": "MEDB955F*, MGDB955F* only; W10881701.",
    "kind": "Service-test fault",
    "lines": [
      "<b>F3E7:</b> Rear moisture sensor electrical fault; reported during service testing."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "61"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 33
  },
  {
    "id": "x_whirlpool_legacy_0",
    "brand": "Amana",
    "codes": [
      "F01",
      "F:01",
      "F02",
      "F:02",
      "F20",
      "F:20",
      "F22",
      "F:22",
      "F23",
      "F:23",
      "F24",
      "F:24",
      "F25",
      "F:25"
    ],
    "title": "F01–F25 · Control, heater and temperature sensors",
    "scope": "Amana legacy electronic-control platform, tech sheet W10258382B. Not all Amana dryers.",
    "kind": "Fault",
    "lines": [
      "<b>F01 / F:01:</b> Electronic control fault.",
      "<b>F02 / F:02:</b> Stuck key/interface mismatch; reported during service testing.",
      "<b>F20 / F:20:</b> Heating-control electrical fault; reported during service testing.",
      "<b>F22 / F:22:</b> Outlet temperature sensor open.",
      "<b>F23 / F:23:</b> Outlet temperature sensor short.",
      "<b>F24 / F:24:</b> Inlet temperature sensor open; reported during service testing.",
      "<b>F25 / F:25:</b> Inlet temperature sensor short; reported during service testing."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "53"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 7
  },
  {
    "id": "x_whirlpool_legacy_1",
    "brand": "Amana",
    "codes": [
      "F26",
      "F:26",
      "F28",
      "F:28",
      "F29",
      "F:29",
      "F31",
      "F:31",
      "F70",
      "F71",
      "F72",
      "F73",
      "F74",
      "F75",
      "F76",
      "F77",
      "F78"
    ],
    "title": "F26–F78 · Motor, moisture sensor and electronics",
    "scope": "Amana legacy electronic-control platform, tech sheet W10258382B. Not all Amana dryers.",
    "kind": "Fault",
    "lines": [
      "<b>F26 / F:26:</b> Motor drive failure.",
      "<b>F28 / F:28:</b> Moisture sensor open; service-test display only.",
      "<b>F29 / F:29:</b> Moisture sensor short; service-test display only.",
      "<b>F31 / F:31:</b> Low incoming supply voltage reported during service testing.",
      "<b>F70 / F71:</b> Control communication failure.",
      "<b>F72 / F73 / F74 / F75 / F76 / F77 / F78:</b> Control-panel fault."
    ],
    "action": "Arrange appliance repair. F31 also requires electrical-supply assessment.",
    "sources": [
      "53"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + Electrical assessment",
    "page": 8
  },
  {
    "id": "x_haier_electrical",
    "brand": "Haier",
    "codes": [
      "F3",
      "F4"
    ],
    "title": "F3 / F4",
    "scope": "HLTD500AEW / HLTD500AGW / HLTD500ACW only.",
    "kind": "Fault",
    "lines": [
      "<b>F3:</b> Electrical short-circuit problem.",
      "<b>F4:</b> Electric: heating element problem. Gas: burner problem."
    ],
    "action": "Arrange appliance service; on gas models check the permitted supply-valve step in the manual first.",
    "sources": [
      "64"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 24
  },
  {
    "id": "x_kenmore_sensor",
    "brand": "Kenmore",
    "codes": [
      "tE1",
      "tE2",
      "tE3",
      "tE4",
      "tE5",
      "tE6",
      "tE7",
      "PS",
      "nP",
      "gAS",
      "CL",
      "HS",
      "PF"
    ],
    "title": "Sensor, supply and lock messages",
    "scope": "796.8156*, 796.9156*, 796.8146*, 796.9146*, 796.8136*, 796.9136*; manual MFL70442637.",
    "kind": "Fault / status",
    "lines": [
      "<b>tE1 / tE2 / tE3 / tE4 / tE5 / tE6 / tE7:</b> Temperature sensor failure.",
      "<b>PS:</b> Electric power-cord connection fault.",
      "<b>nP:</b> Power-cord/supply connection issue.",
      "<b>gAS:</b> Gas supply shut off.",
      "<b>CL:</b> Control lock enabled.",
      "<b>HS:</b> Humidity sensor failure.",
      "<b>PF:</b> Power interruption or supply problem during installation testing."
    ],
    "action": "Sensor faults: switch off and call appliance service. Supply faults: qualified installer/electrician. CL: follow the manual unlock instructions.",
    "sources": [
      "49"
    ],
    "category": "Fault / status (see each message)",
    "route": "Owner action + Appliance repair + Electrical assessment",
    "page": 26
  },
  {
    "id": "x_bosch_electrical",
    "brand": "Bosch",
    "codes": [
      "E06",
      "E08",
      "E09",
      "E24",
      "E25",
      "E28",
      "E90"
    ],
    "title": "Heating and electronic faults",
    "scope": "Bosch Egypt support; regional platform, confirm model before use.",
    "kind": "Fault",
    "lines": [
      "<b>E06:</b> Heating circuit failure.",
      "<b>E08 / E09 / E24 / E25 / E28 / E90:</b> Electronics failure."
    ],
    "action": "Arrange Bosch appliance service.",
    "sources": [
      "51"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 11
  },
  {
    "id": "x_asko_modern",
    "brand": "ASKO",
    "codes": [
      "E0",
      "Error 0",
      "E1",
      "Error 1",
      "E2",
      "Error 2",
      "E3",
      "Error 3",
      "E4",
      "Error 4",
      "E6",
      "Error 6",
      "E7",
      "Error 7",
      "E8",
      "Error 8",
      "E9",
      "Error 9"
    ],
    "title": "E0-E9 / Error messages",
    "scope": "T611VU.W.U / T611VU.W; manual p.39, messages depend on equipment.",
    "kind": "Fault",
    "lines": [
      "<b>E0 / Error 0:</b> Control failure.",
      "<b>E1 / Error 1:</b> Temperature sensor fault.",
      "<b>E2 / Error 2:</b> Communication fault.",
      "<b>E3 / Error 3:</b> Condensate pump fault (where fitted).",
      "<b>E4 / Error 4:</b> Filter/service prompt; manual also lists control failure.",
      "<b>E6 / Error 6:</b> Relay failure.",
      "<b>E7 / Error 7:</b> Door failure.",
      "<b>E8 / Error 8:</b> Button failure.",
      "<b>E9 / Error 9:</b> Board/interface software mismatch."
    ],
    "action": "For E4, follow filter-care instructions if that is the message shown. Other or repeated faults need appliance repair.",
    "sources": [
      "66"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 9
  },
  {
    "id": "x_summit_other",
    "brand": "Summit",
    "codes": [
      "E0",
      "E1",
      "E2",
      "E3",
      "E6",
      "E7",
      "E8",
      "PF"
    ],
    "title": "Control, sensor and drainage messages",
    "scope": "SLD242W / LDHP24 heat-pump dryer; manual p.23.",
    "kind": "Fault / power interruption",
    "lines": [
      "<b>E0:</b> Control failure.",
      "<b>E1:</b> Temperature sensor failure.",
      "<b>E2:</b> Communication failure.",
      "<b>E3:</b> Condensate pump failure.",
      "<b>E6 / E7 / E8:</b> Control failure.",
      "<b>PF:</b> Supply interruption warning."
    ],
    "action": "Arrange appliance service for faults. Follow the manual for an interrupted cycle.",
    "sources": [
      "57"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 44
  },
  {
    "id": "x_ge_combo_filter",
    "brand": "GE Profile",
    "codes": [
      "353",
      "18",
      "Check and Clean Drain Pump Filter"
    ],
    "title": "Combo filter and drainage faults",
    "scope": "UltraFast Combo washer/dryer only; not standalone dryers.",
    "kind": "Filter / drainage fault",
    "lines": [
      "<b>353:</b> Lint filter may be coated with fabric-softener residue.",
      "<b>18 / Check and Clean Drain Pump Filter:</b> Drain/pump-filter restriction; can leave loads wet and extend drying."
    ],
    "action": "Follow the matching lint-filter or drain-filter servicing procedure; check drain installation. Appliance service if unresolved.",
    "sources": [
      "62"
    ],
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair",
    "page": 22
  },
  {
    "id": "x_ge_combo_status",
    "brand": "GE Profile",
    "codes": [
      "DOOR OPEN",
      "Confirm H2O Supply is ON",
      "Cycle Canceled Draining",
      "Spin light blinking"
    ],
    "title": "Combo operating messages",
    "scope": "UltraFast Combo washer/dryer only.",
    "kind": "Status / operating message",
    "lines": [
      "<b>DOOR OPEN:</b> Door not fully closed.",
      "<b>Confirm H2O Supply is ON:</b> Water not entering; four-minute lockout.",
      "<b>Cycle Canceled Draining:</b> Stopped/canceled cycle; four-minute lockout.",
      "<b>Spin light blinking:</b> Load imbalance during washing."
    ],
    "action": "Close door, verify water supply, or redistribute load as applicable. Wait out lockouts; unplugging restarts the timer.",
    "sources": [
      "62"
    ],
    "category": "Status / operating message",
    "route": "Owner action",
    "page": 22
  },
  {
    "id": "x_electrolux_service_0",
    "brand": "Electrolux",
    "codes": [
      "E10",
      "E11",
      "E12",
      "E24",
      "E25",
      "E31",
      "E32",
      "E42",
      "E51",
      "E52",
      "E53"
    ],
    "title": "E10–E53 · Control, sensor and motor faults",
    "scope": "Legacy electronic-dryer controls in Electrolux handbook 5995588729 (2011), section 3.",
    "kind": "Fault",
    "lines": [
      "<b>E10 / E11 / E12:</b> Electronic control problem.",
      "<b>E24 / E25:</b> Control temperature sensor short/open, respectively.",
      "<b>E31 / E32:</b> Moisture-sensing problem.",
      "<b>E42:</b> Door sensing fault.",
      "<b>E51:</b> Motor-control fault.",
      "<b>E52:</b> Motor stopped or cannot start.",
      "<b>E53:</b> Motor switch fault."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 12
  },
  {
    "id": "x_electrolux_service_7",
    "brand": "Electrolux",
    "codes": [
      "E54",
      "E61",
      "E63",
      "E64",
      "E65",
      "E66",
      "E67"
    ],
    "title": "E54–E67 · Motor and heating faults",
    "scope": "Legacy electronic-dryer controls in Electrolux handbook 5995588729 (2011), section 3.",
    "kind": "Fault",
    "lines": [
      "<b>E54:</b> Motor sensing fault.",
      "<b>E61:</b> Heating-control fault.",
      "<b>E63:</b> Heating circuit electrical fault.",
      "<b>E64:</b> Heating circuit interrupted.",
      "<b>E65:</b> Safety temperature control has tripped repeatedly; airflow assessment is also needed.",
      "<b>E66:</b> Safety temperature cutoff has opened.",
      "<b>E67:</b> Heating-system monitoring fault."
    ],
    "action": "Arrange appliance repair. E65 also warrants airflow-system assessment.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + airflow assessment for E65",
    "page": 13
  },
  {
    "id": "x_electrolux_service_14",
    "brand": "Electrolux",
    "codes": [
      "E68",
      "EF8",
      "E71",
      "E72",
      "E73",
      "E74",
      "E91",
      "E92",
      "E93",
      "E94",
      "E97"
    ],
    "title": "E68–E97 / EF8 · Buttons, sensors and controls",
    "scope": "Legacy electronic-dryer controls in Electrolux handbook 5995588729 (2011), section 3.",
    "kind": "Fault",
    "lines": [
      "<b>E68 / EF8:</b> Stuck button.",
      "<b>E71 / E72:</b> Outlet temperature sensor open/short, respectively.",
      "<b>E73 / E74:</b> Inlet temperature sensor open/short, respectively.",
      "<b>E91:</b> Communication fault.",
      "<b>E92:</b> Control components cannot communicate correctly.",
      "<b>E93 / E94:</b> Control settings are corrupted.",
      "<b>E97:</b> Program mismatch."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 13
  },
  {
    "id": "x_electrolux_service_21",
    "brand": "Electrolux",
    "codes": [
      "EA1",
      "EA2",
      "EA3",
      "EA4",
      "EA5",
      "E9B",
      "E9E",
      "E5B"
    ],
    "title": "EA1–EA5 / E9B / E9E / E5B · Supply and control faults",
    "scope": "Legacy electronic-dryer controls in Electrolux handbook 5995588729 (2011), section 3.",
    "kind": "Fault",
    "lines": [
      "<b>EA1:</b> Supply frequency out of range.",
      "<b>EA2 / EA3:</b> Supply voltage high/low respectively.",
      "<b>EA4:</b> Home wiring incorrect.",
      "<b>EA5:</b> Voltage sensing fault.",
      "<b>E9B:</b> Memory communication/data fault.",
      "<b>E9E:</b> Low/intermittent board voltage.",
      "<b>E5B:</b> No expected temperature rise."
    ],
    "action": "Arrange appliance repair; supply or house-wiring faults also need a qualified electrician.",
    "sources": [
      "55"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + Electrical assessment",
    "page": 14
  },
  {
    "id": "x_frigidaire_legacy_other",
    "brand": "Frigidaire",
    "codes": [
      "E10",
      "E11",
      "E12",
      "E24",
      "E25",
      "E5B",
      "E68",
      "E9B",
      "E9E"
    ],
    "title": "Legacy control messages",
    "scope": "Legacy Frigidaire electronic-dryer controls, sheet 134509400C (06/06).",
    "kind": "Fault",
    "lines": [
      "<b>E10 / E11 / E12:</b> Electronic control problem.",
      "<b>E24 / E25:</b> Control temperature sensor short/open, respectively.",
      "<b>E5B:</b> No expected heating response.",
      "<b>E68:</b> Stuck button.",
      "<b>E9B:</b> Control memory communication or data fault.",
      "<b>E9E:</b> Low or intermittent voltage at the control."
    ],
    "action": "Arrange appliance repair. E9E also needs supply/wiring assessment.",
    "sources": [
      "54"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair; electrical assessment for E9E",
    "page": 17
  },
  {
    "id": "x_speedqueen_motors",
    "brand": "Speed Queen",
    "codes": [
      "FAN MOTOR ERROR (XXX)",
      "DRIVE MOTOR ERROR (XXX)",
      "FAN COMM ERROR",
      "DRIVE COMM ERROR",
      "SHORTED OUTPUT ERROR (XXX)",
      "BOARD NOT READY ERROR"
    ],
    "title": "Commercial motor and control faults",
    "scope": "Commercial Quantum Platinum; D516168ENR4, pp.47-48. Not residential Speed Queen.",
    "kind": "Commercial service fault",
    "lines": [
      "<b>FAN MOTOR ERROR (XXX):</b> Fan drive reports fault; retain numeric suffix.",
      "<b>DRIVE MOTOR ERROR (XXX):</b> Drum drive reports fault; retain suffix.",
      "<b>FAN COMM ERROR / DRIVE COMM ERROR:</b> Motor-control communication lost.",
      "<b>SHORTED OUTPUT ERROR (XXX):</b> An internal electrical fault is reported; record the full numeric suffix.",
      "<b>BOARD NOT READY ERROR:</b> An internal control did not start correctly."
    ],
    "action": "Arrange commercial appliance repair; fan faults can interrupt airflow.",
    "sources": [
      "34"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 43
  },
  {
    "id": "x_ge_compact",
    "brand": "GE",
    "codes": [
      "E00",
      "E01",
      "E02",
      "E03",
      "E04",
      "E05",
      "E06",
      "E07",
      "E08",
      "E09",
      "E11",
      "E12"
    ],
    "title": "Compact dryer fault table",
    "scope": "GFD14ESSNWW, 24-inch vented dryer; 31-9309 Rev1.",
    "kind": "Fault / test status",
    "lines": [
      "<b>E00:</b> No fault stored.",
      "<b>E01 / E02:</b> Inlet/outlet temperature sensor short respectively.",
      "<b>E03 / E04:</b> Inlet/outlet temperature sensor open respectively.",
      "<b>E05:</b> Control memory problem.",
      "<b>E06:</b> Stuck button.",
      "<b>E07:</b> Supply miswired.",
      "<b>E08 / E09:</b> Door latch/signal stuck respectively.",
      "<b>E11:</b> Heating fault.",
      "<b>E12:</b> Control communication failure."
    ],
    "action": "Arrange appliance repair; E07 needs a qualified installer/electrician. E00 alone needs no repair.",
    "sources": [
      "67",
      "68"
    ],
    "category": "Fault / status (see each message)",
    "route": "No repair for E00 alone; otherwise appliance/electrical assessment",
    "page": 21
  },
  {
    "id": "x_frigidaire_xxl_0",
    "brand": "Frigidaire",
    "codes": [
      "E31",
      "E32",
      "E42",
      "E51",
      "E52",
      "E53",
      "E54",
      "E61"
    ],
    "title": "E31–E61 · Sensor, motor and heater faults",
    "scope": "Frigidaire XXL electronic-dryer control platform, sheet 137518700B.",
    "kind": "Fault",
    "lines": [
      "<b>E31 / E32:</b> Moisture-sensing problem.",
      "<b>E42:</b> Door sensing fault.",
      "<b>E51:</b> Motor-control fault.",
      "<b>E52:</b> Motor stopped or cannot start.",
      "<b>E53:</b> Motor switch fault.",
      "<b>E54:</b> Motor sensing fault.",
      "<b>E61:</b> Heating-control fault."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "43"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 17
  },
  {
    "id": "x_frigidaire_xxl_7",
    "brand": "Frigidaire",
    "codes": [
      "E63",
      "E64",
      "E65",
      "E66",
      "E67",
      "E71",
      "E72",
      "E91"
    ],
    "title": "E63–E91 · Heating, sensors and communication",
    "scope": "Frigidaire XXL electronic-dryer control platform, sheet 137518700B.",
    "kind": "Fault",
    "lines": [
      "<b>E63:</b> Heating circuit electrical fault.",
      "<b>E64:</b> Heating circuit interrupted.",
      "<b>E65:</b> Safety temperature control has tripped repeatedly; airflow assessment is also needed.",
      "<b>E66:</b> Safety temperature cutoff has opened.",
      "<b>E67:</b> Heating-system monitoring fault.",
      "<b>E71 / E72:</b> Outlet temperature sensor open/short, respectively.",
      "<b>E91:</b> Communication fault."
    ],
    "action": "Arrange appliance repair. E65 also warrants airflow-system assessment.",
    "sources": [
      "43"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + airflow assessment for E65",
    "page": 18
  },
  {
    "id": "x_frigidaire_xxl_14",
    "brand": "Frigidaire",
    "codes": [
      "E92",
      "E93",
      "E94",
      "E97",
      "EA1",
      "EA2",
      "EA3",
      "EA4",
      "EA5"
    ],
    "title": "E92–EA5 · Configuration and supply faults",
    "scope": "Frigidaire XXL electronic-dryer control platform, sheet 137518700B.",
    "kind": "Fault",
    "lines": [
      "<b>E92:</b> Control components cannot communicate correctly.",
      "<b>E93 / E94:</b> Control settings are corrupted.",
      "<b>E97:</b> Program mismatch.",
      "<b>EA1:</b> Supply frequency out of range.",
      "<b>EA2 / EA3:</b> Supply voltage high/low respectively.",
      "<b>EA4:</b> Home wiring incorrect.",
      "<b>EA5:</b> Voltage sensing fault."
    ],
    "action": "Arrange appliance repair; supply or house-wiring faults also need a qualified electrician.",
    "sources": [
      "43"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + Electrical assessment",
    "page": 19
  },
  {
    "id": "x_frigidaire_xxl_status",
    "brand": "Frigidaire",
    "codes": [
      "E00",
      "EF8",
      "AF"
    ],
    "title": "XXL test and button messages",
    "scope": "Frigidaire XXL electronic-dryer control platform, sheet 137518700B.",
    "kind": "Test status / fault",
    "lines": [
      "<b>E00:</b> No failure stored.",
      "<b>EF8:</b> Button stuck.",
      "<b>AF:</b> Air-fluff diagnostic test indication, not a restricted-airflow fault."
    ],
    "action": "No repair for test status alone. Persistent EF8: appliance service.",
    "sources": [
      "43"
    ],
    "category": "Fault / status (see each message)",
    "route": "No repair for test status alone; appliance repair for EF8",
    "page": 16
  },
  {
    "id": "x_miele_faults_0",
    "brand": "Miele",
    "codes": [
      "F1",
      "F2",
      "F3",
      "F4",
      "F30",
      "F36"
    ],
    "title": "Faults F1 to F36",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>F1:</b> Cooling-system temperature sensor electrically shorted.",
      "<b>F2:</b> Cooling-system temperature sensor electrically disconnected.",
      "<b>F3:</b> Drying air temperature sensor electrically shorted.",
      "<b>F4:</b> Drying air temperature sensor electrically disconnected.",
      "<b>F30:</b> Door signal and door contact signal are different.",
      "<b>F36:</b> Door contact (reed switch) is faulty."
    ],
    "action": "Arrange Miele appliance repair.",
    "sources": [
      "101",
      "102",
      "103",
      "104",
      "130",
      "136"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 35
  },
  {
    "id": "x_miele_faults_6",
    "brand": "Miele",
    "codes": [
      "F38",
      "F39",
      "F40",
      "F41",
      "F43",
      "F45"
    ],
    "title": "Faults F38 to F45",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>F38:</b> There is an electronic fault.",
      "<b>F39:</b> There is an electronic fault.",
      "<b>F40:</b> There is an electronic fault.",
      "<b>F41:</b> There is an electronic fault.",
      "<b>F43:</b> Model type not programmed/incorrect variant set.",
      "<b>F45:</b> There is an electronic fault."
    ],
    "action": "Arrange Miele appliance repair.",
    "sources": [
      "138",
      "139",
      "140",
      "141",
      "143",
      "145"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 35
  },
  {
    "id": "x_miele_faults_12",
    "brand": "Miele",
    "codes": [
      "F46",
      "F50",
      "F53",
      "F99",
      "F104",
      "F108"
    ],
    "title": "Faults F46 to F108",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>F46:</b> There is an electronic fault.",
      "<b>F50:</b> Excess load, a software interruption after opening the door, or a technical fault. Reduce load to the program limit. Follow the restart step for the door-related occurrence; contact Miele if unresolved.",
      "<b>F53:</b> The drive motor is faulty/there is an electronic fault.",
      "<b>F99:</b> Miele reports that appliance operation is blocked; this does not identify an exhaust-duct obstruction.",
      "<b>F104:</b> The voltage applied to the drive motor is too low.",
      "<b>F108:</b> There is an electronic fault."
    ],
    "action": "Arrange Miele appliance repair for persistent faults. Follow the owner actions stated for F50.",
    "sources": [
      "146",
      "150",
      "153",
      "199",
      "204",
      "208"
    ],
    "category": "Fault / warning",
    "route": "Owner action where stated; otherwise appliance repair",
    "page": 36
  },
  {
    "id": "x_miele_faults_18",
    "brand": "Miele",
    "codes": [
      "F156",
      "F157",
      "F158",
      "F159",
      "F206",
      "F207"
    ],
    "title": "Faults F156 to F207",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>F156:</b> Cooling-system temperature sensor fault.",
      "<b>F157:</b> Cooling-system temperature sensor fault.",
      "<b>F158:</b> The appliance has overheated.",
      "<b>F159:</b> There is a compressor start-up fault.",
      "<b>F206:</b> Cooling-system temperature sensor fault.",
      "<b>F207:</b> Cooling-system temperature sensor fault."
    ],
    "action": "Arrange Miele appliance repair.",
    "sources": [
      "256",
      "257",
      "258",
      "259",
      "306",
      "307"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 37
  },
  {
    "id": "x_miele_faults_24",
    "brand": "Miele",
    "codes": [
      "F242",
      "F252"
    ],
    "title": "Faults F242 to F252",
    "scope": "Manufacturer US support; multiple equipped dryer models.",
    "kind": "Fault",
    "lines": [
      "<b>F242:</b> There is an electronic fault.",
      "<b>F252:</b> Door-hinge contacts need attention. Follow Miele’s door-contact care instructions; arrange service if unresolved."
    ],
    "action": "Arrange Miele appliance repair for persistent faults. Follow the owner actions stated for F252.",
    "sources": [
      "342",
      "352"
    ],
    "category": "Fault / warning",
    "route": "Owner action where stated; otherwise appliance repair",
    "page": 37
  },
  {
    "id": "audit_whirlpool_duet_0",
    "brand": "Whirlpool",
    "codes": [
      "F01",
      "F:01",
      "F02",
      "F:02",
      "F20",
      "F:20",
      "F22",
      "F:22",
      "F23",
      "F:23",
      "F24",
      "F:24",
      "F25",
      "F:25"
    ],
    "title": "Duet Sport | F01 to F25",
    "scope": "Duet Sport electronic-control platform documented by W10177459A, p.3. Confirm the model uses this tech sheet.",
    "kind": "Fault",
    "lines": [
      "<b>F01 / F:01:</b> Electronic control fault.",
      "<b>F02 / F:02:</b> Stuck key/interface mismatch; reported during service testing.",
      "<b>F20 / F:20:</b> Heating-control electrical fault; reported during service testing.",
      "<b>F22 / F:22:</b> Outlet temperature sensor open.",
      "<b>F23 / F:23:</b> Outlet temperature sensor short.",
      "<b>F24 / F:24:</b> Inlet temperature sensor open; reported during service testing.",
      "<b>F25 / F:25:</b> Inlet temperature sensor short; reported during service testing."
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "71"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 45
  },
  {
    "id": "audit_whirlpool_duet_1",
    "brand": "Whirlpool",
    "codes": [
      "F26",
      "F:26",
      "F28",
      "F:28",
      "F29",
      "F:29",
      "F31",
      "F:31",
      "F70",
      "F71",
      "F72",
      "F73",
      "F74",
      "F75",
      "F76",
      "F77",
      "F78",
      "F:70",
      "F:71",
      "F:72",
      "F:73",
      "F:74",
      "F:75",
      "F:76",
      "F:77",
      "F:78"
    ],
    "title": "Duet Sport | F26 to F78",
    "scope": "Duet Sport electronic-control platform documented by W10177459A, p.3. Confirm the model uses this tech sheet.",
    "kind": "Fault",
    "lines": [
      "<b>F26 / F:26:</b> Motor drive failure.",
      "<b>F28 / F:28:</b> Moisture sensor open; service-test display only.",
      "<b>F29 / F:29:</b> Moisture sensor short; service-test display only.",
      "<b>F31 / F:31:</b> Low incoming supply voltage reported during service testing.",
      "<b>F70 / F71:</b> Control communication failure.",
      "<b>F72 / F73 / F74 / F75 / F76 / F77 / F78:</b> Control-panel fault."
    ],
    "action": "Arrange appliance repair. F31 also requires electrical-supply assessment.",
    "sources": [
      "71"
    ],
    "category": "Fault / warning",
    "route": "Appliance repair + Electrical assessment",
    "page": 47
  },
  {
    "id": "audit_maytag_neptune_display",
    "brand": "Maytag",
    "codes": [
      "tS",
      "do",
      "FE",
      "dC",
      "hE"
    ],
    "title": "Neptune display messages",
    "scope": "MDE9700A* / MDG9700A*; service manual 16025911, p.13.",
    "kind": "Fault / warning",
    "lines": [
      "<b>tS:</b> Temperature sensor short/low-resistance condition.",
      "<b>do:</b> Door open.",
      "<b>FE:</b> Supply frequency error.",
      "<b>dC:</b> Door-circuit fault.",
      "<b>hE:</b> Abnormal heating temperature."
    ],
    "sources": [
      "73"
    ],
    "action": "Close an obstructed door. Persistent faults need appliance repair; FE also needs electrical assessment. tS/hE call for airflow assessment as part of diagnosis.",
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair; other assessment as stated",
    "page": 33
  },
  {
    "id": "audit_maytag_neptune_diagnostic",
    "brand": "Maytag",
    "codes": [
      "1",
      "2",
      "3",
      "4",
      "8",
      "10"
    ],
    "title": "Neptune service-reported numbers",
    "scope": "MDE9700A* / MDG9700A*; manual 16025911, pp.12-13. Diagnostic numbers, not ordinary cycle displays.",
    "kind": "Fault / load condition (see each number)",
    "lines": [
      "<b>1 / 2:</b> Temperature sensor short/open, respectively.",
      "<b>3:</b> Door-circuit fault.",
      "<b>4:</b> Possible motor-control fault.",
      "<b>8:</b> Button held or stuck.",
      "<b>10:</b> No wet clothes detected in a sensor cycle."
    ],
    "sources": [
      "73"
    ],
    "action": "For faults, arrange appliance diagnosis. Code 10 alone can reflect a dry or empty load.",
    "category": "Fault / load condition (see each number)",
    "route": "Appliance repair; owner load check for 10",
    "page": 31
  },
  {
    "id": "audit_ge_cleanspeak",
    "brand": "GE",
    "codes": [
      "F01",
      "F02",
      "F03",
      "F04",
      "F05",
      "F06",
      "F07",
      "F08",
      "F09",
      "F010",
      "F011"
    ],
    "title": "CleanSpeak control messages",
    "scope": "GTD81 / GTD86 models covered by technical service manual 31-9243, p.41. Codes retrieved in service testing.",
    "kind": "Fault / load condition (see each code)",
    "lines": [
      "<b>F01 / F02:</b> Inlet/outlet temperature sensor short, respectively.",
      "<b>F03 / F04:</b> Inlet/outlet temperature sensor open, respectively.",
      "<b>F05:</b> Control memory fault. <b>F06:</b> Stuck button.",
      "<b>F07:</b> Incorrect supply wiring. <b>F08:</b> Door switch reported continuously closed.",
      "<b>F09:</b> Maximum drying time reached.",
      "<b>F010 / F011:</b> Empty drum/dry load detected, respectively."
    ],
    "sources": [
      "74"
    ],
    "action": "Faults need appliance diagnosis; F07 needs an electrician. For F09, assess loading and airflow as well as the appliance. F010/F011 may reflect the load rather than a failed part.",
    "category": "Fault / load condition (see each code)",
    "route": "Appliance repair; electrical or load assessment as stated",
    "page": 21
  },
  {
    "id": "audit_samsung_heatpump",
    "brand": "Samsung",
    "codes": [
      "tC",
      "tC5",
      "dC",
      "HC",
      "5C",
      "AC6",
      "3C"
    ],
    "title": "DV22N heat-pump messages",
    "scope": "DV22N685*H* / DV22N680*H*; owner manual DC68-03650E-07, p.50. Ventless heat-pump models.",
    "kind": "Fault / warning",
    "lines": [
      "<b>tC / tC5:</b> Air/compressor temperature sensor issue, respectively.",
      "<b>dC:</b> Door open. <b>HC:</b> Compressor overheated.",
      "<b>5C:</b> Water tank full or drain-pump problem.",
      "<b>AC6:</b> Main-to-inverter control communication problem.",
      "<b>3C:</b> Motor operation problem."
    ],
    "sources": [
      "75"
    ],
    "action": "dC: close the door. 5C: empty the tank as instructed. tC: perform filter/heat-exchanger care. HC: request service. Follow the manual restart steps for other messages; recurring faults need appliance repair.",
    "category": "Fault / warning",
    "route": "Owner action + Appliance repair; no outdoor exhaust duct",
    "page": 42
  },
  {
    "id": "audit_lg_te7",
    "brand": "LG",
    "codes": [
      "tE7"
    ],
    "title": "tE7 | Temperature sensor",
    "scope": "DLEX7600*E / DLGX7601*E; owner manual p.59.",
    "kind": "Fault / warning",
    "lines": [
      "Temperature-sensor failure; this manual groups tE1 through tE7 together."
    ],
    "sources": [
      "76"
    ],
    "action": "Turn off the dryer and arrange appliance service.",
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 31
  },
  {
    "id": "audit_lg_ee",
    "brand": "LG",
    "codes": [
      "EE"
    ],
    "title": "EE | Control memory",
    "scope": "LG US support; DLGX8001 / DLEX8000 manual p.25 specifically lists EE as a service-test-only display.",
    "kind": "Fault / warning",
    "lines": [
      "Electronic control memory fault."
    ],
    "sources": [
      "77",
      "78"
    ],
    "action": "Follow the model-prescribed reset. Arrange appliance repair if the fault persists.",
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 29
  },
  {
    "id": "audit_frigidaire_center_motor",
    "brand": "Frigidaire",
    "codes": [
      "E41",
      "E42",
      "E51",
      "E52",
      "E53",
      "E54"
    ],
    "title": "Laundry-center door and motor faults",
    "scope": "FFLG3900UW laundry center; dryer-only error table, p.7. Meanings differ from some standalone models.",
    "kind": "Fault / warning",
    "lines": [
      "<b>E41:</b> Door open when cycle starts. <b>E42:</b> Door-closed sensing fault.",
      "<b>E51:</b> Drum motor relay fault. <b>E52:</b> Motor-start sensing fault.",
      "<b>E53:</b> Motor switch fault. <b>E54:</b> Motor sensing circuit fault."
    ],
    "sources": [
      "27"
    ],
    "action": "E41: close the door. Persistent E41 or other faults: appliance repair.",
    "category": "Fault / warning",
    "route": "Owner action for E41; appliance repair otherwise",
    "page": 17
  },
  {
    "id": "audit_frigidaire_center_heat",
    "brand": "Frigidaire",
    "codes": [
      "E61",
      "E63",
      "E64",
      "E67",
      "E71",
      "E72"
    ],
    "title": "Laundry-center heating and sensor faults",
    "scope": "FFLG3900UW laundry center; dryer-only error table, p.7. Meanings differ from some standalone models.",
    "kind": "Fault / warning",
    "lines": [
      "<b>E61:</b> Heater relay fault. <b>E63 / E64:</b> Heater short/open fault, respectively.",
      "<b>E67:</b> Heating-monitor circuit fault.",
      "<b>E71 / E72:</b> Temperature sensor open/short, respectively."
    ],
    "sources": [
      "27"
    ],
    "action": "Arrange appliance repair.",
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 18
  },
  {
    "id": "audit_frigidaire_center_control",
    "brand": "Frigidaire",
    "codes": [
      "E91",
      "E92",
      "E93",
      "E94",
      "E97",
      "E9C",
      "EBD",
      "EBE",
      "EBF",
      "EF6"
    ],
    "title": "Laundry-center control faults",
    "scope": "FFLG3900UW laundry center; dryer-only error table, p.7. Meanings differ from some standalone models.",
    "kind": "Fault / warning",
    "lines": [
      "<b>E91 / E92:</b> Control compatibility or communication fault.",
      "<b>E93 / E94 / E97 / E9C:</b> Configuration or program fault.",
      "<b>EBD / EBE / EBF:</b> Safety-relay circuit fault.",
      "<b>EF6:</b> Safety reset/control fault."
    ],
    "sources": [
      "27"
    ],
    "action": "Arrange appliance repair.",
    "category": "Fault / warning",
    "route": "Appliance repair",
    "page": 18
  },
  {
    "id": "audit_frigidaire_center_supply",
    "brand": "Frigidaire",
    "codes": [
      "EB1",
      "EB2",
      "EB3",
      "EB4"
    ],
    "title": "Laundry-center supply faults",
    "scope": "FFLG3900UW laundry center; dryer-only error table, p.7. Meanings differ from some standalone models.",
    "kind": "Fault / warning",
    "lines": [
      "<b>EB1:</b> Supply frequency outside limits.",
      "<b>EB2 / EB3:</b> Supply voltage high/low, respectively.",
      "<b>EB4:</b> Supply wiring fault."
    ],
    "sources": [
      "27"
    ],
    "action": "Arrange qualified electrical assessment and appliance diagnosis.",
    "category": "Fault / warning",
    "route": "Electrical assessment + Appliance repair",
    "page": 19
  },
  {
    "id": "audit_fisher_operating",
    "brand": "Fisher & Paykel",
    "codes": [
      "MAX TIME REACHED",
      "ROOM TEMP LOW",
      "ROOM TEMP HIGH",
      "WATER TANK FULL",
      "CYCLE PAUSED"
    ],
    "title": "Heat-pump operating alerts",
    "scope": "DH9060D5, DH9060DG5, DH1060D5, DH1060DG5; AU/NZ heat-pump guide 433287A, p. 34.",
    "kind": "Operating alert",
    "lines": [
      "<b>MAX TIME REACHED:</b> The eight-hour cycle limit was reached.",
      "<b>ROOM TEMP LOW / ROOM TEMP HIGH:</b> Room temperature prevents operation.",
      "<b>WATER TANK FULL:</b> Empty the tank as instructed.",
      "<b>CYCLE PAUSED:</b> Power was interrupted."
    ],
    "sources": [
      "52"
    ],
    "action": "Follow the displayed instructions. Allow room temperature to return to the operating range; resume interrupted cycles as directed. Repeated timeouts need assessment.",
    "category": "Operating alert",
    "route": "Owner action; appliance assessment if unresolved",
    "page": 16
  },
  {
    "id": "audit_samsung_hybrid",
    "brand": "Samsung",
    "codes": [
      "dC",
      "AC",
      "HC",
      "9C1",
      "9C9",
      "TC",
      "3C",
      "5C",
      "NC",
      "NC2",
      "BC2",
      "BC4"
    ],
    "title": "DV45DG6000 heat-pump messages",
    "scope": "DV45DG6000** ventless hybrid heat-pump family; September 2025 owner manual, p.59.",
    "lines": [
      "<b>dC:</b> Door not properly closed. <b>AC:</b> Control communication problem.",
      "<b>HC:</b> High-temperature heating check; perform the manual’s lint-filter care. <b>9C1:</b> Check power supply; persistent display needs service.",
      "<b>9C9:</b> Power-module overheating check. <b>TC:</b> Temperature-sensor resistance outside limits. <b>3C:</b> Circuit-board check needed.",
      "<b>5C:</b> Full water tank or drain-pump problem. Empty the tank; persistent trouble needs service.",
      "<b>NC:</b> Lint filter or heat-exchanger protective cover not inserted. <b>NC2:</b> Heat-exchanger protective cover not inserted. Refit as instructed.",
      "<b>BC2 / BC4:</b> A button is being pressed continuously; check for a stuck button."
    ],
    "action": "Follow the permitted owner checks. For TC, turn off and contact Samsung; for 3C, unplug and contact Samsung. Any persistent code needs appliance service. These ventless models do not have an outdoor dryer exhaust duct.",
    "sources": [
      "400"
    ],
    "route": "Owner action + Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 41
  },
  {
    "id": "audit_midea_67",
    "brand": "Midea",
    "codes": [
      "C9",
      "E3",
      "E4",
      "E5"
    ],
    "title": "C9 / E3 / E4 / E5 — 6.7-cu.-ft. models",
    "scope": "MLTE37N1BWW / MLTG37N1BWW; owner manual, p.42. The chart also supplies indicator-light patterns.",
    "lines": [
      "<b>C9:</b> Circuit-board failure. <b>E3:</b> Front temperature sensor failure. <b>E5:</b> Rear temperature sensor failure.",
      "<b>E4:</b> Humidity-sensor failure; automatic drying may over-dry the load."
    ],
    "action": "For C9, E3 or E5, stop using the dryer and request appliance service. For E4, arrange service; the manual permits timed cycles while noting the over-drying risk.",
    "sources": [
      "401"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 34
  },
  {
    "id": "audit_haier_hp",
    "brand": "Haier",
    "codes": [
      "F2",
      "F32",
      "F33",
      "F4",
      "FC2",
      "FC0"
    ],
    "title": "Heat-pump component faults — NZ/AU",
    "scope": "HDHP80AW1 / HDHP80AWB1 only; New Zealand / Australia user guide, p.22.",
    "lines": [
      "<b>F2:</b> Drain-pump or water-level-switch failure.",
      "<b>F32 / F33:</b> Condenser temperature-sensor circuit open or shorted; the guide groups the two codes.",
      "<b>F4:</b> Laundry temperature does not change. <b>FC2:</b> Main-board/display communication failure. <b>FC0:</b> Display-board communication failure."
    ],
    "action": "Contact Haier appliance service. These definitions do not apply to the HLTD500 vented family.",
    "sources": [
      "402"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 23
  },
  {
    "id": "audit_haier_hp_care",
    "brand": "Haier",
    "codes": [
      "CLn",
      "CLn both Lint Fltr",
      "E6",
      "H20 FULL"
    ],
    "title": "Heat-pump filter and tank alerts — NZ/AU",
    "scope": "HDHP80AW1 / HDHP80AWB1 only; New Zealand / Australia user guide, p.22.",
    "lines": [
      "<b>CLn / “CLn both Lint Fltr”:</b> Lint-filter blockage alert. <b>E6:</b> Filter-clogging alarm. Follow the model’s filter-care instructions and check for damage or trapped material.",
      "<b>H20 FULL:</b> Water tank full. Empty the tank; when using a drain hose, check the permitted tank/hose blockage checks."
    ],
    "action": "Complete the owner-care steps; persistent alerts need appliance servicing. On these heat-pump models, E6 does not diagnose an outdoor exhaust blockage.",
    "sources": [
      "402"
    ],
    "route": "Owner action + Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 23
  },
  {
    "id": "audit_haier_eu",
    "brand": "Haier",
    "codes": [
      "F2",
      "F32",
      "F33",
      "F4",
      "F5",
      "L0",
      "E2"
    ],
    "title": "Regional heat-pump messages — European families",
    "scope": "HD90-A2979, HD100-A2979, HD80-A3979, HD90-A3979, HD90-A3979S, HD90-A3S979; cited English manual, p.22. E2 is limited to HD100-A2979.",
    "lines": [
      "<b>F2:</b> Drain-pump error. <b>F32 / F33:</b> Condenser temperature-sensor circuit open or shorted, grouped in the manual.",
      "<b>F4:</b> Laundry temperature does not change. <b>F5:</b> Main-board/display communication failure in this manual revision.",
      "<b>L0:</b> Room too cold; the manual requires air temperature above 5°C (41°F). <b>E2:</b> Door not closed or door-lock failure on HD100-A2979 only."
    ],
    "action": "Follow the room-temperature or door check where applicable. Other faults, or a recurring code, require manufacturer service. Match the manual revision before interpreting F5 or FC2.",
    "sources": [
      "404"
    ],
    "route": "Owner action + Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 24
  },
  {
    "id": "audit_ge_ultrafresh",
    "brand": "GE",
    "codes": [
      "1",
      "2",
      "6",
      "7",
      "E7",
      "8",
      "9",
      "10",
      "11",
      "13",
      "14",
      "15",
      "19"
    ],
    "title": "UltraFresh stored fault numbers",
    "scope": "GFD55 / GFD65 / GFD85 ESSN, GSSN, ESPN and GSPN families, plus GFV55ESSN; service guide 31-9349 Rev.1, pp.52,56. Stored fault lookup; not the GE Profile Vent Health test.",
    "lines": [
      "<b>1 / 2:</b> Inlet/outlet temperature-sensor readings out of range. <b>6:</b> Stuck button. <b>7 / E7:</b> Incorrect supply wiring.",
      "<b>8 / 13:</b> Door-latch/switch signal remains closed. <b>14:</b> Door-latch signal pulsing error. <b>19:</b> Door-latch signal lost while running; a power dip can trigger it.",
      "<b>9 / 10:</b> Dry-load/empty-drum detection tripped, respectively. The service chart also calls for sensor checks.",
      "<b>11:</b> Blocked-vent detection. Have the exhaust assessed and serviced if restricted.",
      "<b>15:</b> Ask GE to confirm the interpretation for the model. The cited chart’s heading and stated trigger conflict; do not infer a water leak from this number."
    ],
    "action": "Give stored numbers to the service provider; do not attempt internal tests. Code 7/E7 needs qualified electrical assessment. Other persistent faults need appliance diagnosis; code 11 calls for vent assessment.",
    "sources": [
      "403"
    ],
    "route": "Appliance repair; vent / electrical assessment as stated",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 20
  },
  {
    "id": "audit_hisense",
    "brand": "Hisense",
    "codes": [
      "F06",
      "F09",
      "F10",
      "F20",
      "F21",
      "F22",
      "F50",
      "F51"
    ],
    "title": "DH5S452 heat-pump fault codes",
    "scope": "DH5S452BW / DH5S452BB / DH5S452BT; North American user manual, p.56. Some codes apply only to equipped models.",
    "lines": [
      "<b>F06:</b> Motor stalled. <b>F10:</b> Motor-phase problem. <b>F09:</b> Supply voltage too high or low.",
      "<b>F20:</b> Display/Wi-Fi communication problem. <b>F21:</b> Display/power-board problem. <b>F22:</b> Motor-control/power-board problem.",
      "<b>F50 / F51:</b> Sensor abnormality; this owner manual does not assign each number to a specific sensor."
    ],
    "action": "Request appliance service. For F21/F22, the manual permits switching off, restarting and pressing Start/Pause once; recurrence needs service. F09 may require a qualified electrician. Do not adjust the electrical supply yourself.",
    "sources": [
      "405"
    ],
    "route": "Appliance repair + Electrical assessment where indicated",
    "category": "Fault / warning",
    "kind": "Fault / warning",
    "page": 24
  },
  {
    "id": "audit_whirlpool_f1e4",
    "brand": "Whirlpool",
    "codes": [
      "F1E4",
      "F1 E4"
    ],
    "title": "F1E4 / F1 E4",
    "scope": "Whirlpool general dryer-support article; confirm applicability with the full model. Not a verified chart for every Whirlpool platform.",
    "lines": [
      "The control unit or its wiring may have a problem. This alert does not establish an exhaust restriction."
    ],
    "action": "Follow the model’s restart guidance if permitted; a returning code needs appliance service.",
    "sources": [
      "406"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 46
  },
  {
    "id": "audit_midea_uk",
    "brand": "Midea",
    "codes": [
      "E33",
      "E64",
      "E82"
    ],
    "title": "E33 / E64 / E82 — UK heat-pump models",
    "scope": "MD200H90WB/W-UK / MD200H100WB/W-UK; owner manual, p.31. Do not transfer these meanings to similarly named regional models without their manual.",
    "lines": [
      "<b>E33:</b> Temperature-sensor error. <b>E64:</b> Motor communication error. <b>E82:</b> Circuit-board communication error."
    ],
    "action": "Unplug the dryer and contact the service center as instructed in this manual. These messages do not diagnose an outdoor exhaust restriction.",
    "sources": [
      "407"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 34
  },
  {
    "id": "final_whirlpool_e123",
    "brand": "Whirlpool",
    "codes": [
      "E1",
      "E2",
      "E3"
    ],
    "title": "E1 / E2 / E3 · Legacy electronic dryers",
    "scope": "Dryers using Whirlpool technical sheet 3979300 Rev. A. Confirm the sheet for the actual model.",
    "lines": [
      "<b>E1 / E2:</b> Temperature-sensor circuit open/short, respectively.",
      "<b>E3:</b> Control/console compatibility problem identified when entering diagnostic mode."
    ],
    "action": "Arrange appliance repair. These codes do not establish an exhaust restriction. No service-mode entry is needed to use this guide.",
    "sources": [
      "408"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 45
  },
  {
    "id": "final_whirlpool_hp_sensors",
    "brand": "Whirlpool",
    "codes": [
      "F1E1",
      "F2E1",
      "F3E1",
      "F3E2",
      "F3E5",
      "F3E6",
      "F3E7",
      "F3E8",
      "F3E9",
      "F4E1"
    ],
    "title": "HybridCare · Control, sensor and heating faults",
    "scope": "WED99HEDW0 / WED99HEDC0 HybridCare heat-pump dryers; ventless. Other platforms use some of these codes differently.",
    "lines": [
      "<b>F1E1:</b> Control fault. <b>F2E1:</b> Button/interface fault.*",
      "<b>F3E1 / F3E2:</b> Outlet temperature sensor open/short. <b>F3E5:</b> Compressor and outlet sensors open.",
      "<b>F3E6 / F3E7:</b> Moisture sensor open/short.* <b>F3E8 / F3E9:</b> Compressor sensor open/short.",
      "<b>F4E1:</b> Heater relay/connection fault.* <b>*Diagnostic-only display.</b>"
    ],
    "action": "Arrange appliance repair.",
    "sources": [
      "409"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 46
  },
  {
    "id": "final_whirlpool_hp_air",
    "brand": "Whirlpool",
    "codes": [
      "F4E3",
      "LF"
    ],
    "title": "F4E3 / LF · HybridCare airflow and filter",
    "scope": "WED99HEDW0 / WED99HEDC0 HybridCare heat-pump dryers; ventless. Other platforms use some of these codes differently.",
    "lines": [
      "<b>F4E3:</b> Restricted internal airflow. <b>LF:</b> Lint filter removed or not seated."
    ],
    "action": "Follow lint-screen and secondary-filter care; seat the filter. Persistent trouble needs appliance servicing, not outdoor exhaust servicing.",
    "sources": [
      "409"
    ],
    "route": "Owner action / internal airflow servicing",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 47
  },
  {
    "id": "final_whirlpool_hp_other",
    "brand": "Whirlpool",
    "codes": [
      "PF",
      "L2",
      "F4E4",
      "F6E1",
      "F6E2",
      "F9E1"
    ],
    "title": "HybridCare · Power, communication and drainage",
    "scope": "WED99HEDW0 / WED99HEDC0 HybridCare heat-pump dryers; ventless. Other platforms use some of these codes differently.",
    "lines": [
      "<b>PF:</b> Power interruption. <b>L2 / F4E4:</b> Low supply voltage.",
      "<b>F6E1 / F6E2:</b> Control communication fault. <b>F9E1:</b> Drainage fault."
    ],
    "action": "Follow the manual’s restart guidance for PF; recurring faults need appliance repair or electrical assessment.",
    "sources": [
      "409"
    ],
    "route": "Owner action + Appliance repair + Electrical assessment",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 48
  },
  {
    "id": "final_samsung_hp_drive",
    "brand": "Samsung",
    "codes": [
      "3C1",
      "3C2",
      "3C3",
      "3C4",
      "3C5",
      "3C6",
      "3C7",
      "3C8",
      "3CA",
      "3CA1",
      "3CA2",
      "3CA3",
      "3CA4",
      "3CA5",
      "3CA6",
      "3CA7",
      "3CA8",
      "9C1",
      "9C2",
      "9CA1",
      "9CA2"
    ],
    "title": "Heat-pump models · Motor and supply subcodes",
    "scope": "DV22N6800HW/A2, DV22N6800HW/AC and DV22N6850HX/A2 heat-pump models; service-chart extensions to the owner messages. Not a brand-wide code list.",
    "lines": [
      "<b>3C1–3C8:</b> Drum motor/inverter fault family; 3C1 can indicate overloading.",
      "<b>3CA / 3CA1–3CA8:</b> Compressor inverter fault family.",
      "<b>9C1 / 9C2:</b> Drum inverter supply fault. <b>9CA1 / 9CA2:</b> Compressor inverter supply fault."
    ],
    "action": "For 3C1, reduce an excessive load to the manual’s limit. Persistent faults need appliance repair; supply faults may require an electrician.",
    "sources": [
      "410"
    ],
    "route": "Appliance repair + Electrical assessment",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 38
  },
  {
    "id": "final_samsung_hp_sensor",
    "brand": "Samsung",
    "codes": [
      "AC4",
      "ACA",
      "tC7",
      "tC8",
      "tCA",
      "tC9",
      "tC4",
      "HC5"
    ],
    "title": "Heat-pump models · Communication and temperature subcodes",
    "scope": "DV22N6800HW/A2, DV22N6800HW/AC and DV22N6850HX/A2 heat-pump models; service-chart extensions to the owner messages. Not a brand-wide code list.",
    "lines": [
      "<b>AC4:</b> Wi-Fi/main-board communication fault in line-test mode. <b>ACA:</b> Compressor inverter communication fault.",
      "<b>tC7 / tC8 / tCA:</b> Temperature sensors 3/4/5, respectively. <b>tC9 / tC4:</b> Compressor/drum inverter temperature-sensor fault, respectively.",
      "<b>HC5:</b> Repeated compressor stops from high temperature."
    ],
    "action": "Arrange appliance repair. These ventless-model faults do not identify an outdoor exhaust restriction.",
    "sources": [
      "410"
    ],
    "route": "Appliance repair",
    "category": "Fault / warning",
    "kind": "Fault",
    "page": 39
  },
  {
    "id": "samsung_h01",
    "brand": "Samsung",
    "codes": [
      "H01"
    ],
    "title": "H01 · vent-test reminder",
    "scope": "DVE47CG3500* / DVG47CG3500*, manual revision dated January 9, 2026. Earlier revisions may differ.",
    "kind": "Warning / reminder",
    "lines": [
      "A scheduled alarm after every 300 operations asks you to run the vent blockage test. H01 itself is not a measured blockage result."
    ],
    "action": "Run the model’s vent blockage test. If it reports C90 / C9, arrange exhaust servicing and repeat the test as directed.",
    "sources": [
      "415"
    ],
    "category": "Warning / reminder",
    "route": "Owner action + Vent / airflow servicing when indicated",
    "page": 41
  },
  {
    "id": "samsung_vent_words",
    "brand": "Samsung",
    "codes": [
      "Check the lint filter or vent condition"
    ],
    "title": "Check the lint filter or vent condition",
    "scope": "Samsung DVG53BB8900 series with vent sensor, cited user manual. Do not generalize to every Bespoke or Laundry Hub model.",
    "kind": "Warning / reminder",
    "lines": [
      "The vent sensor prompts an inspection of the lint filter and exhaust. Restrictions can include lint, excessive vent length or too many bends."
    ],
    "action": "Follow the manual’s lint-filter care instructions and arrange exhaust assessment and servicing if needed.",
    "sources": [
      "416"
    ],
    "category": "Warning / reminder",
    "route": "Owner action + Vent / airflow servicing when indicated",
    "page": 40
  },
  {
    "id": "samsung_nearly_clogged",
    "brand": "Samsung",
    "codes": [
      "Vent is nearly clogged"
    ],
    "title": "Vent is nearly clogged",
    "scope": "Samsung DVE60A9900V/A3 vent blockage test, cited user manual.",
    "kind": "Warning / reminder",
    "lines": [
      "The manual defines this test result as more than 80% vent blockage; drying performance may suffer."
    ],
    "action": "Follow lint-filter care instructions and arrange professional exhaust assessment and servicing.",
    "sources": [
      "417"
    ],
    "category": "Warning / reminder",
    "route": "Owner action + Vent / airflow servicing when indicated",
    "page": 43
  }
];
const DVSC_SOURCES = {
  "1": [
    "LG, Error Code List",
    "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20152310891742"
  ],
  "2": [
    "Samsung, Run a Vent Blockage Test",
    "https://www.samsung.com/us/support/answer/ANS10004809/"
  ],
  "3": [
    "Whirlpool, Error Codes in Dryers",
    "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers"
  ],
  "4": [
    "Whirlpool, AF or Check Vent",
    "https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Error_Codes/AF_or_%22Check_Vent%22/AF_or_%22Check_Vent%22_-_Dryer"
  ],
  "5": [
    "Maytag, Error Codes in Dryers",
    "https://producthelp.maytag.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers"
  ],
  "6": [
    "Maytag, AF or Check Vent",
    "https://producthelp.maytag.com/Laundry/Dryers/Dryer/Error_Codes/AF_or_%22Check_Vent%22/AF_or_%22Check_Vent%22_-_Dryer"
  ],
  "7": [
    "Amana, AF or Check Vent",
    "https://producthelp.amana.com/Laundry/Dryers/Dryer/Error_Codes/AF_or_%22Check_Vent%22/AF_or_%22Check_Vent%22_-_Dryer"
  ],
  "8": [
    "GE, Check Vent Sensor Alert",
    "https://products.geappliances.com/appliance/gea-support-search-content?contentId=39556"
  ],
  "9": [
    "Electrolux, Laundry Dryer Error Code Guide",
    "https://owner.electrolux.com/support-articles/article/1820071-laundry-dryer-error-code-guide"
  ],
  "10": [
    "Bosch, manual 9000407521",
    "https://media3.bosch-home.com/Documents/9000407521_A.pdf"
  ],
  "11": [
    "Kenmore, original owner's manual (retailer-hosted copy)",
    "https://www.appliancefactoryparts.com/content/pdfs/167134-1.pdf"
  ],
  "12": [
    "Miele, Fault F66",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f66-91861736203"
  ],
  "13": [
    "Miele, Clean out airways indicator",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/clean_out_airways_indicator_light_comes_on-91769788299"
  ],
  "14": [
    "Beko, HPD24414W2 manual",
    "https://www.beko.com/content/dam/united-states-us-aem/united-states-us-aemProductCatalog/product-documents/7188283430-HPD24414W2/en-US-7188283430-202404161009938-User-Manual---File-Longen-US.pdf"
  ],
  "15": [
    "Speed Queen, Quantum Platinum control manual",
    "https://docs.alliancelaundry.com/tech_pdf/Production/D516168en.pdf"
  ],
  "16": [
    "Fisher & Paykel, AU/NZ heat-pump dryer manual",
    "https://www.fisherpaykel.com/on/demandware.static/-/Sites-fpa-master-catalog/default/dw81ac8270/GeneralFiles-FisherPaykelAU/FP-UserGuide-en-DH9060D5-DH9060DG5-DH1060D5-DH1060DG5-Dryer-0-433287A-NZ-AU.pdf"
  ],
  "17": [
    "Frigidaire technical-sheet transcription, unverified lead",
    "https://manuals.plus/m/290619d911ab0ffda1654bcf4c124dcfef6398d6bcb92823695ee344a520bd3d"
  ],
  "18": [
    "Insignia, original user guide",
    "https://files.bbystatic.com/S1j%2F7PjQviQMJTp6mMXEpQ%3D%3D/User%2BGuide"
  ],
  "19": [
    "Reddit, Miele F066 model lead",
    "https://www.reddit.com/r/Miele/comments/1gzze2d/f066_error_code_in_miele_dryer_only_with_towels/"
  ],
  "20": [
    "LG original owner's manual MFL70442647 Rev.05_083120, hosted by AJ Madison",
    "https://assets.ajmadison.com/ajmadison/itemdocs/DLE3600__DLG3601__DLEX4000__DLGX4001__DLEX4200__DLGX4201__DLEX4500__DLGX4501__Owner_s_Manual_EN_ESP.pdf"
  ],
  "21": [
    "Samsung original user manual DC68-03381T-08, DVE(G)45R6300*/DVE(G)45R6100*, hosted by Syndigo",
    "https://content.syndigo.com/asset/2a8ad309-ddab-46a8-b8f8-9f463cbc1682/original.pdf"
  ],
  "22": [
    "GE Profile PTD70EBPTDG model-linked owner manual 49-3000244 Rev 11, p.12",
    "https://images.salsify.com/image/upload/s--CtmcEllD--/d743b0409b5c93ef8652710f5527286561e0f72a.pdf"
  ],
  "23": [
    "GE Appliances, Front Load Dryers – Vent Sensing",
    "https://products.geappliances.com/appliance/gea-support-search-content?contentId=39776"
  ],
  "24": [
    "ASKO T754 W owner manual; original hosted by AJ Madison",
    "https://assets.ajmadison.com/ajmadison/itemdocs/T754-usermanual.pdf"
  ],
  "25": [
    "Fisher & Paykel 517760B service manual; reproduced by ManualsLib, p. 29 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1112005/Fisher-And-Paykel-Degx1.html?page=29"
  ],
  "26": [
    "Blomberg DV17542 owner manual; original hosted by Manuals.plus",
    "https://manuals.plus/m/975b6e41ce8181b04ef85ce859352593ead2909b08c77ea22463ee18e4f53499.pdf"
  ],
  "27": [
    "Frigidaire FFLG3900UW technical document; reproduced by ManualOwl, p. 7",
    "https://www.manualowl.com/m/Frigidaire/FFLG3900UW/Manual/532316?page=7"
  ],
  "28": [
    "Insignia 6.7-cu.-ft. dryer guide V7; official Best Buy document",
    "https://files.bbystatic.com/tMIp6xcVuy7SL3zyUIWeBg%3D%3D/NS-FDRE67WH8A_-C_NS-FDRG67WH8A_19-0120_MAN_V7_ENG_Final_lr.pdf"
  ],
  "29": [
    "Midea 7.5-cu.-ft. dryer owner manual; official document",
    "https://www.midea.com/content/dam/midea-aem/us/laundry/dryers/7-5-cu-ft-top-load-matching-dryer-mlg45n3bww/User%20Manual%207.5%20dryer_MLE%28G%2945N3BWW.pdf"
  ],
  "30": [
    "Admiral AD-1 owner manual 53-4623; original hosted by PartSelect",
    "https://partselectca-dsfph5cffxaaesb6.z01.azurefd.net/assets/manuals/6AB97A5C1343694B6E0DE24FA46479DEB4EC33EF.pdf"
  ],
  "31": [
    "Hotpoint HTX26EASWWW official model documentation page",
    "https://products.geappliances.com/appliance/gea-specs/HTX26EASWWW/parts"
  ],
  "32": [
    "Hotpoint owner manual 49-3000367 Rev 2; linked by official model page",
    "https://images.salsify.com/image/upload/s--bCbLwlRq--/bibgvy3lenfqvo3vwhf7.pdf"
  ],
  "33": [
    "Roper RED4516FW official Use and Care Guide",
    "https://www.roperappliances.com/content/dam/global/documents/roperappliances/Use-and-Care-Guide-RED4516FW.pdf"
  ],
  "34": [
    "Speed Queen Quantum Platinum Control D516168ENR4; pp. 10, 47",
    "https://docs.alliancelaundry.com/tech_pdf/Production/D516168en.pdf"
  ],
  "35": [
    "Kenmore Elite Oasis 110.C6706 series; original manual on ManualsLib, p. 20 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/703705/Kenmore-Elite-Oasis-110-C6706-Series.html?page=20"
  ],
  "36": [
    "Bosch WTMC8521UC / WTMC8520UC; original manual on ManualsDir, p. 22",
    "https://www.manualsdir.com/manuals/48961/bosch-wtmc8521uc-wtmc8520uc.html?page=22"
  ],
  "38": [
    "Amana official F4 E3 dryer support",
    "https://producthelp.amana.com/Laundry/Dryers/Dryer/Error_Codes/Starts_with_F/F4_E3_-_Error_Code_-_Dryer"
  ],
  "39": [
    "Whirlpool official F30 support — Commercial Grade Residential Dryer",
    "https://producthelp.whirlpool.com/Laundry/Commercial_Laundry/Dryer/Commercial_Grade_Residential_Dryer/Error_Codes/Starts_with_F/F30_-_Error_Code_-_Commercial_Dryer"
  ],
  "40": [
    "Maytag F30; Commercial Grade Residential Dryer support",
    "https://producthelp.maytag.com/Laundry/Commercial_Laundry/Dryer/Commercial_Grade_Residential_Dryer/Error_Codes/Starts_with_F/F30_-_Error_Code_-_Commercial_Dryer"
  ],
  "41": [
    "Miele official US F55 support",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f55-91860611595"
  ],
  "42": [
    "Samsung official US dryer error-code guide",
    "https://www.samsung.com/us/support/troubleshoot/TSG10001006/"
  ],
  "43": [
    "Frigidaire XXL electronic-dryer tech sheet 137518700B; original manufacturer document",
    "https://manuals.plus/m/290619d911ab0ffda1654bcf4c124dcfef6398d6bcb92823695ee344a520bd3d.pdf"
  ],
  "44": [
    "KitchenAid gas dryer owner manual W11744329 Rev B, p. 17",
    "https://www.kitchenaid.com/content/dam/global/documents/202409/owners-manual-w11744329-revb.pdf"
  ],
  "45": [
    "Crosley electric dryer owner manual W11744326B, p. 18",
    "https://www.crosley.com/uploads/1/0/8/1/108167455/ownersmanualw11744326b.pdf"
  ],
  "46": [
    "Haier HLTD500 manual 0180800442A; original on Parts Town",
    "https://www.partstown.com/modelManual/HAIE-HLTD500AEW_iom.pdf"
  ],
  "47": [
    "Whirlpool All-In-One F4E3 support",
    "https://producthelp.whirlpool.com/Laundry/All-In-One_Washer_Dryer/Error_Codes/F4E3_-_Error_Code_-_All-In-One_Washer_Dryer"
  ],
  "48": [
    "LG US drying-performance support; d85",
    "https://www.lg.com/us/support/help-library/not-heating-not-drying-or-long-time-drying--1432223739634"
  ],
  "49": [
    "Kenmore MFL70442637; original guide on ManualMachine",
    "https://manualmachine.com/kenmore/79681362910/6356801-owners-manual/"
  ],
  "50": [
    "Samsung US dryer icon support",
    "https://www.samsung.com/us/support/troubleshoot/TSG10007243/"
  ],
  "51": [
    "Bosch Egypt official dryer error table; regional platform",
    "https://www.bosch-home.com/eg/en/service/get-support/28_support_error_codes_dryers_seo_update"
  ],
  "52": [
    "Fisher & Paykel AU/NZ heat-pump guide 433287A; original manual reproduced by Manuals.plus",
    "https://manuals.plus/m/afc79d4ad50a4e6068d23f0fc767ff19b937b7d85ed2a9c0b19657e3f774353d"
  ],
  "53": [
    "Legacy electronic-dryer tech sheet W10258382B; original manufacturer document",
    "https://parts.alliancelaundry.com/files/docs/maytag-whirlpool/Tech-Sheet-W10258382-Rev-B.pdf"
  ],
  "54": [
    "Dryer tech sheet 134509400C; original on Home Depot repair (retailer-hosted copy)",
    "https://www.appliancerepair.homedepot.com/assets/manuals/CFED02C69926815321BD3B4769ADEB12A62409B2.pdf"
  ],
  "55": [
    "Electrolux Service Tech Hand Book 5995588729 (February 2011), section 3 (archived copy, third-party host)",
    "https://device.report/m/83a0e8d046d1238abe2a8644097c29f6af01f610189fcc5821146d5cca901b25.pdf"
  ],
  "56": [
    "Whirlpool Laundry Tower F4E3 support",
    "https://producthelp.whirlpool.com/Laundry/Stacked_Laundry_Center/Laundry_Tower/Error_Codes/Dryer/F4E3_Error_Code"
  ],
  "57": [
    "Summit SLD242W / LDHP24 manual",
    "https://www.summitappliance.com/document/743?m=SLD242W"
  ],
  "58": [
    "Magic Chef MCSDRY35W manual",
    "https://mcappliance.com/amfile/file/download/file/315/product/4970/"
  ],
  "59": [
    "LG updated error list",
    "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482"
  ],
  "60": [
    "Miele message index",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/display_messages_and_light_indicators"
  ],
  "61": [
    "Whirlpool and Maytag W10881701 service manual; WED/WGD9500E*, MEDB/MGDB955F*",
    "https://www.maytag.com/content/dam/global/documents/201703/servicemanual-w10881701-l-91.pdf"
  ],
  "62": [
    "GE Profile UltraFast Combo fault and status messages",
    "https://products.geappliances.com/appliance/gea-support-search-content?contentId=000063878"
  ],
  "63": [
    "ASKO T611VUW owner manual, p.37",
    "https://www.manualshelf.com/manual/asko/t611vuw/manual-english/page-37.html"
  ],
  "64": [
    "Haier HLTD500 family owner manual, p.32 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1060034/Haier-Hltd500aew.html?page=32"
  ],
  "65": [
    "Amana official dryer error guide",
    "https://producthelp.amana.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers"
  ],
  "66": [
    "ASKO T611VU.W.U / T611VU.W original manual, p.39 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/4530876/Asko-T611vu-W-U.html?page=39"
  ],
  "67": [
    "GE GFD14ESSNWW service guide 31-9309 Rev1, p.46 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/2982665/Haier-Ge-Gfd14essnww.html?page=46"
  ],
  "68": [
    "GE GFD14ESSNWW service guide 31-9309 Rev1, p.47 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/2982665/Haier-Ge-Gfd14essnww.html?page=47"
  ],
  "69": [
    "Miele TXD 160 WP heat-pump dryer, US manual M.-Nr. 12 123 871; F 066",
    "https://media.miele.com/downloads/5d/0b/00_96106EC61D151EDD8E9B5BBA564E5D0B.pdf"
  ],
  "70": [
    "GE Appliances owner center: PTD70EBPTDG and its linked manual",
    "https://products.geappliances.com/appliance/gea-specs/PTD70EBPTDG/support"
  ],
  "71": [
    "Whirlpool Duet Sport tech sheet W10177459A, p.3; original archived manual",
    "https://manuals.plus/m/64289754e893fa983c982b23306a6ed36f0af7492e2ec10c090177785fbc79ab.pdf"
  ],
  "72": [
    "KitchenAid Ensemble KGHS01PMT/WH and KEHS01PMT/WH technical education, p.6-2 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1814700/Kitchenaid-Ensemble-Kghs01pmt-Wh.html?page=72"
  ],
  "73": [
    "Maytag MDE9700A / MDG9700A service manual 16025911, pp.12-13 (archived copy, third-party host)",
    "https://s3.amazonaws.com/sm-backend-production-attachments/09001a50804117f3/Service%20Manual%20-%2016025911.pdf"
  ],
  "74": [
    "GE CleanSpeak GTD81 / GTD86 technical service manual 31-9243, p.41 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1743403/Ge-Cleanspeak-Gtd81espjmc.html?page=41"
  ],
  "75": [
    "Samsung DV22N685*H* / DV22N680*H* owner manual DC68-03650E-07, p.50",
    "https://org.downloadcenter.samsung.com/downloadfile/ContentsFile.aspx?CDSite=UNI_CA&OriginYN=N&ModelType=N&ModelName=DV22N6800HW&CttFileID=9182018&CDCttType=UM&VPath=UM%2F202305%2F20230504151518127%2FDC68-03650E-07_IB_DRYER_DV6850N_D.LED_EN_CFR_MES_211102.pdf"
  ],
  "76": [
    "LG DLEX7600*E / DLGX7601*E owner manual, p.59 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1276578/Lg-Dlex7600-Series.html?page=59"
  ],
  "77": [
    "LG, Blinking LED Error Codes; general US support",
    "https://www.lg.com/us/support/help-library/lg-dryer-blinking-led-error-codes-CT10000010-20154392612585"
  ],
  "78": [
    "LG DLGX8001 / DLEX8000 service manual, p.25 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1328662/Lg-Dlgx8001.html?page=25"
  ],
  "101": [
    "Miele US: F1",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f1-90283476363"
  ],
  "102": [
    "Miele US: F2",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f2-91861928203"
  ],
  "103": [
    "Miele US: F3",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f3-91862218507"
  ],
  "104": [
    "Miele US: F4",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f4-91862458251"
  ],
  "130": [
    "Miele US: F30",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f30-91862749835"
  ],
  "136": [
    "Miele US: F36",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f36-91863080459"
  ],
  "138": [
    "Miele US: F38",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f38-91863475723"
  ],
  "139": [
    "Miele US: F39",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f39-91863922827"
  ],
  "140": [
    "Miele US: F40",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f40-91866835723"
  ],
  "141": [
    "Miele US: F41",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f41-91864421771"
  ],
  "143": [
    "Miele US: F43",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f43-91864972683"
  ],
  "145": [
    "Miele US: F45",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f45-91865578123"
  ],
  "146": [
    "Miele US: F46",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f46-91866181003"
  ],
  "150": [
    "Miele US: F50",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f50-91860607627"
  ],
  "153": [
    "Miele US: F53",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f53-91867542283"
  ],
  "155": [
    "Miele US: F55",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f55-91860611595"
  ],
  "166": [
    "Miele US: F66",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f66-91861736203"
  ],
  "199": [
    "Miele US: F99",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f99-91869110923"
  ],
  "204": [
    "Miele US: F104",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f104-91869998603"
  ],
  "208": [
    "Miele US: F108",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f108-91870886923"
  ],
  "256": [
    "Miele US: F156",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f156-91871645323"
  ],
  "257": [
    "Miele US: F157",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f157-91872481163"
  ],
  "258": [
    "Miele US: F158",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f158-91873317643"
  ],
  "259": [
    "Miele US: F159",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f159-91874231563"
  ],
  "306": [
    "Miele US: F206",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f206-91875197323"
  ],
  "307": [
    "Miele US: F207",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f207-91876214923"
  ],
  "342": [
    "Miele US: F242",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f242-91877386763"
  ],
  "352": [
    "Miele US: F252",
    "https://www.mieleusa.com/support/customer-assistance/tumble_dryer-1322/all/fault_f252-207824785419"
  ],
  "400": [
    "Samsung, DV45DG6000** User Manual, September 25, 2025, p.59; original manufacturer document, archived copy (archived copy, third-party host)",
    "https://device.report/m/6b1609451507bc717ca54c73f0660bb0dda8619402dead8bfa4db0c720aacbab.pdf"
  ],
  "401": [
    "Midea, MLTE37N1BWW / MLTG37N1BWW User Manual, p.42",
    "https://www.midea.com/content/dam/midea-aem/us/manuals/MLTE37N1BWW-MLTG37N1BWW-User-Manual.pdf"
  ],
  "402": [
    "Haier, HDHP80AW1 / HDHP80AWB1 NZ/AU User Guide, V2, p.22; linked from Haier Australia",
    "https://dam.fisherpaykel.com/KZ3PKN00/at/p6bzx5xznp7t874gfw8bn48/Haier-UserGuide-en-HDHP80AW1-HDHP80AWB1-HeatPumpDryer-0-V2-NZ-AU.pdf"
  ],
  "403": [
    "GE Appliances, UltraFresh Dryer Technical Service Guide 31-9349, Rev.1, January 5, 2022, pp.52,56 (archived copy, third-party host)",
    "https://device.report/m/8677d23b88f6ebaa322a10bdd0202fd18312d4b289e78d7328e24dd911652d49_optim.pdf"
  ],
  "404": [
    "Haier, HD90/100-A2979 and HD80/90-A3979 family User Manual, p.22; original manufacturer document, archived copy (archived copy, third-party host)",
    "https://device.report/m/1e795277c22b9971fd50edce49bc35667c127e3b464340528f9d2cd10a8cf341.pdf"
  ],
  "405": [
    "Hisense, DH5S452BW / DH5S452BB / DH5S452BT User Manual, p.56; manufacturer document hosted by retailer",
    "https://documents.trailappliances.com/b/6/2/9/b629141cc5535d5676f8256b96161095b9094fc2_Hisense_DH5S452BW_user_guide.pdf"
  ],
  "406": [
    "Whirlpool, F1 E4 – Error Code – Dryer; general manufacturer support, checked November 5, 2026",
    "https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Error_Codes/Starts_with_F/F1_E4_-_Error_Code_-_Dryer"
  ],
  "407": [
    "Midea, MD200H90WB/W-UK / MD200H100WB/W-UK User Manual, p.31",
    "https://www.midea.com/content/dam/midea-aem/uk/laundry/dryer/md200h90wb-w/9-10kg.pdf"
  ],
  "408": [
    "Whirlpool technical sheet 3979300 Rev. A, p.1; legacy electronic dryer platform",
    "https://www.whirlpool.com/content/dam/global/documents/201605/techsheet-3979300-reva.pdf"
  ],
  "409": [
    "Whirlpool HybridCare technical education W10764068A, WED99HEDW0 / WED99HEDC0, pp.5-5–5-7 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/1206592/Whirlpool-Wed99hedw0.html?page=74"
  ],
  "410": [
    "Samsung DV22N6800HW/A2 / DV22N6800HW/AC / DV22N6850HX/A2 service manual, pp.25–26 (archived copy, third-party host)",
    "https://www.manualslib.com/manual/3947849/Samsung-Dv22n6800hw-A2.html?page=25"
  ],
  "411": [
    "LG owner manual MFL70442647, installation test, pp.29–30; original manufacturer document hosted by Lowe’s",
    "https://pdf.lowes.com/productdocuments/a9141a3a-db4d-4a05-9cd3-dcbe4ca04cac/40777585.pdf"
  ],
  "412": [
    "Bosch US: E01 / E02 lint-filter errors",
    "https://www.bosch-home.com/us/owner-support/dryers/error-codes/e01-and-e02"
  ],
  "413": [
    "Bosch US: E03 condensation drainage error",
    "https://www.bosch-home.com/us/owner-support/dryers/error-codes/e03"
  ],
  "414": [
    "Bosch US dryer error overview (E02 conflicts with dedicated dryer guidance)",
    "https://www.bosch-home.com/us/en/c/spotlight/blt56ded3b491bda225/owner-support/dryers/error-codes"
  ],
  "415": [
    "Samsung DVE(G)47CG3500* user manual, January 9, 2026, p.30; original manufacturer document, archived copy (archived copy, third-party host)",
    "https://device.report/m/7d0ca63f081d8032dc74e09bc25d3e2991023954882ee22be7325f0f1416a0e3"
  ],
  "416": [
    "Samsung DVG53BB8900 series user manual, May 30, 2022, p.57; original manufacturer document, archived copy (archived copy, third-party host)",
    "https://www.manualslib.com/manual/2913111/Samsung-Dvg53bb8900-Series.html?page=57"
  ],
  "417": [
    "Samsung DVE60A9900V/A3 user manual, installation check codes; original manufacturer manual reproduced by ManualsFile (archived copy, third-party host)",
    "https://manualsfile.com/product/p1baxyeahez.html"
  ]
};
