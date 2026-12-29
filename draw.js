(function(){
  var INK='#111827',A='#F3F4F6',B='#E5E7EB',C='#9CA3AF',n;
  function P(d,f,w){return '<path style="--i:'+(n++)+'" pathLength="1" d="'+d+'" fill="'+(f||'none')+'" stroke="'+INK+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"/>';}
  function R(x,y,w,h,f,s){return P('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'z',f,s);}
  function man(x){return P('M'+x+' 340v-20M'+x+' 340l-5-20M'+x+' 340l5-20M'+x+' 320v-16','none',1.6)+P('M'+(x-4)+' 298a4 4 0 1 0 8 0a4 4 0 1 0-8 0',INK,1);}
  var S={
    house:function(){var g=R(150,170,300,170,A)+P('M120 172L300 78L480 172z',C);for(var i=0;i<3;i++)g+=R(176+i*76,200,48,64,B);g+=P('M200 200v64M176 232h48','none',1.5)+R(396,236,44,104,INK);return g;},
    tower:function(){var g=R(150,286,300,54,B)+R(230,40,140,246,A);for(var r=1;r<10;r++)g+=P('M230 '+(40+r*24.6)+'h140','none',1.4);for(var c=1;c<4;c++)g+=P('M'+(230+c*35)+' 40v246','none',1.2);for(var b=0;b<3;b++)g+=R(230,64.6+b*98.4,140,24.6,C);return g+P('M270 40V18h60v22','none');},
    pavilion:function(){var g=R(90,150,420,16,INK)+R(104,132,392,18,C)+R(176,166,248,174,B);for(var i=1;i<6;i++)g+=P('M'+(176+i*41.3)+' 166v174','none',1.3);[112,150,442,480].forEach(function(x){g+=R(x,166,8,174,INK);});return g+R(262,280,76,60,A);},
    barrel:function(){var g=R(90,140,420,34,C)+R(90,174,420,166,A);for(var i=0;i<5;i++){var x=108+i*78;g+=P('M'+x+' 340V252a30 30 0 0 1 60 0V340',B);}return g;},
    terrace:function(){var g='';[[80,280,440],[130,220,340],[180,160,240],[230,100,140]].forEach(function(s,i){g+=R(s[0],s[1],s[2],60,i%2?B:A);for(var k=0;k<Math.floor(s[2]/70);k++)g+=R(s[0]+22+k*70,s[1]+18,36,30,i%2?A:B,1.6);g+=R(s[0]-6,s[1]-12,s[2]+12,12,C);});return g;},
    saw:function(){var g=R(90,236,420,104,A);for(var i=0;i<4;i++){var x=90+i*105;g+=P('M'+x+' 236V150L'+(x+105)+' 236z',B)+P('M'+x+' 160V230',C,8);}return g+R(120,270,70,70,INK)+R(220,270,90,36,B)+R(350,270,120,36,B);}
  };
  function art(t,anim){n=0;return '<svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elevation drawing"><g class="'+(anim?'draw':'')+'">'+P('M0 340H600','none',3)+S[t]()+man(548)+'</g></svg>';}
  [].forEach.call(document.querySelectorAll('[data-shape]'),function(el){el.innerHTML=art(el.dataset.shape,el.hasAttribute('data-anim'));});
})();
