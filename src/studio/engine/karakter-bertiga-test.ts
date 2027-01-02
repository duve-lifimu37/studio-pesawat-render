// Klip uji tiga karakter fiktif gaya foto bertiga nine (2027-01-02):
// Bu Kartika blazer merah melambai, Pak Danendra kemeja hitam,
// Pak Bagas peci hitam kemeja merah. Bukan orang asli.
import * as THREE from "three";
import { box, mat, mesh, sky } from "../original/util";
import { makeBuKartika, makePakBagas, makePakDanendra } from "./karakter-pejabat-perwira";
export interface BertigaTest { scene: THREE.Scene; camera: THREE.PerspectiveCamera; duration: number; update:(t:number)=>void; overlay:(c:CanvasRenderingContext2D,t:number)=>void; }
export function createBertigaTest(): BertigaTest {
  const scene=new THREE.Scene(); scene.background=new THREE.Color("#bcd9ee");
  scene.add(new THREE.HemisphereLight("#eef6ff","#8a7a5e",1.75));
  const sun=new THREE.DirectionalLight("#fff2dc",2.7); sun.position.set(7,13,10); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.normalBias=0.03; Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:0.5,far:55}); scene.add(sun);
  const fill=new THREE.DirectionalLight("#dcefff",0.85); fill.position.set(-6,5,11); scene.add(fill);
  const camera=new THREE.PerspectiveCamera(40,720/1280,0.1,200);
  scene.add(sky("#4a96d8","#9cccf2","#eef7fc","#ffffffcc",46,0,7));
  // Panggung terang dinding geometris lembut, tanpa objek menghadang
  const tanah=mesh(new THREE.CylinderGeometry(16,16,0.12,48),mat("#c3ccd2",0.95),0,-0.06,-3); tanah.receiveShadow=true; scene.add(tanah);
  box(9,5.2,0.5,mat("#e8edf0",0.9),0,2.6,-3.4,scene);
  for(let i=0;i<5;i++) box(1.5,5.2,0.18,mat(i%2?"#d7e2e8":"#eef2f4",0.9),-3.6+i*1.8,2.6,-3.1,scene).rotation.z=i%2?0.32:-0.32;
  box(9.4,0.35,1.6,mat("#8fb8d8",0.85),0,5.35,-3.2,scene);
  box(7.6,0.22,3.2,mat("#d8dee2",0.9),0,0.11,-0.6,scene).receiveShadow=true; // lantai panggung
  const kartika=makeBuKartika(), danendra=makePakDanendra(), bagas=makePakBagas();
  scene.add(kartika.root,danendra.root,bagas.root);
  const kaki={lf:[0.15,0.075,0] as [number,number,number],rf:[-0.15,0.075,0] as [number,number,number]};
  return { scene,camera,duration:10,
    update(t:number){
      const bob=Math.abs(Math.sin(t*2.2))*0.015, wave=Math.sin(t*6.5);
      // Bu Kartika kiri melambai tangan kanan (r = -x) ke atas
      kartika.pose({p:[-1.45,0.22+bob,0],ry:0.14,lean:0.02,mouth:"smile",alis:"senang",head:[0.02,0.18,0.05],
        l:[0.44,0.02,0.12],r:[-0.55+wave*0.14,0.98,0.2],...kaki},t);
      // Pak Danendra tengah senyum tenang, angguk halus
      danendra.pose({p:[0,0.22+Math.abs(Math.sin(t*2.2+1))*0.012,0.25],ry:0,lean:0.02,mouth:"smile",alis:"senang",
        head:[0.05+Math.sin(t*1.6)*0.04,Math.sin(t*0.8)*0.1,0],l:[0.42,-0.02+Math.sin(t*2.2)*0.03,0.1],r:[-0.42,-0.02-Math.sin(t*2.2)*0.03,0.1],...kaki},t);
      // Pak Bagas kanan senyum ramah, tangan santai
      bagas.pose({p:[1.45,0.22+Math.abs(Math.sin(t*2.2+2))*0.015,0],ry:-0.14,lean:0.02,mouth:"smile",alis:"senang",head:[0.03,-0.16,-0.04],
        l:[0.44,0.05+Math.sin(t*3)*0.04,0.14],r:[-0.44,0.02,0.12],...kaki},t);
      // Kamera aktif ala dracin: arc + push-in, wajah utuh bertiga
      const u=Math.min(1,t/10), arc=Math.sin(t*0.55)*0.9;
      camera.position.set(arc*0.7,2.3-u*0.25,11.2-u*2.2); camera.lookAt(0,1.3,0);
    },
    overlay(c:CanvasRenderingContext2D){c.save();c.font="700 32px Arial";c.textAlign="center";c.textBaseline="middle";c.globalAlpha=0.62;c.lineWidth=6;c.strokeStyle="rgba(20,30,45,0.85)";c.strokeText("DUNIA BLOXE",360,640);c.fillStyle="#fff";c.fillText("DUNIA BLOXE",360,640);c.restore();} };
}
