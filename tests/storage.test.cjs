const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function load(path, storage) {
 const exports = {};
 const code = ts.transpileModule(fs.readFileSync(path,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
 vm.runInNewContext(code, {exports, localStorage: storage});
 return exports;
}
function storage() { const values = new Map(); return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)}; }
test('cart survives reload with exact quantities and prices',()=>{
 const store=storage(), cart=load('src/features/cart/hooks/useCart.storage.ts',store);
 cart.writeCartToStorage('cart_1',[{id:1,title:'Item',price:10.25,quantity:3}]);
 const restored=load('src/features/cart/hooks/useCart.storage.ts',store).readCartFromStorage('cart_1');
 assert.equal(restored[0].price*restored[0].quantity,30.75);
 assert.equal(cart.readCartFromStorage('cart_2').length,0);
});
test('corrupt and invalid carts produce recoverable errors',()=>{
 const store=storage(), cart=load('src/features/cart/hooks/useCart.storage.ts',store);
 for(const value of ['{broken','{}','[{"id":1,"title":"Item","price":1,"quantity":-1}]']) {store.setItem('cart_1',value);assert.throws(()=>cart.readCartFromStorage('cart_1'));}
});
test('order snapshots retain purchase values and shipping across reloads',()=>{
 const store=storage(), orders=load('src/features/orders/hooks/useOrders.storage.ts',store);
 const order={id:'purchase',date:'2026-11-17',total:20,items:[{id:1,title:'Original',price:10,quantity:2}],shippingDetails:{city:'Demo'}};
 orders.writeOrdersToStorage('1',[order]); order.items[0].price=99;
 const result=orders.readOrdersFromStorage('1');assert.equal(result[0].items[0].price,10);assert.equal(result[0].shippingDetails.city,'Demo');assert.equal(orders.readOrdersFromStorage('2').length,0);
});
test('storage write failures propagate without reporting success',()=>{
 const cart=load('src/features/cart/hooks/useCart.storage.ts',{setItem(){throw new Error('quota');}});
 assert.throws(()=>cart.writeCartToStorage('cart_1',[]),/quota/);
});

test('local cart actions add, combine, update and remove without network calls', async()=>{
 const data=new Map(), store=storage();
 const storageModule=load('src/features/cart/hooks/useCart.storage.ts',store);
 const client={getQueryData:key=>data.get(JSON.stringify(key)),setQueryData(key,update){const k=JSON.stringify(key);data.set(k,typeof update==='function'?update(data.get(k)):update);},cancelQueries:async()=>{}};
 const query={useQueryClient:()=>client,useMutation:options=>({mutate:async variables=>{try{await options.onMutate?.(variables);const result=await options.mutationFn(variables);options.onSuccess?.(result,variables);}catch(error){options.onError?.(error);}}})};
 const exports={};
 const code=ts.transpileModule(fs.readFileSync('src/features/cart/hooks/useCartMutations.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
 vm.runInNewContext(code,{exports,require:name=> name==='@tanstack/react-query'?query:name==='./useCart.storage'?storageModule:{getStorageKey:id=>'cart_'+id,getCartQueryKey:id=>['cart',id]}});
 const actions=exports.useCartMutations({userId:1,showToast:()=>{}});
 const product={id:'sku',title:'Item',price:2.5};
 await actions.addMutation.mutate({product,quantity:2});await actions.addMutation.mutate({product,quantity:1});
 assert.equal(storageModule.readCartFromStorage('cart_1')[0].quantity,3);
 await actions.updateMutation.mutate({id:'sku',newQuantity:4});assert.equal(storageModule.readCartFromStorage('cart_1')[0].quantity,4);
 await actions.deleteMutation.mutate({id:'sku'});assert.equal(storageModule.readCartFromStorage('cart_1').length,0);
});
