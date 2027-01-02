// Klip uji Pak Arka jas biru dasi merah dari file skill.
import * as THREE from "three";
import { box, mat, mesh, sky } from "../original/util";
import { makePakArka } from "./karakter-pejabat-perwira";
import { bubbleTree } from "./motor-rumah";
export interface JasBiruTest { scene: THREE.Scene; camera: THREE.PerspectiveCamera; duration: number; update:(t:number)=>void; overlay:(c:CanvasRenderingContext2D,t:number)=>void; }
export function createJasBiruTest(): JasBiruTest {
  const scene=new THREE.Scene(); scene.background=new THREE.Color("#9fd0f2");
  scene.add(new THREE.HemisphereLight("#e8f4ff","#8a7a5e",1.7));
  const sun=new THREE.DirectionalLight("#fff2dc",2.7); sun.position.set(7,13,9); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.normalBias=0.03; Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:0.5,far:55}); scene.add(sun);
  const fill=new THREE.DirectionalLight("#dcefff",0.8); fill.position.set(-6,5,11); scene.add(fill);
  const camera=new THREE.PerspectiveCamera(38,720/1280,0.1,200);
  scene.add(sky("#3a8ad8","#8ac8f2","#e8f4fc","#ffffffcc",46,0,7));
  const tanah=mesh(new THREE.CylinderGeometry(16,16,0.12,48),mat("#aebfc6",0.95),0,-0.06,-3); tanah.receiveShadow=true; scene.add(tanah);
  box(3.4,0.04,22,mat("#e8e2d2",0.9),0,0.02,-3,scene).receiveShadow=true;
  for(const sx of [-1,1]){ box(0.14,0.05,22,mat("#7fb2d9",0.8),sx*1.85,0.03,-3,scene);
    const g=new THREE.Group(); g.position.set(sx*4.6,0,-9); scene.add(g);
    box(5.5,4.6,1.2,mat("#e9eef2",0.85),0,2.3,0,g); box(5.9,0.35,1.5,mat("#8fb8d8",0.8),0,4.75,0,g);
    for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(0.85,1,0.08,mat("#9fd0ee",0.35),-1.9+i*1.27,1.5+j*1.7,0.64,g);
    for(const [z,s] of [[-6,1.15],[-1.5,0.95],[3,1.05]] as const){const p=bubbleTree(s,sx*10+z);p.position.set(sx*3.3,0,z);scene.add(p);} }
  const arka=makePakArka(); scene.add(arka.root);
  return { scene,camera,duration:10,
    update(t:number){ const u=Math.min(1,t/10), z=-2.4+u*2.8, s=Math.sin(t*4.2), s2=Math.sin(t*4.2+Math.PI);
      arka.pose({p:[0,Math.abs(Math.cos(t*4.2))*0.03,z],ry:Math.sin(t*0.7)*0.08,lean:0.03,mouth:t>7?"smile":"flat",alis:"netral",head:[0.02,Math.sin(t*0.9)*0.12,0],l:[0.42,-0.02+s2*0.05,0.05+s2*0.15],r:[-0.42,-0.02+s*0.05,0.05+s*0.15],lf:[0.14,0.075+Math.max(0,s)*0.09,s*0.23],rf:[-0.14,0.075+Math.max(0,s2)*0.09,s2*0.23]},t);
      const push=t<7?t/7:1; camera.position.set(Math.sin(t*0.5)*0.45,2.0-push*0.15,7.4-push*2.0); camera.lookAt(0,1.25,z*0.55); },
    overlay(c:CanvasRenderingContext2D){c.save();c.font="700 32px Arial";c.textAlign="center";c.textBaseline="middle";c.globalAlpha=0.62;c.lineWidth=6;c.strokeStyle="rgba(20,30,45,0.85)";c.strokeText("DUNIA BLOXE",360,640);c.fillStyle="#fff";c.fillText("DUNIA BLOXE",360,640);c.restore();} };
}
