import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { TextureLoader } from 'three/src/loaders/TextureLoader.js';

// parts enum
const Parts = {
	Deck : "Deck",
	Trucks : "Trucks",
	Wheels : "Wheels",
	Grip : "Grip",
	Misc : "Misc"
}

// scene ref
var Scene = null;

// state
var State = {
	[Parts.Deck]: {
		["Name"]: "",
		["Main"]: {
			["Mesh"]: null,
			["Texture"]: null
		},
		["Top"]: {
			["Mesh"]: null
		},
		["Bottom"]: {
			["Mesh"]: null,
			["Texture"]: null
		},
		["Slots"]: [],
		["Drop"]: false
	},
	[Parts.Trucks]: {
		["Name"]: "",
		["Meshes"]: [],
		["Texture"]: null,
		["Slots"]: [],
		["Material"]: null
	},
	[Parts.Wheels]: {
		["Name"]: "",
		["Meshes"]: [],
		["Texture"]: null,
		["Material"]: null
	},
	[Parts.Grip]: {
		["Name"]: "",
		["Texture"]: null
	},
	[Parts.Misc]: [
	]
}

var _hold = null;
function HoldState(category) {
	_hold = [category, State[category].Name, State[category].Material.color];
}
function RestoreState() {
	if(State[_hold[0]].Name != _hold[1]) {
		State[_hold[0]].Name = _hold[1];
		State[_hold[0]].Material.color = _hold[2];
		setDeck();
	}
}

function StateToLink() {
	return document.location.origin + encodeURI(
		   "/?d=" + State.Deck.Name
		   + "&t=" + State.Trucks.Name
		   + "&tc=0x" + State.Trucks.Material.color.getHexString()
		   + "&w=" + State.Wheels.Name
		   + "&wc=0x" + State.Wheels.Material.color.getHexString())
}

// loaders
var gltfLoader = new GLTFLoader();
var texLoader = new TextureLoader();

// cls
class LocRot {
	Loc = THREE.Vector3();
	Rot = THREE.Euler();
	constructor(loc, rot) {
		this.Loc = loc;
		this.Rot = rot;
	}
	static from3DObj(obj) {
		return new LocRot(obj.position, obj.rotation);
	}
}

// funcs
function setVector(target, val) {
    target.set(val.x, val.y, val.z);
}

function getItemByName(name) {
	for	(var item of DB.items) {
		if (item.name == name) {
			return item;
		}
	}
}

function InitBuild(d=null,t=null,tc=null,w=null,wc=null) {
	console.log(d, t, w);
	State.Trucks.Name = t || DB.init.Trucks.Name;
	State.Trucks.Material = new THREE.MeshStandardMaterial(
		{ color: parseInt(tc || DB.init.Trucks.Color) });
	State.Wheels.Name = w || DB.init.Wheels.Name;
	State.Wheels.Material = new THREE.MeshStandardMaterial(
		{ color: parseInt(wc || DB.init.Wheels.Color) });
	State.Wheels.Material.roughness = 1;
	State.Wheels.Material.metalness = 0.1;
	State.Grip.Name = DB.init.Grip;
	setDeck(d || DB.init.Deck);
}

// builder
function setDeck(name=null) {
	var _name = name || State.Deck.Name;
	State.Deck.Name = _name;
	State.Deck.Slots = [];
	var deckItem = getItemByName(_name);
	State.Deck.Drop = deckItem.truckDrop;
	gltfLoader.load(deckItem.model, function (deck) {
		Scene.remove(State.Deck.Bottom.Mesh);
		Scene.remove(State.Deck.Top.Mesh);
		Scene.remove(State.Deck.Main.Mesh);
		for (var i = 0; i < deck.scene.children.length; i++) {
			if (deck.scene.children[i].name.startsWith("loc")) {
				State.Deck.Slots.push(LocRot.from3DObj(deck.scene.children[i]));
			}
			else {
				var mat = new THREE.MeshStandardMaterial();
				var mesh = deck.scene.children[i].clone();
				mesh.material = mat;
				if (deck.scene.children[i].name.startsWith("bot")) {
					State.Deck.Bottom.Mesh = mesh;
					mat.metalness = 0.5;
					mat.roughness = 0.5;
				}
				else if (deck.scene.children[i].name.startsWith("top")) {
					State.Deck.Top.Mesh = mesh;
					mat.metalness = 0;
					mat.roughness = 1;
				}
				else
					State.Deck.Main.Mesh = mesh;
			}
		}
		Scene.add(State.Deck.Bottom.Mesh);
		Scene.add(State.Deck.Top.Mesh);
		Scene.add(State.Deck.Main.Mesh);

		setGrip();
		setTrucks();
	});
}

function setTrucks(name=null) {
	var _name = name || State.Trucks.Name;
	State.Trucks.Name = _name;
	State.Trucks.Slots = [];
	var truckItem = getItemByName(_name);
	gltfLoader.load(truckItem.model, function (truck) {
		for (var tm of State.Trucks.Meshes)
			Scene.remove(tm);
		for (var j = 0; j < truck.scene.children.length; j++) {
			if (truck.scene.children[j].name.startsWith("loc_"))
				State.Trucks.Slots.push(LocRot.from3DObj(truck.scene.children[j]));
			else {
				for (var k = 0; k < State.Deck.Slots.length; k++) {
					var truckInstance = truck.scene.children[j].clone();
					truckInstance.material = State.Trucks.Material;
					setVector(truckInstance.position, State.Deck.Slots[k].Loc);
					setVector(truckInstance.rotation, State.Deck.Slots[k].Rot);
					State.Trucks.Meshes.push(truckInstance);
					Scene.add(truckInstance);
				}
			}
		}

		setWheels();
	});
}

function setWheels(name=null) {
	var _name = name || State.Wheels.Name;
	State.Wheels.Name = _name;
	var wheelItem = getItemByName(_name);
	gltfLoader.load(wheelItem.model, function (wheel) {
		for (var wm of State.Wheels.Meshes)
			Scene.remove(wm);
		for(var ds of State.Deck.Slots) {
			for(var ts of State.Trucks.Slots) {
				var wheelInstance = wheel.scene.children[0].clone();
				wheelInstance.material = State.Wheels.Material;
				var wp = new THREE.Vector3().addVectors(ds.Loc, ts.Loc);
				setVector(wheelInstance.position, wp);
				setVector(wheelInstance.rotation, ts.Rot);
				State.Wheels.Meshes.push(wheelInstance);
				Scene.add(wheelInstance);
			}
		}
	});
}

function setGrip(name=null) {
	var _name = name || State.Deck.Name;
	State.Grip.Name = _name;
	var gripItem = getItemByName(_name);
	var matDir = gripItem.path;
	colorTex = texLoader.load(matDir + "albedo.png");
	normalTex = texLoader.load(matDir + "normal.png");
	//State.Deck.Top.Mesh.material.color = new THREE.Color(0,0,0);
	State.Deck.Top.Mesh.material.map = colorTex;
	//State.Deck.Top.Mesh.material.normalMap = normalTex;
}
