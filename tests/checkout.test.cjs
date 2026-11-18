const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function load(path) {
 const exports = {};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports});
 return exports;
}
const {createCheckoutSubmission} = load('src/features/checkout/submitCheckout.ts');
const order = {id:'one', total:21, items:[{id:1,price:10.5,quantity:2}],shippingDetails:{city:'Example'}};
test('checkout persistence failure preserves cart, gives feedback, never navigates, and permits retry',async()=>{
 const submit=createCheckoutSubmission();let cart=order.items;let errors=0;let navigations=0;let saved=[];let fail=true;
 const actions={save(value){if(fail)throw new Error('quota');saved.push(JSON.parse(JSON.stringify(value)));},clearCart(){cart=[];},success(){navigations++;},failure(){errors++;}};
 await submit.submit(order,actions);
 assert.equal(cart.length,1);assert.equal(errors,1);assert.equal(navigations,0);assert.equal(submit.pending,false);assert.equal(submit.completed,false);
 fail=false;await submit.submit(order,actions);
 assert.equal(saved.length,1);assert.equal(cart.length,0);assert.equal(navigations,1);assert.equal(submit.pending,false);assert.equal(submit.completed,true);
});
test('rapid submissions lock synchronously before any await or React disabled update',async()=>{
 const submit=createCheckoutSubmission();let release;let saves=0;let clears=0;
 const actions={save(){saves++;return new Promise(resolve=>release=resolve);},clearCart(){clears++;},success(){},failure(){assert.fail('unexpected failure');}};
 const first=submit.submit(order,actions);assert.equal(submit.pending,true);
 await Promise.all(Array.from({length:20},()=>submit.submit(order,actions)));
 assert.equal(saves,1);release();await first;
 await submit.submit(order,actions);assert.equal(saves,1);assert.equal(clears,1);assert.equal(submit.pending,false);
});
test('order is committed before clear; clear failure cannot trigger another submission in same checkout',async()=>{
 const submit=createCheckoutSubmission();const events=[];
 const actions={save(){events.push('save');},clearCart(){events.push('clear');throw new Error('blocked');},success(cleared){events.push(cleared?'cleared':'retained');},failure(){assert.fail('already saved');}};
 await submit.submit(order,actions);await submit.submit(order,actions);
 assert.deepEqual(events,['save','clear','retained']);assert.equal(submit.pending,false);
});

test('login returns only to local application paths',()=>{
 const {loginReturnPath}=load('src/features/auth/redirect.ts');
 assert.equal(loginReturnPath('/checkout'),'/checkout');
 for(const path of ['//evil.test','/\\evil.test','https://evil.test','javascript:alert(1)','/%2f%2fevil.test',null])assert.equal(loginReturnPath(path),'/');
});
