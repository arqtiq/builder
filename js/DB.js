DB = {
	"viewer": {
		"fov": 45,
		"background": "",
		"grid": {
			"size": 20,
			"divs": 10,
			"color": "0x777777",
			"color_axis": "0x444444"
		}
	},
	"consts": {
		"currency": "$"
	},
	"filters": [
		{
			"name":"Deck",
			"icon":"assets/images/icons/board.svg",
		},
		{
			"name":"Trucks",
			"icon":"assets/images/icons/trucks.svg",
		},
		{
			"name":"Wheels",
			"icon":"assets/images/icons/wheels.svg",
		},
		{
			"name":"Grip",
			"icon":"assets/images/icons/grip.svg",
		},
	],
	"init": {
		"Deck": "Cruising no.2",
		"Trucks": {
			"Name": "Caliber",
			"Color": "0xFF0000"
		},
		"Wheels": {
			"Name": "Square 80mm",
			"Color": "0x00FF00"
		},
		"Grip": "Black",
		"Misc": ""
	},
	"items": [
		{
			"category": "Deck",
			"name" : "Cruising no.1",
			"brand": "Balecrew",
			"price": 69,
			"preview": "assets/images/preview/Crusing_1.png",
			"texture": "assets/images/textures/1.jpg",
			"model": "assets/models/decks/cruising01.gltf",
			"truckDrop": true
		},
		{
			"category": "Deck",
			"name" : "Cruising no.2",
			"brand": "Balecrew",
			"price": 69,
			"preview": "assets/images/preview/Crusing_2.png",
			"texture": "assets/images/textures/2.jpg",
			"model": "assets/models/decks/cruising02.gltf",
			"truckDrop": true
		},
		{
			"category": "Deck",
			"name" : "Downhill no.1",
			"brand": "Balecrew",
			"price": 69,
			"preview": "assets/images/preview/Downhill_1.png",
			"texture": "assets/images/textures/3.png",
			"model": "assets/models/decks/downhill01.gltf",
			"truckDrop": false
		},
		{
			"category": "Deck",
			"name" : "Dancing no.1",
			"brand": "Balecrew",
			"price": 69,
			"preview": "assets/images/preview/Dancing_1.png",
			"texture": "assets/images/textures/4.jpeg",
			"model": "assets/models/decks/dancing01.gltf",
			"truckDrop": false
		},
		{
			"category": "Trucks",
			"name" : "Generic",
			"brand": "Balecrew",
			"price": 19,
			"preview": "assets/images/preview/truck-1.png",
			"texture": "",
			"model": "assets/models/trucks/generic.gltf",
			"colors": [
				"#D2EA41",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#131719",
			]
		},
		{
			"category": "Trucks",
			"name" : "Caliber",
			"brand": "Balecrew",
			"price": 19,
			"preview": "assets/images/preview/truck-2.png",
			"texture": "",
			"model": "assets/models/trucks/caliber.gltf",
			"colors": [
				"#D2EA41",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#E5E5E5"
			]
		},
		{
			"category": "Wheels",
			"name" : "Square 80mm",
			"brand": "Balecrew",
			"price": 39,
			"preview": "assets/images/preview/wheel-1.png",
			"texture": "",
			"model": "assets/models/wheels/square_80.gltf",
			"colors": [
				"#D2EA41",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#131719",
			]
		},
		{
			"category": "Wheels",
			"name" : "Square 65mm",
			"brand": "Balecrew",
			"price": 39,
			"preview": "assets/images/preview/wheel-2.png",
			"texture": "",
			"model": "assets/models/wheels/square_65.gltf",
			"colors": [
				"#D2EA41",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#131719",
			]
		},
		{
			"category": "Wheels",
			"name" : "Round 80mm",
			"brand": "Balecrew",
			"price": 39,
			"preview": "assets/images/preview/wheel-3.png",
			"texture": "",
			"model": "assets/models/wheels/round_80.gltf",
			"colors": [
				"#D2EA41",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#131719",
			]
		},
		{
			"category": "Wheels",
			"name" : "Round 65mm",
			"brand": "Balecrew",
			"price": 39,
			"preview": "assets/images/preview/wheel-4.png",
			"texture": "",
			"model": "assets/models/wheels/round_65.gltf",
			"colors": [
				"#F18624",
				"#D55151",
				"#7FAADB",
				"#2A905F",
				"#E377EC",
				"#131719",
			]
		},
		{
			"category": "Grip",
			"name" : "Black",
			"brand": "Balecrew",
			"price": 19,
			"preview": "",
			"path": "assets/textures/grips/black/"
		},
		{
			"category": "Grip",
			"name" : "Transparent",
			"brand": "Balecrew",
			"price": 19,
			"preview": "",
		},
		{
			"category": "Misc",
			"name" : "FootStop",
			"brand": "Balecrew",
			"price": 25,
			"preview": "",
		}
	]
}
