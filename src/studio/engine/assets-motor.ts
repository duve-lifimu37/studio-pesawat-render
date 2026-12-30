// ============================================================
// MOTOR BIRU + CARA BERMOTOR YANG BAIK — SKILL ADEGAN LAMARAN
// Sumber utama di ~/workspace/custom-skills/adegan_lamaran/assets/,
// disalin ke repo render src/studio/engine/assets-motor.ts untuk uji.
// Aturan user 2026-12-30: motor BIRU saja; karakter memakai basis
// karakter skill lamaran (makeProfesi), variasi hanya model rambut
// katalog 100 + skin + seragam/aksesoris. Pose bermotor baik:
// duduk mundur pas (tidak maju menempel setang), badan tegak santai,
// siku menekuk, tangan grip pas, kaki di pijakan, penumpang duduk
// penuh pegangan pas, helm tidak menembus rambut/kepala, ukuran
// motor pas proporsi, dilarang tembus/melayang di semua titik kontak.
// ============================================================
import * as THREE from "three";
import { clamp } from "../original/util";
import type { StudioActor } from "./character";
import { makeHelmet, makeScooter, type Scooter } from "./motor-rumah";
import { makeProfesi } from "./assets-profesi";

export const WARNA_MOTOR_BIRU = "#2e6fd8";

/** Motor bebek/skuter BIRU saja (satu-satunya warna motor pustaka). */
export function makeMotorBiru(): Scooter {
  return makeScooter(WARNA_MOTOR_BIRU);
}

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function aim(joint: THREE.Group, dir: THREE.Vector3) {
  joint.quaternion.setFromUnitVectors(V3(0, -1, 0), dir.clone().normalize());
}

/** IK dua tulang: tangan/kaki menempel PAS di target (grip/pijakan),
 *  siku/lutut menekuk ke arah pole, tidak melayang dan tidak tertarik. */
function poseLimb(
  joint: THREE.Group, mid: THREE.Group, jointPos: THREE.Vector3,
  target: THREE.Vector3, len1: number, len2: number, pole: THREE.Vector3,
) {
  const to = target.clone().sub(jointPos);
  const dist = clamp(to.length(), 0.15, (len1 + len2) * 0.995);
  const dir = to.normalize();
  const a = (len1 * len1 - len2 * len2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, len1 * len1 - a * a));
  const side = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const midPos = jointPos.clone().add(dir.clone().multiplyScalar(a)).add(side.multiplyScalar(h));
  const endPos = jointPos.clone().add(dir.multiplyScalar(dist));
  aim(joint, midPos.clone().sub(jointPos));
  const q = new THREE.Quaternion();
  aim({ quaternion: q } as THREE.Group, endPos.clone().sub(midPos));
  mid.quaternion.copy(joint.quaternion.clone().invert().multiply(q));
}

/** Titik lokal motor -> lokal badan aktor (aktor menghadap +X, ry=PI/2). */
function toActor(p: THREE.Vector3, actorPos: THREE.Vector3, scale: number, lean: number) {
  const d = p.clone().sub(actorPos);
  const local = V3(-d.z / scale, d.y / scale, d.x / scale);
  const c = Math.cos(-lean), s = Math.sin(-lean);
  return V3(local.x, local.y * c - local.z * s, local.y * s + local.z * c);
}

export interface PenumpangMotor {
  motor: Scooter;
  pengemudi: StudioActor;
  penumpang: StudioActor;
}

/**
 * Pasang pengemudi + penumpang basis karakter lamaran di motor biru
 * dengan pose bermotor yang baik. Pengemudi duduk mundur pas di jok
 * (pantat penuh di atas jok, tidak maju ke setang), badan tegak
 * santai condong sangat sedikit, siku menekuk grip pas, kaki menekuk
 * telapak penuh di floorboard. Penumpang duduk penuh di jok belakang
 * bertingkat, tangan memegang grab rail sisi jok, kaki di footpeg,
 * kepala terpisah dari pengemudi. Helm terbuka biru di atas rambut
 * model rendah supaya tidak menembus.
 */
export function makeMotorBiruBerpenumpang(
  profesiPengemudi = "Siswa SMA",
  profesiPenumpang = "Siswi SMA",
  varian = 0,
): PenumpangMotor {
  const motor = makeMotorBiru();
  const { actor: pengemudi } = makeProfesi(profesiPengemudi, varian, { tanpaTool: true, tanpaRansel: true, rambutOverride: 1 });
  const { actor: penumpang } = makeProfesi(profesiPenumpang, varian + 2, { tanpaTool: true, tanpaRansel: true, rambutOverride: 43 });
  makeHelmet(pengemudi, "#2e6fd8");
  makeHelmet(penumpang, "#7ab0e8");

  const DS = 0.74, PS = 0.72;
  // duduk mundur pas: sedikit di belakang titik jok bawaan, tetap penuh di jok
  const driverPos = motor.driverSeat.clone(); driverPos.x -= 0.045;
  const passengerPos = motor.passengerSeat.clone(); passengerPos.x -= 0.02;
  pengemudi.root.scale.setScalar(DS);
  penumpang.root.scale.setScalar(PS);
  pengemudi.root.rotation.y = Math.PI / 2;
  penumpang.root.rotation.y = Math.PI / 2;
  pengemudi.root.position.copy(driverPos);
  penumpang.root.position.copy(passengerPos);
  motor.root.add(pengemudi.root, penumpang.root);

  const pose = (
    a: StudioActor, pos: THREE.Vector3, scale: number, lean: number,
    tangan: [THREE.Vector3, THREE.Vector3], kaki: [THREE.Vector3, THREE.Vector3],
    poleSikuZ: number,
  ) => {
    a.body.rotation.x = lean; // tegak santai, condong sangat sedikit
    a.head.rotation.x = -lean * 0.7; // kepala tetap tegak melihat jalan
    // lengan: bahu (±0.37,1.6,0), lengan atas 0.34, lengan bawah+tangan 0.36
    a.arms.forEach((bahu, i) => {
      const sx = i === 0 ? -0.37 : 0.37;
      poseLimb(bahu, a.elbows[i], V3(sx, 1.6, 0),
        toActor(tangan[i], pos, scale, lean), 0.34, 0.36,
        V3(sx * 2.4, -0.75, poleSikuZ)); // siku turun ke bawah-samping: menekuk santai
    });
    // kaki: pinggul (±0.14,1.0,0), paha 0.46, betis+kaki 0.46
    a.legs.forEach((pinggul, i) => {
      const hx = i === 0 ? -0.14 : 0.14;
      poseLimb(pinggul, a.knees[i], V3(hx, 1.0, 0),
        toActor(kaki[i], pos, scale, lean), 0.46, 0.46,
        V3(hx * 3.2, 0.25, 1)); // lutut ke depan-samping, tidak menembus perisai/panel
    });
    a.face("happy");
  };

  // pengemudi: tangan di grip setang, kaki di floorboard
  pose(pengemudi, driverPos, DS, 0.07,
    [motor.grips[0], motor.grips[1]],
    [motor.floorboards[0], motor.floorboards[1]], -0.3);
  // penumpang: tangan pegang grab rail belakang, kaki di footpeg, tegak penuh
  pose(penumpang, passengerPos, PS, 0.02,
    [motor.grabRails[0], motor.grabRails[1]],
    [motor.pegs[0], motor.pegs[1]], -0.55);

  return { motor, pengemudi, penumpang };
}
