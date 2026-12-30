// Run in the static publishing directory before publishing. Never rewrite the legacy copy.
import {readFileSync,copyFileSync,renameSync} from 'node:fs'
import {createHash} from 'node:crypto'
const theme=process.argv[2]??process.env.LANDING_THEME
if(!['legacy','monochrome'].includes(theme)) throw Error('Choose legacy or monochrome')
const file=name=>new URL(name,import.meta.url)
const digest=name=>createHash('sha256').update(readFileSync(file(name))).digest('hex')
const legacy='8a52985b1d078ea271649eae7dda7fd98c4a4af761ffcf09fc196d0d56bc0a3d'
if(digest('index.legacy.html')!==legacy)throw Error('Legacy hash mismatch')
if(digest('index.html')!==legacy){
 if(!readFileSync(file('index.html'),'utf8').includes('landing-monochrome'))throw Error('Unrecognized entry')
 copyFileSync(file('index.html'),file('index.monochrome.html'))
}
const next='index.'+theme+'.html'
copyFileSync(file(next),file('index.next.html'))
renameSync(file('index.next.html'),file('index.html'))
console.log(theme,digest('index.html'))
