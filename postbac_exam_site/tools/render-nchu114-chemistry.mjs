import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {paper} from './nchu114-chemistry.mjs';
import {biologyPaper} from './nchu114-biology.mjs';
const site=path.resolve(import.meta.dirname,'..');
const config=process.argv.includes('--biology')
  ? {subject:'生物', items:biologyPaper, label:'bio', dpi:140, left:86, width:1000}
  : {subject:'化學', items:paper, label:'chem', dpi:150, left:94, width:1072};
const source=path.resolve(site,'..','114年','114中興',config.subject+'.pdf');
for (const [i,[,,crops]] of config.items.entries()) {
  for (const [k,[page,top,bottom]] of crops.entries()) {
    const dst=path.join(site,'assets',`nchu114-${config.label}-${i+1}-${k+1}`);
    const result=spawnSync('pdftoppm',['-r',String(config.dpi),'-f',String(page),'-l',String(page),
      '-x',String(config.left),'-y',String(top*2),'-W',String(config.width),'-H',String((bottom-top)*2),'-png','-singlefile',source,dst],
      {stdio:'inherit'});
    if(result.status!==0) throw new Error(`Could not crop question ${i+1}`);
  }
}
