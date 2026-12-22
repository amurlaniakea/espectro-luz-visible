// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) Pedro Sordo Martínez <amurlaniakea@gmail.com>
const C=299792458,H=6.62607015e-34,EV=1.602176634e-19;
const RB=[0.01,10,380,750,1e6,1e9,1e13];
const CB=[380,450,495,520,570,590,620,750];
function rgb(w){let r=0,g=0,b=0;if(w>=380&&w<440){r=(440-w)/60;b=1}else if(w<490){g=(w-440)/50;b=1}else if(w<510){g=1;b=(510-w)/20}else if(w<580){r=(w-510)/70;g=1}else if(w<645){r=1;g=(645-w)/65}else if(w<=750)r=1;
let f=w<420?.3+.7*(w-380)/40:w>700?.3+.7*(750-w)/50:1;return[r,g,b].map(x=>Math.round(255*Math.pow(x*f,.8)))}
const hex=a=>"#"+a.map(x=>x.toString(16).padStart(2,"0")).join("");
function regIdx(nm){if(nm<0.01)return 0;for(let i=1;i<7;i++)if(nm<RB[i])return i;return 6}
function nOf(nm){const u=nm/1000;return 1.5046+0.0042/(u*u)}
function look(z){const n=200,h=z/n,f=u=>1/((1+u)*Math.sqrt(.3*Math.pow(1+u,3)+.7));let s=f(0)+f(z);for(let i=1;i<n;i++)s+=f(i*h)*(i%2?4:2);return s*h/3*977.8/70}
function toLambda(v,u){return u==='nm'?v*1e-9:u==='THz'?C/(v*1e12):H*C/(v*EV)}
if(typeof module!=='undefined')module.exports={C,H,EV,RB,CB,rgb,hex,regIdx,nOf,look,toLambda};
