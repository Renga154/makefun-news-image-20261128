import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

function asset(name) {
  return JSON.parse(gunzipSync(readFileSync(new URL('./build/' + name + '.json.gz', import.meta.url))).toString());
}

const edition = asset('svg-data');
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output, { recursive: true });

import { rect, typesetter, png } from './canvas.ts';
import { scene } from './scenes.ts';
import { drawMap } from './map.ts';

const {stories, excluded} = edition;
const leads = stories.slice(0,12);
const briefs = stories.slice(12);
const regions = [
  ['Europe','EUR','316c80'], ['Middle East','ME','a34d38'],
  ['North America','NA','3c577d'], ['Africa','AFR','8b5a30'],
  ['East Asia','EA','426e51'], ['Latin America','LAT','914951'],
  ['Oceania','OCE','4c6d70'], ['South Asia','SA','765781'],
  ['Southeast Asia','SEA','665a39'],
];
const fields = new Set(stories.map(story => story.field));
const counts = new Map(regions.map(([name]) => [name,stories.filter(story => story.region === name).length]));
if (stories.length !== 40 || fields.size !== 18 || excluded.length !== 21 ||
    [...counts.values()].some(count => count < 1 || count > 6) ||
    [...counts.values()].reduce((a,b) => a+b,0) !== stories.length ||
    stories.some((story,i) => story.number !== i+1 || !['REPORTED','CONFIRMED','CLAIM'].includes(story.confidence))) {
  throw Error('Edition counts or labels are inconsistent');
}

const print = typesetter(asset('glyphs'));
const paper = 'f6efdf';
const white = 'fff9ed';
const ink = '142d32';
const muted = '52625d';
const accent = '993c36';
rect(0,0,1024,1024,paper);
rect(20,14,984,5,ink);
print('THE WORLD TODAY',20,75,68,984,'display');
print('Saturday 28 November 2026',22,109,27,460,'bold',accent);
print(`${stories.length} STORIES · ${counts.size} REGIONS · ${fields.size} FIELDS`,497,109,24,505);
regions.forEach(([name,short,color],i) => {
  const x = 20 + 109.333 * i;
  rect(x,118,109,30,color);
  print(short + ' ' + counts.get(name),x+9,140,22,95,'bold',white);
});

for (const story of leads) {
  const i = story.number - 1;
  const x = 20 + i % 4 * 248;
  const y = 156 + Math.floor(i / 4) * 151;
  const color = regions.find(([name]) => name === story.region)[2];
  rect(x,y,242,147,white);
  scene(story.number,x,y);
  const [first,second] = story.headline.split('|');
  rect(x,y+83,242,65,white);
  rect(x,y+79,242,4,color);
  rect(x+4,y+4,22,17,color);
  print(String(story.number).padStart(2,'0'),x+7,y+17,12,18,'bold',white);
  rect(x+146,y+4,92,17,ink);
  print(story.confidence,x+151,y+16,10,85,'bold',white);
  print(first,x+6,y+103,24,231,'display');
  print(second,x+6,y+129,24,231,'display');
  print(story.detail,x+6,y+145,9.5,231,'bold',muted);
}

rect(20,612,984,2,ink);
print('ALSO TODAY',20,634,20,300,'display');
briefs.forEach((story,i) => {
  const x = 20 + Math.floor(i / 14) * 498;
  const y = 652 + i % 14 * 13.6;
  const color = regions.find(([name]) => name === story.region)[2];
  if (i % 2 === 0) rect(x,y-11,486,13,'ede7d8');
  print(String(story.number),x+3,y,11,21,'bold',color);
  print(story.headline,x+26,y,11.5,376);
  print(story.confidence,x+408,y,8.7,75,'bold',muted);
});

rect(20,832,984,2,ink);
print('LEAD LOCATIONS',20,851,15,280,'display');
drawMap(print,leads,20,858);
print('DATE CHECK – EXCLUDED',325,851,15,540,'display',accent);
excluded.forEach((entry,i) => {
  const [event,date] = entry.split('|');
  const x = 325 + Math.floor(i / 7) * 227;
  const y = 868 + i % 7 * 14;
  print(event,x,y,10.5,154);
  print(date,x+158,y,9.5,65,'bold',accent);
  rect(x,y+4,219,1,'dbd4c3');
});
print('FOLLOW-UPS · Canary boat toll confirmed at 14 · US Black Friday online total $13.1bn',325,969,11,677);
rect(20,977,984,1,ink);
print('METHOD · Events or first reports on 28 November UTC. Clock times appear only where reported.',20,990,10.5,984,'bold');
print('SOURCES · Reuters, AP, BBC, Al Jazeera, RFE/RL, Focus Taiwan, ABC/AAP, Euronews, Yonhap, NHK, CNA, Punch, Daily Nation and others.',20,1007,10.5,984,'body',muted);

const image = png();
if (image.length > 1048576) throw Error('Entry exceeds 1 MiB');
writeFileSync(join(output,'entry.png'),image);
