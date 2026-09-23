import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as createComponent, a as renderComponent, d as renderTemplate, f as maybeRenderHead, m as addAttribute, n as renderScript } from "./server_aiZN6gX_.mjs";
import "./compiler_S03YTfN1.mjs";
import { a as routes, i as products, r as getProductHref, t as $$Layout } from "./Layout_CykQUPIP.mjs";
//#region src/data/ralClassic.ts
var ralColorGroups = [
	{
		"id": "1",
		"prefix": "1",
		"label": "Żółte",
		"range": "1XXX",
		"count": 30,
		"previewHex": [
			"#CDBA88",
			"#D0B084",
			"#D2AA6D",
			"#F9A900"
		]
	},
	{
		"id": "2",
		"prefix": "2",
		"label": "Pomarańczowe",
		"range": "2XXX",
		"count": 14,
		"previewHex": [
			"#DA6E00",
			"#BA481C",
			"#BF3922",
			"#F67829"
		]
	},
	{
		"id": "3",
		"prefix": "3",
		"label": "Czerwone",
		"range": "3XXX",
		"count": 25,
		"previewHex": [
			"#A72920",
			"#9B2423",
			"#9B2321",
			"#861A22"
		]
	},
	{
		"id": "4",
		"prefix": "4",
		"label": "Fioletowe",
		"range": "4XXX",
		"count": 12,
		"previewHex": [
			"#816183",
			"#8D3C4B",
			"#C4618C",
			"#651E38"
		]
	},
	{
		"id": "5",
		"prefix": "5",
		"label": "Niebieskie",
		"range": "5XXX",
		"count": 25,
		"previewHex": [
			"#304F6E",
			"#0E4C64",
			"#00387A",
			"#1F3855"
		]
	},
	{
		"id": "6",
		"prefix": "6",
		"label": "Zielone",
		"range": "6XXX",
		"count": 37,
		"previewHex": [
			"#3C7460",
			"#366735",
			"#325928",
			"#50533C"
		]
	},
	{
		"id": "7",
		"prefix": "7",
		"label": "Szare",
		"range": "7XXX",
		"count": 38,
		"previewHex": [
			"#7A888E",
			"#8C979C",
			"#817863",
			"#797669"
		]
	},
	{
		"id": "8",
		"prefix": "8",
		"label": "Brązowe",
		"range": "8XXX",
		"count": 20,
		"previewHex": [
			"#89693F",
			"#9D622B",
			"#794D3E",
			"#7E4B27"
		]
	},
	{
		"id": "9",
		"prefix": "9",
		"label": "Białe i czarne",
		"range": "9XXX",
		"count": 15,
		"previewHex": [
			"#E9E0D2",
			"#D6D5CB",
			"#ECECE7",
			"#2B2B2C"
		]
	}
];
var ralClassicCatalog = [
	{
		"code": "1000",
		"hex": "#CDBA88",
		"name": "Zielony beżowy",
		"nameEn": "Green beige",
		"group": "1"
	},
	{
		"code": "1001",
		"hex": "#D0B084",
		"name": "Beżowy",
		"nameEn": "Beige",
		"group": "1"
	},
	{
		"code": "1002",
		"hex": "#D2AA6D",
		"name": "Żółty piaskowy",
		"nameEn": "Sand yellow",
		"group": "1"
	},
	{
		"code": "1003",
		"hex": "#F9A900",
		"name": "Żółty sygnałowy",
		"nameEn": "Signal yellow",
		"group": "1"
	},
	{
		"code": "1004",
		"hex": "#E49E00",
		"name": "Żółty złoty",
		"nameEn": "Golden yellow",
		"group": "1"
	},
	{
		"code": "1005",
		"hex": "#CB8F00",
		"name": "Żółty miodowy",
		"nameEn": "Honey yellow",
		"group": "1"
	},
	{
		"code": "1006",
		"hex": "#E19000",
		"name": "Żółty kukurydziany",
		"nameEn": "Maize yellow",
		"group": "1"
	},
	{
		"code": "1007",
		"hex": "#E88C00",
		"name": "Żółty narcyzowy",
		"nameEn": "Daffodil yellow",
		"group": "1"
	},
	{
		"code": "1011",
		"hex": "#AF8050",
		"name": "Brązowobeżowy",
		"nameEn": "Brown beige",
		"group": "1"
	},
	{
		"code": "1012",
		"hex": "#DDAF28",
		"name": "Żółty cytrynowy",
		"nameEn": "Lemon yellow",
		"group": "1"
	},
	{
		"code": "1013",
		"hex": "#E3D9C7",
		"name": "Biały perłowy",
		"nameEn": "Oyster white",
		"group": "1"
	},
	{
		"code": "1014",
		"hex": "#DDC49B",
		"name": "Kość słoniowa",
		"nameEn": "Ivory",
		"group": "1"
	},
	{
		"code": "1015",
		"hex": "#E6D2B5",
		"name": "Jasna kość słoniowa",
		"nameEn": "Light ivory",
		"group": "1"
	},
	{
		"code": "1016",
		"hex": "#F1DD39",
		"name": "Żółty siarkowy",
		"nameEn": "Sulfur yellow",
		"group": "1"
	},
	{
		"code": "1017",
		"hex": "#F6A951",
		"name": "Żółty szafranowy",
		"nameEn": "Saffron yellow",
		"group": "1"
	},
	{
		"code": "1018",
		"hex": "#FACA31",
		"name": "Żółty cynkowy",
		"nameEn": "Zinc yellow",
		"group": "1"
	},
	{
		"code": "1019",
		"hex": "#A48F7A",
		"name": "Szarobeżowy",
		"nameEn": "Grey beige",
		"group": "1"
	},
	{
		"code": "1020",
		"hex": "#A08F65",
		"name": "Żółtooliwkowy",
		"nameEn": "Olive yellow",
		"group": "1"
	},
	{
		"code": "1021",
		"hex": "#F6B600",
		"name": "Żółty rzepakowy",
		"nameEn": "Colza yellow",
		"group": "1"
	},
	{
		"code": "1023",
		"hex": "#F7B500",
		"name": "Żółty drogowy",
		"nameEn": "Traffic yellow",
		"group": "1"
	},
	{
		"code": "1024",
		"hex": "#BA8F4C",
		"name": "Żółty ochrowy",
		"nameEn": "Ochre yellow",
		"group": "1"
	},
	{
		"code": "1026",
		"hex": "#FFFF00",
		"name": "Żółty świecący",
		"nameEn": "Luminous yellow",
		"group": "1"
	},
	{
		"code": "1027",
		"hex": "#A77F0F",
		"name": "Żółty curry",
		"nameEn": "Curry",
		"group": "1"
	},
	{
		"code": "1028",
		"hex": "#FF9C00",
		"name": "Żółty melonowy",
		"nameEn": "Melon yellow",
		"group": "1"
	},
	{
		"code": "1032",
		"hex": "#E2A300",
		"name": "Żółty miotłowy",
		"nameEn": "Broom yellow",
		"group": "1"
	},
	{
		"code": "1033",
		"hex": "#F99A1D",
		"name": "Żółty dalii",
		"nameEn": "Dahlia yellow",
		"group": "1"
	},
	{
		"code": "1034",
		"hex": "#EB9C52",
		"name": "Żółty pastelowy",
		"nameEn": "Pastel yellow",
		"group": "1"
	},
	{
		"code": "1035",
		"hex": "#8F8370",
		"name": "Beżowy perłowy",
		"nameEn": "Pearl beige",
		"group": "1"
	},
	{
		"code": "1036",
		"hex": "#806440",
		"name": "Złoty perłowy",
		"nameEn": "Pearl gold",
		"group": "1"
	},
	{
		"code": "1037",
		"hex": "#F09200",
		"name": "Żółty słoneczny",
		"nameEn": "Sun yellow",
		"group": "1"
	},
	{
		"code": "2000",
		"hex": "#DA6E00",
		"name": "Pomarańczowożółty",
		"nameEn": "Yellow orange",
		"group": "2"
	},
	{
		"code": "2001",
		"hex": "#BA481C",
		"name": "Czerwono-pomarańczowy",
		"nameEn": "Red orange",
		"group": "2"
	},
	{
		"code": "2002",
		"hex": "#BF3922",
		"name": "Cynober",
		"nameEn": "Vermilion",
		"group": "2"
	},
	{
		"code": "2003",
		"hex": "#F67829",
		"name": "Pomarańczowy pastelowy",
		"nameEn": "Pastel orange",
		"group": "2"
	},
	{
		"code": "2004",
		"hex": "#E25304",
		"name": "Pomarańczowy czysty",
		"nameEn": "Pure orange",
		"group": "2"
	},
	{
		"code": "2005",
		"hex": "#FF4D08",
		"name": "Pomarańczowy świecący",
		"nameEn": "Luminous orange",
		"group": "2"
	},
	{
		"code": "2007",
		"hex": "#FFB200",
		"name": "Jasny pomarańczowy świecący",
		"nameEn": "Luminous bright orange",
		"group": "2"
	},
	{
		"code": "2008",
		"hex": "#EC6B22",
		"name": "Jasny czerwono-pomarańczowy",
		"nameEn": "Bright red orange",
		"group": "2"
	},
	{
		"code": "2009",
		"hex": "#DE5308",
		"name": "Pomarańczowy drogowy",
		"nameEn": "Traffic orange",
		"group": "2"
	},
	{
		"code": "2010",
		"hex": "#D05D29",
		"name": "Pomarańczowy sygnałowy",
		"nameEn": "Signal orange",
		"group": "2"
	},
	{
		"code": "2011",
		"hex": "#E26E0F",
		"name": "Pomarańczowy głęboki",
		"nameEn": "Deep orange",
		"group": "2"
	},
	{
		"code": "2012",
		"hex": "#D5654E",
		"name": "Łososiowy pomarańczowy",
		"nameEn": "Salmon orange",
		"group": "2"
	},
	{
		"code": "2013",
		"hex": "#923E25",
		"name": "Pomarańczowy perłowy",
		"nameEn": "Pearl orange",
		"group": "2"
	},
	{
		"code": "2017",
		"hex": "#FC5500",
		"name": "Pomarańczowy RAL",
		"nameEn": "RAL orange",
		"group": "2"
	},
	{
		"code": "3000",
		"hex": "#A72920",
		"name": "Czerwień ognista",
		"nameEn": "Flame red",
		"group": "3"
	},
	{
		"code": "3001",
		"hex": "#9B2423",
		"name": "Czerwień sygnałowa",
		"nameEn": "Signal red",
		"group": "3"
	},
	{
		"code": "3002",
		"hex": "#9B2321",
		"name": "Czerwień karminowa",
		"nameEn": "Carmine red",
		"group": "3"
	},
	{
		"code": "3003",
		"hex": "#861A22",
		"name": "Czerwień rubinowa",
		"nameEn": "Ruby red",
		"group": "3"
	},
	{
		"code": "3004",
		"hex": "#6B1C23",
		"name": "Czerwień purpurowa",
		"nameEn": "Purple red",
		"group": "3"
	},
	{
		"code": "3005",
		"hex": "#59191F",
		"name": "Czerwień winna",
		"nameEn": "Wine red",
		"group": "3"
	},
	{
		"code": "3007",
		"hex": "#3E2022",
		"name": "Czerwień czarna",
		"nameEn": "Black red",
		"group": "3"
	},
	{
		"code": "3009",
		"hex": "#6D342D",
		"name": "Czerwień tlenkowa",
		"nameEn": "Oxide red",
		"group": "3"
	},
	{
		"code": "3011",
		"hex": "#782423",
		"name": "Czerwień brązowa",
		"nameEn": "Brown red",
		"group": "3"
	},
	{
		"code": "3012",
		"hex": "#C5856D",
		"name": "Czerwień beżowa",
		"nameEn": "Beige red",
		"group": "3"
	},
	{
		"code": "3013",
		"hex": "#972E25",
		"name": "Czerwień pomidorowa",
		"nameEn": "Tomato red",
		"group": "3"
	},
	{
		"code": "3014",
		"hex": "#CB7375",
		"name": "Róż antyczny",
		"nameEn": "Antique pink",
		"group": "3"
	},
	{
		"code": "3015",
		"hex": "#D8A0A6",
		"name": "Róż jasny",
		"nameEn": "Light pink",
		"group": "3"
	},
	{
		"code": "3016",
		"hex": "#A63D30",
		"name": "Czerwień koralowa",
		"nameEn": "Coral red",
		"group": "3"
	},
	{
		"code": "3017",
		"hex": "#CA555D",
		"name": "Różowy",
		"nameEn": "Rose",
		"group": "3"
	},
	{
		"code": "3018",
		"hex": "#C63F4A",
		"name": "Czerwień truskawkowa",
		"nameEn": "Strawberry red",
		"group": "3"
	},
	{
		"code": "3020",
		"hex": "#BB1F11",
		"name": "Czerwień drogowa",
		"nameEn": "Traffic red",
		"group": "3"
	},
	{
		"code": "3022",
		"hex": "#CF6955",
		"name": "Łososiowy róż",
		"nameEn": "Salmon pink",
		"group": "3"
	},
	{
		"code": "3024",
		"hex": "#FF2D21",
		"name": "Czerwień świecąca",
		"nameEn": "Luminous red",
		"group": "3"
	},
	{
		"code": "3026",
		"hex": "#FF2A1C",
		"name": "Jasna czerwień świecąca",
		"nameEn": "Luminous bright red",
		"group": "3"
	},
	{
		"code": "3027",
		"hex": "#AB273C",
		"name": "Czerwień malinowa",
		"nameEn": "Raspberry red",
		"group": "3"
	},
	{
		"code": "3028",
		"hex": "#CC2C24",
		"name": "Czerwień czysta",
		"nameEn": "Pure red",
		"group": "3"
	},
	{
		"code": "3031",
		"hex": "#A63437",
		"name": "Czerwień orientalna",
		"nameEn": "Orient red",
		"group": "3"
	},
	{
		"code": "3032",
		"hex": "#701D24",
		"name": "Rubinowy czerwony perłowy",
		"nameEn": "Pearl ruby red",
		"group": "3"
	},
	{
		"code": "3033",
		"hex": "#A53A2E",
		"name": "Różowy perłowy",
		"nameEn": "Pearl pink",
		"group": "3"
	},
	{
		"code": "4001",
		"hex": "#816183",
		"name": "Liliowy czerwony",
		"nameEn": "Red lilac",
		"group": "4"
	},
	{
		"code": "4002",
		"hex": "#8D3C4B",
		"name": "Fioletowo-czerwony",
		"nameEn": "Red violet",
		"group": "4"
	},
	{
		"code": "4003",
		"hex": "#C4618C",
		"name": "Fiolet wrzosowy",
		"nameEn": "Heather violet",
		"group": "4"
	},
	{
		"code": "4004",
		"hex": "#651E38",
		"name": "Fiolet bordowy",
		"nameEn": "Claret violet",
		"group": "4"
	},
	{
		"code": "4005",
		"hex": "#76689A",
		"name": "Liliowy niebieski",
		"nameEn": "Blue lilac",
		"group": "4"
	},
	{
		"code": "4006",
		"hex": "#903373",
		"name": "Purpurowy drogowy",
		"nameEn": "Traffic purple",
		"group": "4"
	},
	{
		"code": "4007",
		"hex": "#47243C",
		"name": "Fiolet purpurowy",
		"nameEn": "Purple violet",
		"group": "4"
	},
	{
		"code": "4008",
		"hex": "#844C82",
		"name": "Fiolet sygnałowy",
		"nameEn": "Signal violet",
		"group": "4"
	},
	{
		"code": "4009",
		"hex": "#9D8692",
		"name": "Fiolet pastelowy",
		"nameEn": "Pastel violet",
		"group": "4"
	},
	{
		"code": "4010",
		"hex": "#BB4077",
		"name": "Telemagenta",
		"nameEn": "Telemagenta",
		"group": "4"
	},
	{
		"code": "4011",
		"hex": "#6E6387",
		"name": "Fioletowy perłowy",
		"nameEn": "Pearl violet",
		"group": "4"
	},
	{
		"code": "4012",
		"hex": "#6A6B7F",
		"name": "Jeżyna perłowa",
		"nameEn": "Pearl blackberry",
		"group": "4"
	},
	{
		"code": "5000",
		"hex": "#304F6E",
		"name": "Niebieski fioletowy",
		"nameEn": "Violet blue",
		"group": "5"
	},
	{
		"code": "5001",
		"hex": "#0E4C64",
		"name": "Niebieski zielony",
		"nameEn": "Green blue",
		"group": "5"
	},
	{
		"code": "5002",
		"hex": "#00387A",
		"name": "Niebieski ultramarynowy",
		"nameEn": "Ultramarine blue",
		"group": "5"
	},
	{
		"code": "5003",
		"hex": "#1F3855",
		"name": "Niebieski szafirowy",
		"nameEn": "Sapphire blue",
		"group": "5"
	},
	{
		"code": "5004",
		"hex": "#191E28",
		"name": "Niebieski czarny",
		"nameEn": "Black blue",
		"group": "5"
	},
	{
		"code": "5005",
		"hex": "#005387",
		"name": "Niebieski sygnałowy",
		"nameEn": "Signal blue",
		"group": "5"
	},
	{
		"code": "5007",
		"hex": "#376B8C",
		"name": "Niebieski błyszczący",
		"nameEn": "Brillant blue",
		"group": "5"
	},
	{
		"code": "5008",
		"hex": "#2B3A44",
		"name": "Niebieski szary",
		"nameEn": "Grey blue",
		"group": "5"
	},
	{
		"code": "5009",
		"hex": "#215F78",
		"name": "Niebieski lazurowy",
		"nameEn": "Azure blue",
		"group": "5"
	},
	{
		"code": "5010",
		"hex": "#004F7C",
		"name": "Niebieski gencjanowy",
		"nameEn": "Gentian blue",
		"group": "5"
	},
	{
		"code": "5011",
		"hex": "#1A2B3C",
		"name": "Niebieski stalowy",
		"nameEn": "Steel blue",
		"group": "5"
	},
	{
		"code": "5012",
		"hex": "#0089B6",
		"name": "Niebieski jasny",
		"nameEn": "Light blue",
		"group": "5"
	},
	{
		"code": "5013",
		"hex": "#193153",
		"name": "Niebieski kobaltowy",
		"nameEn": "Cobalt blue",
		"group": "5"
	},
	{
		"code": "5014",
		"hex": "#637D96",
		"name": "Niebieski gołębi",
		"nameEn": "Pigeon blue",
		"group": "5"
	},
	{
		"code": "5015",
		"hex": "#007CAF",
		"name": "Niebieski nieba",
		"nameEn": "Sky blue",
		"group": "5"
	},
	{
		"code": "5017",
		"hex": "#005B8C",
		"name": "Niebieski drogowy",
		"nameEn": "Traffic blue",
		"group": "5"
	},
	{
		"code": "5018",
		"hex": "#048B8C",
		"name": "Niebieski turkusowy",
		"nameEn": "Turquoise blue",
		"group": "5"
	},
	{
		"code": "5019",
		"hex": "#005E83",
		"name": "Niebieski capri",
		"nameEn": "Capri blue",
		"group": "5"
	},
	{
		"code": "5020",
		"hex": "#00414B",
		"name": "Niebieski oceaniczny",
		"nameEn": "Ocean blue",
		"group": "5"
	},
	{
		"code": "5021",
		"hex": "#007577",
		"name": "Niebieski wodny",
		"nameEn": "Water blue",
		"group": "5"
	},
	{
		"code": "5022",
		"hex": "#222D5A",
		"name": "Niebieski nocny",
		"nameEn": "Night blue",
		"group": "5"
	},
	{
		"code": "5023",
		"hex": "#41698C",
		"name": "Niebieski odległy",
		"nameEn": "Distant blue",
		"group": "5"
	},
	{
		"code": "5024",
		"hex": "#6093AC",
		"name": "Niebieski pastelowy",
		"nameEn": "Pastel blue",
		"group": "5"
	},
	{
		"code": "5025",
		"hex": "#20697C",
		"name": "Gencjanowy niebieski perłowy",
		"nameEn": "Pearl gentian blue",
		"group": "5"
	},
	{
		"code": "5026",
		"hex": "#0F3052",
		"name": "Nocny niebieski perłowy",
		"nameEn": "Pearl night blue",
		"group": "5"
	},
	{
		"code": "6000",
		"hex": "#3C7460",
		"name": "Zielony patynowy",
		"nameEn": "Patina green",
		"group": "6"
	},
	{
		"code": "6001",
		"hex": "#366735",
		"name": "Zielony szmaragdowy",
		"nameEn": "Emerald green",
		"group": "6"
	},
	{
		"code": "6002",
		"hex": "#325928",
		"name": "Zielony liściasty",
		"nameEn": "Leaf green",
		"group": "6"
	},
	{
		"code": "6003",
		"hex": "#50533C",
		"name": "Zielony oliwkowy",
		"nameEn": "Olive green",
		"group": "6"
	},
	{
		"code": "6004",
		"hex": "#024442",
		"name": "Zielony niebieski",
		"nameEn": "Blue green",
		"group": "6"
	},
	{
		"code": "6005",
		"hex": "#114232",
		"name": "Zielony mchu",
		"nameEn": "Moss green",
		"group": "6"
	},
	{
		"code": "6006",
		"hex": "#3C392E",
		"name": "Oliwka szara",
		"nameEn": "Grey olive",
		"group": "6"
	},
	{
		"code": "6007",
		"hex": "#2C3222",
		"name": "Zielony butelkowy",
		"nameEn": "Bottle green",
		"group": "6"
	},
	{
		"code": "6008",
		"hex": "#36342A",
		"name": "Zielony brązowy",
		"nameEn": "Brown green",
		"group": "6"
	},
	{
		"code": "6009",
		"hex": "#27352A",
		"name": "Zielony jodłowy",
		"nameEn": "Fir green",
		"group": "6"
	},
	{
		"code": "6010",
		"hex": "#4D6F39",
		"name": "Zielony trawiasty",
		"nameEn": "Grass green",
		"group": "6"
	},
	{
		"code": "6011",
		"hex": "#6B7C59",
		"name": "Zielony reseda",
		"nameEn": "Reseda green",
		"group": "6"
	},
	{
		"code": "6012",
		"hex": "#2F3D3A",
		"name": "Zielony czarny",
		"nameEn": "Black green",
		"group": "6"
	},
	{
		"code": "6013",
		"hex": "#7C765A",
		"name": "Zielony trzcinowy",
		"nameEn": "Reed green",
		"group": "6"
	},
	{
		"code": "6014",
		"hex": "#474135",
		"name": "Oliwka żółta",
		"nameEn": "Yellow olive",
		"group": "6"
	},
	{
		"code": "6015",
		"hex": "#3D3D36",
		"name": "Oliwka czarna",
		"nameEn": "Black olive",
		"group": "6"
	},
	{
		"code": "6016",
		"hex": "#00694C",
		"name": "Zielony turkusowy",
		"nameEn": "Turquoise green",
		"group": "6"
	},
	{
		"code": "6017",
		"hex": "#587F40",
		"name": "Zielony majowy",
		"nameEn": "May green",
		"group": "6"
	},
	{
		"code": "6018",
		"hex": "#60993B",
		"name": "Zielony żółty",
		"nameEn": "Yellow green",
		"group": "6"
	},
	{
		"code": "6019",
		"hex": "#B9CEAC",
		"name": "Zielony pastelowy",
		"nameEn": "Pastel green",
		"group": "6"
	},
	{
		"code": "6020",
		"hex": "#37422F",
		"name": "Zielony chromowy",
		"nameEn": "Chrome green",
		"group": "6"
	},
	{
		"code": "6021",
		"hex": "#8A9977",
		"name": "Zielony blady",
		"nameEn": "Pale green",
		"group": "6"
	},
	{
		"code": "6022",
		"hex": "#3A3327",
		"name": "Oliwka matowa",
		"nameEn": "Olive drab",
		"group": "6"
	},
	{
		"code": "6024",
		"hex": "#008351",
		"name": "Zielony drogowy",
		"nameEn": "Traffic green",
		"group": "6"
	},
	{
		"code": "6025",
		"hex": "#5E6E3B",
		"name": "Zielony paprociowy",
		"nameEn": "Fern green",
		"group": "6"
	},
	{
		"code": "6026",
		"hex": "#005F4E",
		"name": "Zielony opalowy",
		"nameEn": "Opal green",
		"group": "6"
	},
	{
		"code": "6027",
		"hex": "#7EBAB5",
		"name": "Zielony jasny",
		"nameEn": "Light green",
		"group": "6"
	},
	{
		"code": "6028",
		"hex": "#315442",
		"name": "Zielony sosnowy",
		"nameEn": "Pine green",
		"group": "6"
	},
	{
		"code": "6029",
		"hex": "#006F3D",
		"name": "Zielony miętowy",
		"nameEn": "Mint green",
		"group": "6"
	},
	{
		"code": "6032",
		"hex": "#237F52",
		"name": "Zielony sygnałowy",
		"nameEn": "Signal green",
		"group": "6"
	},
	{
		"code": "6033",
		"hex": "#45877F",
		"name": "Turkus miętowy",
		"nameEn": "Mint turquoise",
		"group": "6"
	},
	{
		"code": "6034",
		"hex": "#7AADAC",
		"name": "Turkus pastelowy",
		"nameEn": "Pastel turquoise",
		"group": "6"
	},
	{
		"code": "6035",
		"hex": "#194D25",
		"name": "Zielony perłowy",
		"nameEn": "Pearl green",
		"group": "6"
	},
	{
		"code": "6036",
		"hex": "#04574B",
		"name": "Opalowy zielony perłowy",
		"nameEn": "Pearl opal green",
		"group": "6"
	},
	{
		"code": "6037",
		"hex": "#008B29",
		"name": "Zielony czysty",
		"nameEn": "Pure green",
		"group": "6"
	},
	{
		"code": "6038",
		"hex": "#00B51B",
		"name": "Zielony świecący",
		"nameEn": "Luminous green",
		"group": "6"
	},
	{
		"code": "6039",
		"hex": "#B3C43E",
		"name": "Zielony włóknisty",
		"nameEn": "Fibrous green",
		"group": "6"
	},
	{
		"code": "7000",
		"hex": "#7A888E",
		"name": "Szary wiewiórczy",
		"nameEn": "Squirrel grey",
		"group": "7"
	},
	{
		"code": "7001",
		"hex": "#8C979C",
		"name": "Szary srebrny",
		"nameEn": "Silver grey",
		"group": "7"
	},
	{
		"code": "7002",
		"hex": "#817863",
		"name": "Szary oliwkowy",
		"nameEn": "Olive grey",
		"group": "7"
	},
	{
		"code": "7003",
		"hex": "#797669",
		"name": "Szary mchowy",
		"nameEn": "Moss grey",
		"group": "7"
	},
	{
		"code": "7004",
		"hex": "#9A9B9B",
		"name": "Szary sygnałowy",
		"nameEn": "Signal grey",
		"group": "7"
	},
	{
		"code": "7005",
		"hex": "#6B6E6B",
		"name": "Szary myszy",
		"nameEn": "Mouse grey",
		"group": "7"
	},
	{
		"code": "7006",
		"hex": "#766A5E",
		"name": "Szary beżowy",
		"nameEn": "Beige grey",
		"group": "7"
	},
	{
		"code": "7008",
		"hex": "#745F3D",
		"name": "Szary khaki",
		"nameEn": "Khaki grey",
		"group": "7"
	},
	{
		"code": "7009",
		"hex": "#5D6058",
		"name": "Szary zielony",
		"nameEn": "Green grey",
		"group": "7"
	},
	{
		"code": "7010",
		"hex": "#585C56",
		"name": "Szary plandekowy",
		"nameEn": "Tarpaulin grey",
		"group": "7"
	},
	{
		"code": "7011",
		"hex": "#52595D",
		"name": "Szary żelazny",
		"nameEn": "Iron grey",
		"group": "7"
	},
	{
		"code": "7012",
		"hex": "#575D5E",
		"name": "Szary bazaltowy",
		"nameEn": "Basalt grey",
		"group": "7"
	},
	{
		"code": "7013",
		"hex": "#575044",
		"name": "Szary brązowy",
		"nameEn": "Brown grey",
		"group": "7"
	},
	{
		"code": "7015",
		"hex": "#4F5358",
		"name": "Szary łupkowy",
		"nameEn": "Slate grey",
		"group": "7"
	},
	{
		"code": "7016",
		"hex": "#383E42",
		"name": "Szary antracytowy",
		"nameEn": "Anthracite grey",
		"group": "7"
	},
	{
		"code": "7021",
		"hex": "#2F3234",
		"name": "Szary czarny",
		"nameEn": "Black grey",
		"group": "7"
	},
	{
		"code": "7022",
		"hex": "#4C4A44",
		"name": "Szary umbra",
		"nameEn": "Umbra grey",
		"group": "7"
	},
	{
		"code": "7023",
		"hex": "#808076",
		"name": "Szary betonowy",
		"nameEn": "Concrete grey",
		"group": "7"
	},
	{
		"code": "7024",
		"hex": "#45494E",
		"name": "Szary grafitowy",
		"nameEn": "Graphite grey",
		"group": "7"
	},
	{
		"code": "7026",
		"hex": "#374345",
		"name": "Szary granitowy",
		"nameEn": "Granite grey",
		"group": "7"
	},
	{
		"code": "7030",
		"hex": "#928E85",
		"name": "Szary kamienny",
		"nameEn": "Stone grey",
		"group": "7"
	},
	{
		"code": "7031",
		"hex": "#5B686D",
		"name": "Szary niebieski",
		"nameEn": "Blue grey",
		"group": "7"
	},
	{
		"code": "7032",
		"hex": "#B5B0A1",
		"name": "Szary żwirowy",
		"nameEn": "Pebble grey",
		"group": "7"
	},
	{
		"code": "7033",
		"hex": "#7F8274",
		"name": "Szary cementowy",
		"nameEn": "Cement grey",
		"group": "7"
	},
	{
		"code": "7034",
		"hex": "#92886F",
		"name": "Szary żółty",
		"nameEn": "Yellow grey",
		"group": "7"
	},
	{
		"code": "7035",
		"hex": "#C5C7C4",
		"name": "Szary jasny",
		"nameEn": "Light grey",
		"group": "7"
	},
	{
		"code": "7036",
		"hex": "#979392",
		"name": "Szary platynowy",
		"nameEn": "Platinum grey",
		"group": "7"
	},
	{
		"code": "7037",
		"hex": "#7A7B7A",
		"name": "Szary pyłowy",
		"nameEn": "Dusty grey",
		"group": "7"
	},
	{
		"code": "7038",
		"hex": "#B0B0A9",
		"name": "Szary agatowy",
		"nameEn": "Agate grey",
		"group": "7"
	},
	{
		"code": "7039",
		"hex": "#6B665E",
		"name": "Szary kwarcowy",
		"nameEn": "Quartz grey",
		"group": "7"
	},
	{
		"code": "7040",
		"hex": "#989EA1",
		"name": "Szary okienny",
		"nameEn": "Window grey",
		"group": "7"
	},
	{
		"code": "7042",
		"hex": "#8E9291",
		"name": "Szary drogowy A",
		"nameEn": "Traffic grey A",
		"group": "7"
	},
	{
		"code": "7043",
		"hex": "#4F5250",
		"name": "Szary drogowy B",
		"nameEn": "Traffic grey B",
		"group": "7"
	},
	{
		"code": "7044",
		"hex": "#B7B3A8",
		"name": "Szary jedwabny",
		"nameEn": "Silk grey",
		"group": "7"
	},
	{
		"code": "7045",
		"hex": "#8D9295",
		"name": "Tele szary 1",
		"nameEn": "Telegrey 1",
		"group": "7"
	},
	{
		"code": "7046",
		"hex": "#7E868A",
		"name": "Tele szary 2",
		"nameEn": "Telegrey 2",
		"group": "7"
	},
	{
		"code": "7047",
		"hex": "#C8C8C7",
		"name": "Tele szary 4",
		"nameEn": "Telegrey 4",
		"group": "7"
	},
	{
		"code": "7048",
		"hex": "#817B73",
		"name": "Myszy szary perłowy",
		"nameEn": "Pearl mouse grey",
		"group": "7"
	},
	{
		"code": "8000",
		"hex": "#89693F",
		"name": "Brąz zielony",
		"nameEn": "Green brown",
		"group": "8"
	},
	{
		"code": "8001",
		"hex": "#9D622B",
		"name": "Brąz ochrowy",
		"nameEn": "Ochre brown",
		"group": "8"
	},
	{
		"code": "8002",
		"hex": "#794D3E",
		"name": "Brąz sygnałowy",
		"nameEn": "Signal brown",
		"group": "8"
	},
	{
		"code": "8003",
		"hex": "#7E4B27",
		"name": "Brąz gliniany",
		"nameEn": "Clay brown",
		"group": "8"
	},
	{
		"code": "8004",
		"hex": "#8D4931",
		"name": "Brąz miedziany",
		"nameEn": "Copper brown",
		"group": "8"
	},
	{
		"code": "8007",
		"hex": "#70462B",
		"name": "Brąz jeleni",
		"nameEn": "Fawn brown",
		"group": "8"
	},
	{
		"code": "8008",
		"hex": "#724A25",
		"name": "Brąz oliwkowy",
		"nameEn": "Olive brown",
		"group": "8"
	},
	{
		"code": "8011",
		"hex": "#5A3827",
		"name": "Brąz orzechowy",
		"nameEn": "Nut brown",
		"group": "8"
	},
	{
		"code": "8012",
		"hex": "#66332B",
		"name": "Brąz czerwony",
		"nameEn": "Red brown",
		"group": "8"
	},
	{
		"code": "8014",
		"hex": "#4A3526",
		"name": "Brąz sepia",
		"nameEn": "Sepia brown",
		"group": "8"
	},
	{
		"code": "8015",
		"hex": "#5E2F26",
		"name": "Brąz kasztanowy",
		"nameEn": "Chestnut brown",
		"group": "8"
	},
	{
		"code": "8016",
		"hex": "#4C2B20",
		"name": "Brąz mahoniowy",
		"nameEn": "Mahogany brown",
		"group": "8"
	},
	{
		"code": "8017",
		"hex": "#442F29",
		"name": "Brąz czekoladowy",
		"nameEn": "Chocolate brown",
		"group": "8"
	},
	{
		"code": "8019",
		"hex": "#3D3635",
		"name": "Brąz szary",
		"nameEn": "Grey brown",
		"group": "8"
	},
	{
		"code": "8022",
		"hex": "#1A1719",
		"name": "Brąz czarny",
		"nameEn": "Black brown",
		"group": "8"
	},
	{
		"code": "8023",
		"hex": "#A45729",
		"name": "Brąz pomarańczowy",
		"nameEn": "Orange brown",
		"group": "8"
	},
	{
		"code": "8024",
		"hex": "#795038",
		"name": "Brąz beżowy",
		"nameEn": "Beige brown",
		"group": "8"
	},
	{
		"code": "8025",
		"hex": "#755847",
		"name": "Brąz blady",
		"nameEn": "Pale brown",
		"group": "8"
	},
	{
		"code": "8028",
		"hex": "#513A2A",
		"name": "Brąz ziemisty",
		"nameEn": "Terra brown",
		"group": "8"
	},
	{
		"code": "8029",
		"hex": "#7F4031",
		"name": "Miedź perłowa",
		"nameEn": "Pearl copper",
		"group": "8"
	},
	{
		"code": "9001",
		"hex": "#E9E0D2",
		"name": "Kremowy",
		"nameEn": "Cream",
		"group": "9"
	},
	{
		"code": "9002",
		"hex": "#D6D5CB",
		"name": "Biały szary",
		"nameEn": "Grey white",
		"group": "9"
	},
	{
		"code": "9003",
		"hex": "#ECECE7",
		"name": "Biały sygnałowy",
		"nameEn": "Signal white",
		"group": "9"
	},
	{
		"code": "9004",
		"hex": "#2B2B2C",
		"name": "Czarny sygnałowy",
		"nameEn": "Signal black",
		"group": "9"
	},
	{
		"code": "9005",
		"hex": "#0E0E10",
		"name": "Czarny głęboki",
		"nameEn": "Jet black",
		"group": "9"
	},
	{
		"code": "9006",
		"hex": "#A1A1A0",
		"name": "Srebrny aluminiowy",
		"nameEn": "White aluminium",
		"group": "9"
	},
	{
		"code": "9007",
		"hex": "#868581",
		"name": "Szary aluminiowy",
		"nameEn": "Grey aluminium",
		"group": "9"
	},
	{
		"code": "9010",
		"hex": "#F1EDE1",
		"name": "Biel czysta",
		"nameEn": "Pure white",
		"group": "9"
	},
	{
		"code": "9011",
		"hex": "#27292B",
		"name": "Czarny grafitowy",
		"nameEn": "Graphite black",
		"group": "9"
	},
	{
		"code": "9012",
		"hex": "#F8F2E1",
		"name": "Biały cleanroom",
		"nameEn": "Cleanroom white",
		"group": "9"
	},
	{
		"code": "9016",
		"hex": "#F1F1EA",
		"name": "Biały drogowy",
		"nameEn": "Traffic white",
		"group": "9"
	},
	{
		"code": "9017",
		"hex": "#29292A",
		"name": "Czarny drogowy",
		"nameEn": "Traffic black",
		"group": "9"
	},
	{
		"code": "9018",
		"hex": "#C8CBC4",
		"name": "Biały papirusowy",
		"nameEn": "Papyrus white",
		"group": "9"
	},
	{
		"code": "9022",
		"hex": "#858583",
		"name": "Jasny szary perłowy",
		"nameEn": "Pearl light grey",
		"group": "9"
	},
	{
		"code": "9023",
		"hex": "#787B7A",
		"name": "Ciemny szary perłowy",
		"nameEn": "Pearl dark grey",
		"group": "9"
	}
];
//#endregion
//#region src/data/ralShop.ts
var productByRal = new Map(products.map((product) => [product.ral.replace("RAL ", ""), product.slug]));
/** Landing pages dla popularnych kolorów bez osobnego produktu w katalogu. */
var categoryHrefByCode = {
	"7016": routes.farby.antracytRal7016,
	"9005": routes.farby.czernRal9005,
	"9016": routes.farby.bialyBeskidzkiRal9016,
	"7035": routes.farby.szaryJasnyRal7035,
	"9006": routes.farby.srebrnyAluminiowyRal9006,
	"9010": routes.farby.bielRal9010
};
/**
* Tymczasowe nadpisania statusu – symulacja danych z bazy.
* Po podłączeniu DB zastąpić wywołaniem API / zapytania SQL.
*/
var shopOverridesByCode = {
	"1003": "in_shop",
	"3020": "in_shop",
	"5015": "in_shop",
	"8004": "in_shop"
};
function buildOrderHref(code) {
	const params = new URLSearchParams({
		temat: "zamowienie-koloru",
		ral: code
	});
	return `${routes.kontakt}?${params.toString()}`;
}
function resolveStatus(code) {
	if (shopOverridesByCode[code]) return shopOverridesByCode[code];
	if (productByRal.has(code)) return "in_shop";
	if (categoryHrefByCode[code]) return "in_shop";
	return "on_request";
}
/**
* Zwraca informacje sklepowe dla kodu RAL.
* W przyszłości: async fetch z bazy zamiast lokalnej mapy.
*/
function getRalShopRecord(code) {
	return {
		code,
		status: resolveStatus(code),
		productSlug: productByRal.get(code) ?? null,
		categoryHref: categoryHrefByCode[code] ?? null
	};
}
function getRalShopAction(code) {
	const record = getRalShopRecord(code);
	const shopHref = record.status === "in_shop" ? record.productSlug ? getProductHref(record.productSlug) : record.categoryHref : null;
	return {
		status: record.status,
		shopHref,
		orderHref: buildOrderHref(code)
	};
}
//#endregion
//#region src/data/ralColors.ts
var ralColors = ralClassicCatalog.map((color) => {
	const shop = getRalShopAction(color.code);
	return {
		...color,
		shopStatus: shop.status,
		shopHref: shop.shopHref,
		orderHref: shop.orderHref
	};
});
//#endregion
//#region src/pages/wzornik-ral.astro
var wzornik_ral_exports = /* @__PURE__ */ __exportAll({
	default: () => $$WzornikRal,
	file: () => $$file,
	url: () => $$url
});
var $$WzornikRal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Wzornik RAL – EKOLAK" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-8 lg:py-14"><div class="max-w-3xl"><h1 class="text-3xl font-black text-gray-900 sm:text-4xl"><span class="text-primary">Wzornik </span><span class="text-secondary">RAL</span></h1><p class="mt-4 text-base leading-relaxed text-gray-600 lg:text-lg">Oficjalny wzornik RAL Classic - ${ralColors.length} kolorów w 9 grupach. Wybierz grupę odcieni (np. żółte 1XXX), a następnie przeglądaj pełną paletę kolorów z danej rodziny.</p></div><div id="ral-toolbar" class="mt-8"><label class="relative block w-full max-w-xl"><span class="sr-only">Szukaj koloru RAL</span><input id="ral-search" type="search" placeholder="Szukaj po kodzie RAL lub nazwie koloru..." class="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none ring-primary/20 transition-shadow placeholder:text-gray-400 focus:ring-2"></label></div><div id="ral-groups" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">${ralColorGroups.map((group) => renderTemplate`<button type="button" data-ral-group${addAttribute(group.prefix, "data-group")}${addAttribute(group.label, "data-label")}${addAttribute(group.range, "data-range")} class="group overflow-hidden border border-gray-200 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"><div class="grid grid-cols-4 border-b border-gray-100">${group.previewHex.map((hex) => renderTemplate`<div class="aspect-square w-full"${addAttribute(`background-color: ${hex}`, "style")}></div>`)}</div><div class="p-4"><div class="flex items-start justify-between gap-3"><div><p class="text-lg font-bold text-gray-900 group-hover:text-primary">${group.label}</p><p class="mt-0.5 text-sm font-semibold text-secondary">${group.range}</p></div><span class="shrink-0 bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">${group.count}</span></div><p class="mt-2 text-xs text-gray-500">Kliknij, aby zobaczyć kolory z tej grupy</p></div></button>`)}</div><div id="ral-colors-panel" class="mt-8 hidden"><button id="ral-back" type="button" class="hidden inline-flex items-center gap-3 bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"><span class="inline-flex h-7 w-7 items-center justify-center bg-white/15 text-base leading-none text-white" aria-hidden="true">←</span>Wróć do grup kolorów</button><div class="mt-5 flex flex-wrap items-end justify-between gap-3"><div><h2 id="ral-group-title" class="text-2xl font-bold text-gray-900"></h2><p id="ral-group-subtitle" class="mt-1 text-sm text-gray-500"></p></div></div><div id="ral-grid" class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">${ralColors.map(({ code, name, nameEn, hex, shopStatus, shopHref, orderHref, group }) => renderTemplate`<article data-ral-card${addAttribute(code, "data-code")}${addAttribute(name.toLowerCase(), "data-name")}${addAttribute(nameEn.toLowerCase(), "data-name-en")}${addAttribute(group, "data-group")} class="group hidden overflow-hidden border border-gray-200 bg-white shadow-sm"><div class="aspect-[4/3] w-full border-b border-gray-100"${addAttribute(`background-color: ${hex}`, "style")}></div><div class="p-3"><p class="text-sm font-bold text-gray-900">RAL ${code}</p><p class="mt-1 text-xs leading-snug text-gray-500">${name}</p><div class="mt-3">${shopStatus === "in_shop" && shopHref ? renderTemplate`<a${addAttribute(shopHref, "href")} class="block w-full bg-secondary py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-secondary-hover">Zobacz dostępne farby</a>` : renderTemplate`<a${addAttribute(orderHref, "href")} class="block w-full bg-primary py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-primary-hover">Sprowadź na zamówienie</a>`}</div></div></article>`)}</div></div><p id="ral-empty" class="mt-8 hidden text-center text-sm text-gray-500">Brak wyników dla podanej frazy. Spróbuj wpisać np. „7016” lub „antracyt”.</p></main>` })}${renderScript($$result, "D:/ekolakpk/src/pages/wzornik-ral.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/ekolakpk/src/pages/wzornik-ral.astro", void 0);
var $$file = "D:/ekolakpk/src/pages/wzornik-ral.astro";
var $$url = "/wzornik-ral";
//#endregion
//#region \0virtual:astro:page:src/pages/wzornik-ral@_@astro
var page = () => wzornik_ral_exports;
//#endregion
export { page };
