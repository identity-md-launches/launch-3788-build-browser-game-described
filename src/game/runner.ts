// The runner: a market porter in a yellow raincoat, built from capsules. Legs
// and arms swing with speed, the body leans into a dash, and whatever is being
// carried (a sandbag on the shoulder, a lantern in hand) shows in the arms.
import * as THREE from 'three';

export type Carry = 'none' | 'sandbag' | 'lantern';

export interface RunnerPose {
  time: number;
  /** 0 to 1 of full running speed. */
  speed: number;
  carry: Carry;
  carryColour: THREE.Color;
  cranking: boolean;
  airborne: boolean;
  dashing: boolean;
  wade: number;
}

export interface Runner {
  group: THREE.Group;
  update(dt: number, pose: RunnerPose): void;
  /** Where a carried lantern hangs, in world space. */
  hand: THREE.Object3D;
}

export function buildRunner(): Runner {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const coat = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.35, metalness: 0.05 });
  const trousers = new THREE.MeshStandardMaterial({ color: 0x23324a, roughness: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x9a6a48, roughness: 0.7 });
  const boots = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: 0.6 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.55, 4, 12), coat);
  torso.position.y = 1.15;
  torso.castShadow = true;
  body.add(torso);
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.35, 12, 1, true), coat);
  hem.position.y = 0.78;
  hem.castShadow = true;
  body.add(hem);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), skin);
  head.position.y = 1.72;
  head.castShadow = true;
  body.add(head);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), coat);
  hood.position.set(0, 1.76, -0.04);
  hood.rotation.x = -0.35;
  hood.castShadow = true;
  body.add(hood);

  const limb = (radius: number, length: number, material: THREE.Material): { pivot: THREE.Group; mesh: THREE.Mesh } => {
    const pivot = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 3, 8), material);
    mesh.position.y = -length / 2 - radius;
    mesh.castShadow = true;
    pivot.add(mesh);
    return { pivot, mesh };
  };
  const legs = [-1, 1].map((side) => {
    const leg = limb(0.1, 0.55, trousers);
    leg.pivot.position.set(side * 0.13, 0.82, 0);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.3), boots);
    boot.position.set(0, -0.78, 0.05);
    leg.pivot.add(boot);
    group.add(leg.pivot);
    return leg.pivot;
  });
  const arms = [-1, 1].map((side) => {
    const arm = limb(0.08, 0.48, coat);
    arm.pivot.position.set(side * 0.38, 1.42, 0);
    body.add(arm.pivot);
    return arm.pivot;
  });

  // What is carried.
  const bag = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 6).scale(1, 0.45, 0.62), new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.95 }));
  bag.position.set(0, 1.62, 0.02);
  bag.rotation.z = 0.2;
  bag.castShadow = true;
  body.add(bag);
  const hand = new THREE.Group();
  hand.position.set(0.18, 1.15, 0.5);
  body.add(hand);
  const lanternMaterial = new THREE.MeshStandardMaterial({ color: 0xff7040, emissive: 0xff7040, emissiveIntensity: 2, roughness: 0.5 });
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.36, 10), lanternMaterial);
  hand.add(lantern);

  let stride = 0;
  return {
    group,
    hand,
    update(dt, pose) {
      stride += dt * (4 + pose.speed * 9) * (pose.speed > 0.05 ? 1 : 0);
      const swing = Math.sin(stride) * 0.85 * Math.min(1, pose.speed * 1.3);
      legs[0].rotation.x = swing;
      legs[1].rotation.x = -swing;
      if (pose.airborne) { legs[0].rotation.x = -0.6; legs[1].rotation.x = 0.3; }
      const bob = Math.abs(Math.cos(stride)) * 0.06 * pose.speed;
      body.position.y = bob - pose.wade * 0.05;
      body.rotation.x = pose.dashing ? 0.45 : pose.speed * 0.16 + (pose.carry === 'sandbag' ? 0.12 : 0);
      bag.visible = pose.carry === 'sandbag';
      lantern.visible = pose.carry === 'lantern';
      if (pose.carry === 'lantern') {
        lanternMaterial.color.copy(pose.carryColour);
        lanternMaterial.emissive.copy(pose.carryColour);
        lantern.rotation.x = Math.sin(pose.time * 6) * 0.25 * pose.speed;
      }
      if (pose.carry === 'sandbag') {
        arms[0].rotation.x = Math.PI * 0.92;
        arms[1].rotation.x = Math.PI * 0.92;
      } else if (pose.cranking) {
        const turn = pose.time * 9;
        arms[0].rotation.x = -1.2 + Math.sin(turn) * 0.5;
        arms[1].rotation.x = -1.2 + Math.cos(turn) * 0.5;
      } else if (pose.carry === 'lantern') {
        arms[0].rotation.x = -swing * 0.8;
        arms[1].rotation.x = -1.1;
      } else {
        arms[0].rotation.x = -swing * 0.9;
        arms[1].rotation.x = swing * 0.9;
      }
      arms[0].rotation.z = -0.12;
      arms[1].rotation.z = 0.12;
    },
  };
}
