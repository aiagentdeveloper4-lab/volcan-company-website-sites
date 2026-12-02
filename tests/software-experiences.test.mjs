import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import ts from 'typescript';
import * as React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

const root=fileURLToPath(new URL('../',import.meta.url)),cache=new Map();
let selected=0;
const stubs={
  react:{...React,useState:()=>[selected,value=>{selected=value;}]},
  './ServiceImage':{ServiceImage:({artwork})=>React.createElement('img',{src:artwork.src,alt:artwork.alt})},
  './BusinessPreview':{BusinessPreview:()=>React.createElement('div',{'data-business-preview':true},'Interface preview')},
  './Icon':{Icon:()=>React.createElement('svg',{'aria-hidden':true})},
};
function load(path){
  if(cache.has(path))return cache.get(path).exports;
  const module={exports:{}};cache.set(path,module);
  const source=ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.React}}).outputText;
  const require=name=>{
    if(stubs[name])return stubs[name];
    const target=name.startsWith('@/')?resolve(root,'src',name.slice(2)):resolve(dirname(path),name);
    return load(existsSync(target+'.ts')?target+'.ts':target+'.tsx');
  };
  vm.runInNewContext(source,{module,exports:module.exports,require,React,URL,console},{filename:path});
  return module.exports;
}
const {softwareExperiences,serviceExperienceTargets,experienceInquiry}=load(resolve(root,'src/content/software-experiences.ts'));
const {services,projects,inquiryLink}=load(resolve(root,'src/content/company.ts'));
const {DevelopmentShowcase}=load(resolve(root,'src/components/DevelopmentShowcase.tsx'));
function all(element,predicate){
  if(!React.isValidElement(element))return [];
  return [...(predicate(element)?[element]:[]),...React.Children.toArray(element.props.children).flatMap(child=>all(child,predicate))];
}
const features=React.Children.toArray(DevelopmentShowcase().props.children).filter(element=>typeof element.type==='function');

test('every software option updates its selected control, details, preview and inquiry context',()=>{
  for(const item of features){
    const feature=item.props.feature;selected=0;
    for(let index=0;index<feature.options.length;index++){
      const before=item.type(item.props);
      all(before,element=>element.type==='button')[index].props.onClick();
      const after=item.type(item.props),option=feature.options[index];
      const buttons=all(after,element=>element.type==='button');
      assert.equal(buttons.filter(button=>button.props['aria-pressed']).length,1);
      assert.equal(buttons[index].props['aria-pressed'],true);
      assert.equal(buttons[index].props['aria-controls'],feature.id+'-detail');
      const detail=all(after,element=>element.props.id===feature.id+'-detail')[0];
      assert.equal(detail.props['aria-live'],'polite');
      assert.ok(renderToStaticMarkup(detail).includes(option.title),feature.id+': '+option.label);
      const links=all(after,element=>element.type==='a');
      assert.equal(links[0].props.href,inquiryLink(experienceInquiry(feature,option)));
      assert.ok(new URL(links[0].props.href).searchParams.get('text').includes(option.label));
      const html=renderToStaticMarkup(after);
      if(option.visual==='business')assert.ok(html.includes('data-business-preview="true"'));
      else assert.ok(html.includes((option.artwork||feature.artwork).src));
      assert.equal(links.some(link=>link.props.href===option.demo),Boolean(option.demo));
    }
  }
});

test('every service reaches a real section and every selectable image exists',()=>{
  const ids=new Set(softwareExperiences.map(feature=>feature.id));ids.add('invitations');
  assert.equal(ids.size,9);
  for(const service of services)assert.ok(ids.has(serviceExperienceTargets[service.id]),service.name);
  for(const feature of softwareExperiences)for(const option of feature.options){
    const artwork=option.artwork||feature.artwork;
    for(const path of [artwork.src,artwork.backup])assert.ok(existsSync(resolve(root,'public',path.slice(1).split('?')[0])),path);
    if(option.demo)assert.ok(projects.some(project=>project.demo===option.demo),'Demo must belong to an existing verified project');
  }
});

test('restaurant, pharmacy and retail keep their distinct evidence and demo availability',()=>{
  const pos=softwareExperiences.find(feature=>feature.id==='pos-systems');
  const [restaurant,pharmacy,retail]=pos.options;
  assert.equal(restaurant.artwork.src,projects.find(project=>project.id==='elite').image);
  assert.equal(pharmacy.artwork.src,projects.find(project=>project.id==='pharmacy').image);
  assert.equal(pharmacy.demo,undefined);assert.equal(retail.demo,undefined);
  assert.equal(retail.artwork,undefined);assert.ok(retail.description.includes('not a completed retail client project'));
  assert.equal(projects.length,7);
});
