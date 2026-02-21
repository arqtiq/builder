import * as THREE from 'three';

class LightSetup extends THREE.Group {
	TopLight = null;
	BotLight = null;
	AmbLight = null;

	constructor(scene) {
		super();
		//this.TopLight = new THREE.SpotLight(0xffffff, 0.75);
		//this.BotLight = new THREE.SpotLight(0xffffff, 0.75);
		//this.BotLight.position.set(0,-10,0);
		//this.TopLight.position.set(0,10,0);
		this.TopLight = new THREE.HemisphereLight(0xffeeb1, 0x080820, 1);
		this.BotLight = new THREE.SpotLight(0xffa95c,2);
		this.BotLight.position.set(-50,50,50);

		scene.add(this.TopLight);
		scene.add(this.BotLight);

		this.AmbLight = new THREE.AmbientLight(0x404040);
		this.AmbLight.intensity = 0.5;
		scene.add(this.AmbLight);
	}
}
