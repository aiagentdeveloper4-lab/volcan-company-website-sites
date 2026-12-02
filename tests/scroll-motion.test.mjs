import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const source = ts.transpileModule(readFileSync(new URL('../src/lib/scroll-motion.ts',import.meta.url),'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
class Events {
  listeners = new Map();
  addEventListener(name,callback) {if (!this.listeners.has(name)) this.listeners.set(name,new Set());this.listeners.get(name).add(callback);}
  removeEventListener(name,callback) {this.listeners.get(name)?.delete(callback);}
  emit(name,event={}) {this.listeners.get(name)?.forEach(callback=>callback(event));}
  count() {return [...this.listeners.values()].reduce((total,set)=>total+set.size,0);}
}
class Element {
  constructor({reveal=false,float=false,scene=false,top=0,height=400}={}) {
    this.reveal=reveal;this.float=float;this.scene=scene;this.height=height;this.top=top;this.dataset={};this.children=[];this.attrs={};this.isConnected=true;this.parentElement=null;
    this.classes=new Set();this.classList={add:(...names)=>names.forEach(n=>this.classes.add(n)),remove:(...names)=>names.forEach(n=>this.classes.delete(n)),contains:n=>this.classes.has(n),toggle:(n,on)=>on?this.classes.add(n):this.classes.delete(n)};
    this.style={values:new Map(),setProperty(name,value){this.values.set(name,value);},removeProperty(name){this.values.delete(name);}};
  }
  matches(selector) {return selector==='[data-scroll-float]'?this.float:selector==='[data-scroll-scene]'?this.scene:this.reveal;}
  hasAttribute(name) {return name==='data-scroll-float'?this.float:name==='data-scroll-scene'?this.scene:false;}
  querySelectorAll(selector) {return this.children.flatMap(child=>[...(child.matches(selector)?[child]:[]),...child.querySelectorAll(selector)]);}
  closest(selector) {return this.matches(selector)?this:this.parentElement?.closest(selector)||null;}
  setAttribute(name,value) {this.attrs[name]=value;}
  getBoundingClientRect() {return {top:this.top-(this.window?.scrollY||0),height:this.height};}
}
function fixture({reduce=false}={}) {
  const win=new Events(),doc=new Events(),frames=new Map(),observers=[],mutations=[],sizes=[];
  let nextFrame=1;
  const reduced=new Events(),desktop=new Events();reduced.matches=reduce;desktop.matches=true;
  Object.assign(win,{scrollY:0,innerHeight:600,matchMedia:query=>query.includes('reduced')?reduced:desktop,requestAnimationFrame:callback=>{const id=nextFrame++;frames.set(id,callback);return id;},cancelAnimationFrame:id=>frames.delete(id)});
  const root=new Element(),main=new Element(),navbar=new Element(),fill=new Element(),top=new Element();root.scrollHeight=3000;
  const reveals=[new Element({reveal:true}),new Element({reveal:true})];const floating=new Element({float:true});floating.dataset.scrollFloat='0.045';
  const scene=new Element({scene:true,top:800,height:900});scene.window=win;
  const elements=new Map([['main',main],['scroll-progress-fill',fill],['scroll-top',top],...['home','about','portfolio','contact'].map((id,index)=>[id,new Element({top:[0,800,1500,2200][index]})])]);
  elements.forEach(element=>{element.window=win;});
  Object.assign(doc,{documentElement:root,hidden:false,getElementById:id=>elements.get(id),querySelector:()=>navbar,querySelectorAll:selector=>selector==='[data-scroll-float]'?[floating]:selector==='[data-scroll-scene]'?[scene]:reveals});
  class Observer {
    constructor(callback) {this.callback=callback;this.items=new Set();this.disconnected=false;observers.push(this);}
    observe(element) {this.items.add(element);}unobserve(element) {this.items.delete(element);}disconnect() {this.disconnected=true;this.items.clear();}
  }
  class Mutation {constructor(callback){this.callback=callback;mutations.push(this);}observe(){}disconnect(){this.disconnected=true;}}
  class Resize {constructor(callback){this.callback=callback;sizes.push(this);}observe(){}disconnect(){this.disconnected=true;}}
  const module={exports:{}};
  vm.runInNewContext(source,{module,exports:module.exports,window:win,document:doc,Element,HTMLElement:Element,IntersectionObserver:Observer,MutationObserver:Mutation,ResizeObserver:Resize});
  const active=[];const cleanup=module.exports.startScrollExperience({sectionIds:['home','about','portfolio','contact'],onSectionChange:id=>active.push(id)});
  const flush=()=>{const callbacks=[...frames.values()];frames.clear();callbacks.forEach(callback=>callback());};
  return {win,doc,root,navbar,fill,top,reveals,floating,scene,observers,mutations,sizes,frames,reduced,desktop,active,flush,cleanup};
}

test('native scroll updates chapter and progress with one animation frame per batch',()=>{
  const f=fixture();f.flush();assert.equal(f.active.at(-1),'home');
  f.win.scrollY=1600;for(let i=0;i<50;i++)f.win.emit('scroll');assert.equal(f.frames.size,1);f.flush();
  assert.equal(f.active.at(-1),'portfolio');assert.equal(f.top.attrs['data-visible'],'true');assert.ok(f.fill.style.transform.startsWith('scaleX(0.66'));
  assert.equal(f.frames.size,0);f.cleanup();
});

test('reduced motion reveals content and disables image depth, including preference changes',()=>{
  const f=fixture({reduce:true});f.flush();assert.ok(f.reveals.every(element=>element.classes.has('revealed')));assert.equal(f.root.classes.has('scroll-depth-active'),false);
  f.reduced.matches=false;f.reduced.emit('change');assert.equal(f.root.classes.has('scroll-depth-active'),true);
  f.reduced.matches=true;f.reduced.emit('change');assert.equal(f.root.classes.has('scroll-depth-active'),false);f.cleanup();
});

test('project filtering registers newly mounted cards and keyboard focus reveals their content',()=>{
  const f=fixture();const card=new Element({reveal:true});f.mutations[0].callback([{addedNodes:[card]}]);
  assert.ok(f.observers[0].items.has(card));const link=new Element();link.parentElement=card;
  f.doc.emit('focusin',{target:link});assert.ok(card.classes.has('revealed'));f.cleanup();
});

test('responsive content changes recalculate chapter positions without a permanent render loop',()=>{
  const f=fixture();f.flush();f.win.scrollY=2400;f.sizes[0].callback();f.flush();assert.equal(f.active.at(-1),'contact');assert.equal(f.fill.style.transform,'scaleX(1)');assert.equal(f.frames.size,0);f.cleanup();
});

test('unmount cancels work and removes observers, media listeners and hidden-content classes',()=>{
  const f=fixture();assert.equal(f.frames.size,1);f.cleanup();
  assert.equal(f.frames.size,0);assert.equal(f.win.count(),0);assert.equal(f.doc.count(),0);assert.equal(f.reduced.count(),0);assert.equal(f.desktop.count(),0);
  assert.ok(f.observers.every(observer=>observer.disconnected));assert.ok(f.mutations[0].disconnected);assert.ok(f.sizes[0].disconnected);assert.equal(f.root.classes.has('motion-ready'),false);
});

test('visible text scenes follow native scrolling and stop scheduling when idle',()=>{
  const f=fixture();f.observers[2].callback([{target:f.scene,isIntersecting:true}]);f.flush();
  assert.equal(f.scene.style.values.get('--scene-progress'),'0.0000');
  f.win.scrollY=1100;f.win.emit('scroll');f.flush();
  const progress=Number(f.scene.style.values.get('--scene-progress'));assert.ok(progress>.7&&progress<.8);
  assert.equal(f.frames.size,0);
  f.reduced.matches=true;f.reduced.emit('change');f.flush();assert.equal(f.scene.style.values.get('--scene-progress'),'1');
  f.cleanup();assert.equal(f.scene.style.values.has('--scene-progress'),false);
});

test('scenes removed by React are released from viewport tracking',()=>{
  const f=fixture();assert.ok(f.observers[2].items.has(f.scene));f.scene.isConnected=false;
  f.mutations[0].callback([{addedNodes:[]}]);assert.equal(f.observers[2].items.has(f.scene),false);f.cleanup();
});
