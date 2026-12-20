SCENES.ucboyut=(s,si,d,id,chipH,chipR)=>{
  const start=T(s,s.shapeAt??0), titleAt=T(s,s.titleAt??s.shapeAt??0);
  d.innerHTML=(s.chip?chipH:'')+`<div class="abs c big" id="${id('title')}" style="top:${s.top??1140}px;font-size:100px;white-space:nowrap;color:var(--fg)">${s.title||''}</div>`;
  const title=$(id('title'));
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  renderer.setPixelRatio(1);
  renderer.setSize(1080,1920);
  d.prepend(renderer.domElement);

  // Resolve CSS variables in the scene before sampling the sRGB channels.
  const swatch=document.createElement('canvas');
  swatch.width=swatch.height=1;
  d.appendChild(swatch);
  const ctx=swatch.getContext('2d');
  function rgb(css){
    swatch.style.color=css;
    ctx.clearRect(0,0,1,1);
    ctx.fillStyle=getComputedStyle(swatch).color;
    ctx.fillRect(0,0,1,1);
    const [r,g,b]=ctx.getImageData(0,0,1,1).data;
    return new THREE.Color().setRGB(r/255,g/255,b/255,THREE.SRGBColorSpace);
  }
  const base=rgb(s.color||tok('a')), accent=rgb(s.color2||tok('b')), light=rgb(tok('fg'));
  swatch.remove();

  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(42,1080/1920,.1,30);
  camera.setViewOffset(1080,1920,0,210,1080,1920);
  const model=new THREE.Group();
  scene.add(model);
  const key=new THREE.DirectionalLight(light,2.6), rim=new THREE.DirectionalLight(accent,3);
  key.position.set(-3,5,4);
  rim.position.set(4,1,-2);
  scene.add(new THREE.AmbientLight(light,1.1),key,rim);

  // Each shape fits a unit sphere. Sample the same triangles that get lit.
  const side=2/Math.sqrt(3);
  const geo=s.shape==='kup'?new THREE.BoxGeometry(side,side,side):
    s.shape==='halka'?new THREE.TorusGeometry(.7,.3,8,28):new THREE.IcosahedronGeometry(1,0);
  const shell=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
    color:base,flatShading:true,roughness:.65,transparent:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1
  }));
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(geo,5),
    new THREE.LineBasicMaterial({color:accent,transparent:true}));
  edges.renderOrder=1;
  model.add(shell,edges);

  const count=1800, cloud=new THREE.BufferGeometry();
  const pos=new THREE.BufferAttribute(new Float32Array(count*3),3);
  cloud.setAttribute('position',pos);
  const dots=new THREE.Points(cloud,new THREE.PointsMaterial({
    color:accent,size:.016,transparent:true,depthWrite:false
  }));
  dots.frustumCulled=false;
  dots.renderOrder=2;
  model.add(dots);
  const vertices=geo.attributes.position, faces=(geo.index||vertices).count/3;
  const vertex=i=>new THREE.Vector3().fromBufferAttribute(vertices,geo.index?geo.index.getX(i):i);
  const seeds=Array.from({length:count},(_,i)=>{
    const n=i*8, f=3*Math.floor(hs(n)*faces);
    const u=Math.sqrt(hs(n+1)), v=hs(n+2);
    const target=vertex(f).multiplyScalar(1-u)
      .addScaledVector(vertex(f+1),u*(1-v)).addScaledVector(vertex(f+2),u*v);
    return {target,angle:hs(n+3)*2*Math.PI,radius:1.44*Math.sqrt(hs(n+4)),
      z:hs(n+5)-.5,delay:.38*hs(n+6),speed:.2+.35*hs(n+7)};
  });

  R.push(t=>{
    if(s.chip)chipR(t);
    rise(title,t,titleAt,.42,48);
    const age=t-s.t0, beat=t-start, solid=p(beat,1.48,.55);
    const dive=eo(p(beat,.35,2.2)), orbit=.21*Math.sin(age*.7);
    const distance=9.4-1.92*dive+.25*Math.sin(age*1.35);
    camera.position.set(distance*Math.sin(orbit),.65*Math.sin(age*.86),distance*Math.cos(orbit));
    camera.lookAt(0,0,0);
    model.rotation.set(.37+.26*Math.sin(age*.91),.45*Math.sin(age*.83)+.24,age*.31);
    shell.visible=edges.visible=solid>0;
    shell.material.opacity=solid;
    edges.material.opacity=.94*p(beat,1.65,.48);
    dots.material.opacity=.85*(1-solid);
    dots.visible=solid<1;
    if(dots.visible){
      for(let i=0;i<count;i++){
        const {target,angle,radius,z,delay,speed}=seeds[i];
        const k=p(beat,delay,1.08), mix=k*k*(3-2*k);
        const a=angle+age*speed+1.3*mix, r=radius*(1-mix);
        pos.setXYZ(i,r*Math.cos(a)+mix*target.x,r*.72*Math.sin(a)+mix*target.y,
          z*(1-mix)+mix*target.z);
      }
      pos.needsUpdate=true;
    }
    renderer.render(scene,camera);
  });
};
FIT.ucboyut=(s,q,tag)=>{
  fitC(q('title'),tag+'.title');
  if(s.chip){
    const chip=q('h').firstElementChild;
    shrink(chip,()=>chip.offsetWidth<=1000,tag+'.chip');
    if(parseFloat(chip.style.fontSize)<28){
      chip.style.fontSize='28px';
      if(!FIT_WARN.includes(tag+'.chip'))FIT_WARN.push(tag+'.chip');
    }
  }
};
