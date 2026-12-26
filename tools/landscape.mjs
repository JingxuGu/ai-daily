// Deterministic vector landscape for the two color schemes. Run with node tools/landscape.mjs.
import {writeFileSync} from "node:fs";
function landscape(night) {
  let seed = 67;
  const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;
  const pick = (a,b) => night ? b : a;
  const num = n => Math.round(n*10)/10;
  const shapes = [];
  const palette = pick(
    ['#a5c3ee','#83a9df','#608cca','#386db3','#204d93','#16366d'],
    ['#455889','#354673','#263b68','#1c2b53','#121f3d','#0d162d']);
  const horizon = [
    [430,284, 572,254, 684,280, 835,217, 912,240, 984,177, 1040,216, 1120,146, 1218,230, 1334,140, 1500,188, 1640,138],
    [160,302, 430,280, 613,304, 780,242, 817,265, 880,234, 1052,289, 1190,208, 1237,223, 1340,154, 1395,194, 1520,136, 1620,154],
    [0,316, 306,270, 524,314, 713,290, 848,310, 1090,244, 1200,278, 1333,212, 1400,236, 1510,190, 1600,174],
    [0,230, 167,280, 253,278, 618,330, 850,318, 1120,289, 1220,264, 1260,278, 1534,155, 1600,157],
    [0,275, 116,280, 238,321, 477,334, 711,344, 974,318, 1167,314, 1497,244, 1600,207],
    [0,290, 144,328, 406,365, 690,370, 884,350, 1035,358, 1167,335, 1284,330, 1528,275, 1600,263]
  ];
  function ridge(points,i) {
    const line=[];
    function edge(x,y,u,v) {
      if(u-x<4){line.push([Math.round(x),Math.round(y)]);return}
      const t=0.38+rnd()*0.24;
      const xm=x+(u-x)*t,ym=y+(v-y)*t+(rnd()-.5)*Math.pow(u-x,.68)*(1.25-.14*i);
      edge(x,y,xm,ym); edge(xm,ym,u,v)
    }
    for(let j=0;j<points.length-2;j+=2)edge(...points.slice(j,j+4));
    line.push(points.slice(-2));
    const path='M'+line.map(([x,y])=>x+' '+y).join(' ')+'V380H'+points[0]+'Z';
    let pines='';
    if(i>=3){
      for (const [x,y] of line) {
        const h=Math.round((1+rnd()**3*(i===5?33:i===4?18:9))*(x<1160&&x>160?.32:1));
        if(h<3)continue;
        pines+='M'+(x-Math.round(h*.17))+' '+(y+4)+'l'+Math.round(h*.17)+' -'+(h+4)+' '+Math.ceil(h*.17)+' '+(h+4)+'z';
      }
    }
    shapes.push('<g fill="'+palette[i]+'" opacity="'+[.39,.52,.66,.74,.85,1][i]+'"><path d="'+path+pines+'"/>');
    if(i<3) {
      for(let j=4;j<line.length-25;j+=Math.floor(19+rnd()*22)){
        const [x,y]=line[j];
        if(x<690)continue;
        let pts=line.slice(j,j+17);
        const height=20+rnd()*56;
        shapes.push('<path opacity=".11" fill="'+pick('#fff','#9ea9df')+'" d="M'+pts.map(pt=>pt.join(' ')).join(' ')+'l-84 '+num(height)+' 15 -21 -59 26z"/>')
      }
    }
    shapes.push('</g>')
  }
  horizon.forEach(ridge);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 360" preserveAspectRatio="none">
<defs>
<linearGradient id="fade" x1="0" y1=".5" x2=".95" y2=".8"><stop stop-color="white" stop-opacity=".55"/><stop offset=".26" stop-color="white" stop-opacity=".14"/><stop offset=".64" stop-color="white"/></linearGradient>
<mask id="m"><path fill="url(#fade)" d="M0 0h1600v360H0z"/></mask>
<linearGradient id="haze" x2="0" y2="1"><stop stop-color="${pick('#fff3e1','#576599')}" stop-opacity="0"/><stop offset="1" stop-color="${pick('#fff3e1','#576599')}" stop-opacity=".23"/></linearGradient>
</defs><g mask="url(#m)">${shapes.join('')}<path fill="url(#haze)" d="M0 224h1600v136H0z"/></g></svg>\n`;
}
for(const mode of ['day','night'])writeFileSync(new URL('../docs/'+mode+'.svg',import.meta.url),landscape(mode==='night'));
