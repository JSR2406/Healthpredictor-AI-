import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
test('production bundle blocks egress and excludes legacy clinical claims',()=>{
 const html=readFileSync('build/index.html','utf8')
 assert.match(html,/connect-src &#39;none&#39;/)
 assert.match(html,/form-action &#39;none&#39;/)
 const scripts=readdirSync('build/assets').filter(x=>x.endsWith('.js'))
 assert.ok(scripts.length>0)
 const js=scripts.map(x=>readFileSync('build/assets/'+x,'utf8')).join('\n')
 assert.match(js,/Hypothetical display only/)
 assert.doesNotMatch(js,/HIPAA Compliant|Heart Attack|Create Your Account|25\.3%|Could reduce risk by/)
})
