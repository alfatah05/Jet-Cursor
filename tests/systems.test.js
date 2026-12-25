import test from'node:test';import assert from'node:assert/strict';
import{fresh}from'../src/core/save.js';import{buy,equip}from'../src/systems/shop.js';
import{complete}from'../src/systems/missions.js';import{createRace}from'../src/modes/race.js';
test('beli dan pakai skin',()=>{const p={...fresh(),credits:200};assert(buy(p,{id:'biru',price:200}));assert(equip(p,'biru'));assert.equal(p.credits,0)});
test('misi hanya dibayar sekali',()=>{const p=fresh(),m={id:'a',goal:{stat:'topSpeed',min:1},reward:{exp:5}};assert(complete(p,m,{topSpeed:2}));assert(!complete(p,m,{topSpeed:2}));assert.equal(p.exp,5)});
test('race selesai setelah semua checkpoint',()=>{const r=createRace([[0,0],[500,0]]);r.update(1,{x:0,y:0});assert(r.update(1,{x:500,y:0}).done)});
