(()=>{var rp=Object.defineProperty;var ap=(n,t,e)=>t in n?rp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ee=(n,t,e)=>ap(n,typeof t!="symbol"?t+"":t,e);function op(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function lp(n,t,e,i,s){let r={move:n,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),i!==null&&(r.comment=i),r}function cp(...n){let[t,...e]=n,i=t;for(let s of e)s!==null&&(i.variations=[s,...s.variations],s.variations=[],i=s);return t}function hp(n,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let i=e.variations[0];if(!i){e.comment=t.marker.comment;break}e=i}}return{headers:n,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function up(n,t){function e(){this.constructor=n}e.prototype=t.prototype,n.prototype=new e}function Ns(n,t,e,i){var s=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Ns.prototype),s.expected=t,s.found=e,s.location=i,s.name="SyntaxError",s}up(Ns,Error);function Ic(n,t,e){return e=e||" ",n.length>t?n:(t-=n.length,e+=e.repeat(t),n+e.slice(0,t))}Ns.prototype.format=function(n){var t="Error: "+this.message;if(this.location){var e=null,i;for(i=0;i<n.length;i++)if(n[i].source===this.location.source){e=n[i].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(e){var o=this.location.end,l=Ic("",r.line.toString().length," "),c=e[s.line-1],u=s.line===o.line?o.column:c.length+1,d=u-s.column||1;t+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Ic("",s.column-1," ")+Ic("",d,"^")}else t+=`
 at `+a}return t};Ns.buildMessage=function(n,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function i(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+i(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+i(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+i(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+i(u)})}function a(c){return e[c.type](c)}function o(c){var u=c.map(a),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(n)+" but "+l(t)+" found."};function fp(n,t){t=t!==void 0?t:{};var e={},i=t.grammarSource,s={pgn:Is},r=Is,a="[",o='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",g="$",x="{",m="}",p=";",v="(",T=")",M="1-0",A="0-1",y="1/2-1/2",_="*",b=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,U=/^[.]/,H=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,W=/^[!?]/,K=/^[^}]/,et=/^[^\r\n]/,Y=/^[ \t\r\n]/,G=ei("tag pair"),X=Kt("[",!1),it=Kt('"',!1),yt=Kt("]",!1),wt=ei("tag name"),$t=Ie([["a","z"],["A","Z"]],!1,!1),st=ei("tag value"),vt=Ie(['"'],!0,!1),At=ei("move number"),Dt=Ie([["0","9"]],!1,!1),Mt=Kt(".",!1),Gt=Ie(["."],!1,!1),Pe=ei("standard algebraic notation"),Ft=Kt("O-O-O",!1),le=Kt("O-O",!1),_e=Kt("0-0-0",!1),Jt=Kt("0-0",!1),Fe=Ie([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),we=Ie(["+","#"],!1,!1),xi=ei("suffix annotation"),de=Ie(["!","?"],!1,!1),Ti=ei("NAG"),ke=Kt("$",!1),ui=ei("brace comment"),vi=Kt("{",!1),fi=Ie(["}"],!0,!1),B=Kt("}",!1),yi=ei("rest of line comment"),xe=Kt(";",!1),pe=Ie(["\r",`
`],!0,!1),mt=ei("variation"),Ne=Kt("(",!1),Ot=Kt(")",!1),Vt=ei("game termination marker"),R=Kt("1-0",!1),S=Kt("0-1",!1),q=Kt("1/2-1/2",!1),ot=Kt("*",!1),rt=ei("whitespace"),ft=Ie([" ","	","\r",`
`],!1,!1),gt=function(E,L){return hp(E,L)},j=function(E){return Object.fromEntries(E)},tt=function(E,L){return[E,L]},dt=function(E,L){return{root:E,marker:L}},Et=function(E,L){return cp(op(E),...L.flat())},I=function(E,L,F,J,nt){return lp(E,L,F,J,nt)},Q=function(E){return E},lt=function(E){return E.replace(/[\r\n]+/g," ")},ct=function(E){return E.trim()},_t=function(E){return E},xt=function(E,L){return{result:E,comment:L}},k=t.peg$currPos|0,at=[{line:1,column:1}],Ut=k,Rt=t.peg$maxFailExpected||[],$=t.peg$silentFails|0,Wt;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function Kt(E,L){return{type:"literal",text:E,ignoreCase:L}}function Ie(E,L,F){return{type:"class",parts:E,inverted:L,ignoreCase:F}}function Wa(){return{type:"end"}}function ei(E){return{type:"other",description:E}}function qa(E){var L=at[E],F;if(L)return L;if(E>=at.length)F=at.length-1;else for(F=E;!at[--F];);for(L=at[F],L={line:L.line,column:L.column};F<E;)n.charCodeAt(F)===10?(L.line++,L.column=1):L.column++,F++;return at[E]=L,L}function wr(E,L,F){var J=qa(E),nt=qa(L),pt={source:i,start:{offset:E,line:J.line,column:J.column},end:{offset:L,line:nt.line,column:nt.column}};return pt}function Lt(E){k<Ut||(k>Ut&&(Ut=k,Rt=[]),Rt.push(E))}function gn(E,L,F){return new Ns(Ns.buildMessage(E,L),E,L,F)}function Is(){var E,L,F;return E=k,L=Xa(),F=Ya(),E=gt(L,F),E}function Xa(){var E,L,F;for(E=k,L=[],F=Er();F!==e;)L.push(F),F=Er();return F=V(),E=j(L),E}function Er(){var E,L,F,J,nt,pt,Nt;return $++,E=k,V(),n.charCodeAt(k)===91?(L=a,k++):(L=e,$===0&&Lt(X)),L!==e?(V(),F=Ls(),F!==e?(V(),n.charCodeAt(k)===34?(J=o,k++):(J=e,$===0&&Lt(it)),J!==e?(nt=$a(),n.charCodeAt(k)===34?(pt=o,k++):(pt=e,$===0&&Lt(it)),pt!==e?(V(),n.charCodeAt(k)===93?(Nt=l,k++):(Nt=e,$===0&&Lt(yt)),Nt!==e?E=tt(F,nt):(k=E,E=e)):(k=E,E=e)):(k=E,E=e)):(k=E,E=e)):(k=E,E=e),$--,E===e&&$===0&&Lt(G),E}function Ls(){var E,L,F;if($++,E=k,L=[],F=n.charAt(k),b.test(F)?k++:(F=e,$===0&&Lt($t)),F!==e)for(;F!==e;)L.push(F),F=n.charAt(k),b.test(F)?k++:(F=e,$===0&&Lt($t));else L=e;return L!==e?E=n.substring(E,k):E=L,$--,E===e&&(L=e,$===0&&Lt(wt)),E}function $a(){var E,L,F;for($++,E=k,L=[],F=n.charAt(k),P.test(F)?k++:(F=e,$===0&&Lt(vt));F!==e;)L.push(F),F=n.charAt(k),P.test(F)?k++:(F=e,$===0&&Lt(vt));return E=n.substring(E,k),$--,L=e,$===0&&Lt(st),E}function Ya(){var E,L,F;return E=k,L=Fn(),V(),F=Z(),F===e&&(F=null),V(),E=dt(L,F),E}function Fn(){var E,L,F,J;for(E=k,L=Tr(),L===e&&(L=null),F=[],J=Za();J!==e;)F.push(J),J=Za();return E=Et(L,F),E}function Za(){var E,L,F,J,nt,pt,Nt,Yt;if(E=k,V(),Ka(),V(),L=Ja(),L!==e){for(F=Pc(),F===e&&(F=null),J=[],nt=Qa();nt!==e;)J.push(nt),nt=Qa();for(nt=V(),pt=Tr(),pt===e&&(pt=null),Nt=[],Yt=D();Yt!==e;)Nt.push(Yt),Yt=D();E=I(L,F,J,pt,Nt)}else k=E,E=e;return E}function Ka(){var E,L,F,J,nt,pt;for($++,E=k,L=[],F=n.charAt(k),C.test(F)?k++:(F=e,$===0&&Lt(Dt));F!==e;)L.push(F),F=n.charAt(k),C.test(F)?k++:(F=e,$===0&&Lt(Dt));if(n.charCodeAt(k)===46?(F=c,k++):(F=e,$===0&&Lt(Mt)),F!==e){for(J=V(),nt=[],pt=n.charAt(k),U.test(pt)?k++:(pt=e,$===0&&Lt(Gt));pt!==e;)nt.push(pt),pt=n.charAt(k),U.test(pt)?k++:(pt=e,$===0&&Lt(Gt));L=[L,F,J,nt],E=L}else k=E,E=e;return $--,E===e&&(L=e,$===0&&Lt(At)),E}function Ja(){var E,L,F,J,nt,pt;if($++,E=k,L=k,n.substr(k,5)===u?(F=u,k+=5):(F=e,$===0&&Lt(Ft)),F===e&&(n.substr(k,3)===d?(F=d,k+=3):(F=e,$===0&&Lt(le)),F===e&&(n.substr(k,5)===h?(F=h,k+=5):(F=e,$===0&&Lt(_e)),F===e&&(n.substr(k,3)===f?(F=f,k+=3):(F=e,$===0&&Lt(Jt)),F===e))))if(F=k,J=n.charAt(k),b.test(J)?k++:(J=e,$===0&&Lt($t)),J!==e){if(nt=[],pt=n.charAt(k),H.test(pt)?k++:(pt=e,$===0&&Lt(Fe)),pt!==e)for(;pt!==e;)nt.push(pt),pt=n.charAt(k),H.test(pt)?k++:(pt=e,$===0&&Lt(Fe));else nt=e;nt!==e?(J=[J,nt],F=J):(k=F,F=e)}else k=F,F=e;return F!==e?(J=n.charAt(k),N.test(J)?k++:(J=e,$===0&&Lt(we)),J===e&&(J=null),F=[F,J],L=F):(k=L,L=e),L!==e?E=n.substring(E,k):E=L,$--,E===e&&(L=e,$===0&&Lt(Pe)),E}function Pc(){var E,L,F;for($++,E=k,L=[],F=n.charAt(k),W.test(F)?k++:(F=e,$===0&&Lt(de));F!==e;)L.push(F),L.length>=2?F=e:(F=n.charAt(k),W.test(F)?k++:(F=e,$===0&&Lt(de)));return L.length<1?(k=E,E=e):E=L,$--,E===e&&(L=e,$===0&&Lt(xi)),E}function Qa(){var E,L,F,J,nt;if($++,E=k,V(),n.charCodeAt(k)===36?(L=g,k++):(L=e,$===0&&Lt(ke)),L!==e){if(F=k,J=[],nt=n.charAt(k),C.test(nt)?k++:(nt=e,$===0&&Lt(Dt)),nt!==e)for(;nt!==e;)J.push(nt),nt=n.charAt(k),C.test(nt)?k++:(nt=e,$===0&&Lt(Dt));else J=e;J!==e?F=n.substring(F,k):F=J,F!==e?E=Q(F):(k=E,E=e)}else k=E,E=e;return $--,E===e&&$===0&&Lt(Ti),E}function Tr(){var E;return E=ja(),E===e&&(E=w()),E}function ja(){var E,L,F,J,nt;if($++,E=k,n.charCodeAt(k)===123?(L=x,k++):(L=e,$===0&&Lt(vi)),L!==e){for(F=k,J=[],nt=n.charAt(k),K.test(nt)?k++:(nt=e,$===0&&Lt(fi));nt!==e;)J.push(nt),nt=n.charAt(k),K.test(nt)?k++:(nt=e,$===0&&Lt(fi));F=n.substring(F,k),n.charCodeAt(k)===125?(J=m,k++):(J=e,$===0&&Lt(B)),J!==e?E=lt(F):(k=E,E=e)}else k=E,E=e;return $--,E===e&&(L=e,$===0&&Lt(ui)),E}function w(){var E,L,F,J,nt;if($++,E=k,n.charCodeAt(k)===59?(L=p,k++):(L=e,$===0&&Lt(xe)),L!==e){for(F=k,J=[],nt=n.charAt(k),et.test(nt)?k++:(nt=e,$===0&&Lt(pe));nt!==e;)J.push(nt),nt=n.charAt(k),et.test(nt)?k++:(nt=e,$===0&&Lt(pe));F=n.substring(F,k),E=ct(F)}else k=E,E=e;return $--,E===e&&(L=e,$===0&&Lt(yi)),E}function D(){var E,L,F,J;return $++,E=k,V(),n.charCodeAt(k)===40?(L=v,k++):(L=e,$===0&&Lt(Ne)),L!==e?(F=Fn(),F!==e?(V(),n.charCodeAt(k)===41?(J=T,k++):(J=e,$===0&&Lt(Ot)),J!==e?E=_t(F):(k=E,E=e)):(k=E,E=e)):(k=E,E=e),$--,E===e&&$===0&&Lt(mt),E}function Z(){var E,L,F;return $++,E=k,n.substr(k,3)===M?(L=M,k+=3):(L=e,$===0&&Lt(R)),L===e&&(n.substr(k,3)===A?(L=A,k+=3):(L=e,$===0&&Lt(S)),L===e&&(n.substr(k,7)===y?(L=y,k+=7):(L=e,$===0&&Lt(q)),L===e&&(n.charCodeAt(k)===42?(L=_,k++):(L=e,$===0&&Lt(ot))))),L!==e?(V(),F=Tr(),F===e&&(F=null),E=xt(L,F)):(k=E,E=e),$--,E===e&&(L=e,$===0&&Lt(Vt)),E}function V(){var E,L;for($++,E=[],L=n.charAt(k),Y.test(L)?k++:(L=e,$===0&&Lt(ft));L!==e;)E.push(L),L=n.charAt(k),Y.test(L)?k++:(L=e,$===0&&Lt(ft));return $--,L=e,$===0&&Lt(rt),E}if(Wt=r(),t.peg$library)return{peg$result:Wt,peg$currPos:k,peg$FAILED:e,peg$maxFailExpected:Rt,peg$maxFailPos:Ut};if(Wt!==e&&k===n.length)return Wt;throw Wt!==e&&k<n.length&&Lt(Wa()),gn(Rt,Ut<n.length?n.charAt(Ut):null,Ut<n.length?wr(Ut,Ut+1):wr(Ut,Ut))}var io=0xffffffffffffffffn;function Lc(n,t){return(n<<t|n>>64n-t)&0xffffffffffffffffn}function bu(n,t){return n*t&io}function dp(n){return function(){let t=BigInt(n&io),e=BigInt(n>>64n&io),i=bu(Lc(bu(t,5n),7n),9n);return e^=t,t=(Lc(t,24n)^e^e<<16n)&io,e=Lc(e,37n),n=e<<64n|t,i}}var so=dp(0xa187eb39cdcaed8f31c4b365b102e01en),pp=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>so()))),mp=Array.from({length:8},()=>so()),gp=Array.from({length:16},()=>so()),Dc=so(),si="w",Ai="b",Oe="p",Bc="n",no="b",Rr="r",kn="q",Ve="k",Nc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Ds=class{constructor(t,e){Ee(this,"color");Ee(this,"from");Ee(this,"to");Ee(this,"piece");Ee(this,"captured");Ee(this,"promotion");Ee(this,"flags");Ee(this,"san");Ee(this,"lan");Ee(this,"before");Ee(this,"after");let{color:i,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=e,u=$e(r),d=$e(a);this.color=i,this.piece=s,this.from=u,this.to=d,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=u+d,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let h in qt)qt[h]&o&&(this.flags+=ls[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(ls.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ls.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ls.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ls.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ls.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ls.BIG_PAWN)>-1}},Ke=-1,ls={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var qt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},zc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},_p={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},xp={...zc,..._p},kt={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Uc={b:[16,32,17,15],w:[-16,-32,-17,-15]},wu={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},vp=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],yp=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Mp={p:1,n:2,b:4,r:8,q:16,k:32},Sp="pnbrqkPNBRQK",Eu=[Bc,no,Rr,kn],bp=7,wp=6,Ep=1,Tp=0,eo={[Ve]:qt.KSIDE_CASTLE,[kn]:qt.QSIDE_CASTLE},Bn={w:[{square:kt.a1,flag:qt.QSIDE_CASTLE},{square:kt.h1,flag:qt.KSIDE_CASTLE}],b:[{square:kt.a8,flag:qt.QSIDE_CASTLE},{square:kt.h8,flag:qt.KSIDE_CASTLE}]},Ap={b:Ep,w:wp},Fc="--";function cs(n){return n>>4}function Cr(n){return n&15}function Au(n){return"0123456789".indexOf(n)!==-1}function $e(n){let t=Cr(n),e=cs(n);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function Ar(n){return n===si?Ai:si}function Rp(n){let t=n.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let i=parseInt(t[4],10);if(isNaN(i)||i<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(Au(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((t[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Cp(n,t){let e=n.from,i=n.to,s=n.piece,r=0,a=0,o=0;for(let l=0,c=t.length;l<c;l++){let u=t[l].from,d=t[l].to,h=t[l].piece;s===h&&e!==u&&i===d&&(r++,cs(e)===cs(u)&&a++,Cr(e)===Cr(u)&&o++)}return r>0?a>0&&o>0?$e(e):o>0?$e(e).charAt(1):$e(e).charAt(0):""}function zn(n,t,e,i,s,r=void 0,a=qt.NORMAL){let o=cs(i);if(s===Oe&&(o===bp||o===Tp))for(let l=0;l<Eu.length;l++){let c=Eu[l];n.push({color:t,from:e,to:i,piece:s,captured:r,promotion:c,flags:a|qt.PROMOTION})}else n.push({color:t,from:e,to:i,piece:s,captured:r,flags:a})}function Tu(n){let t=n.charAt(0);return t>="a"&&t<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:Oe:(t=t.toLowerCase(),t==="o"?Ve:t)}function Oc(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Hn=class{constructor(t=Nc,{skipValidation:e=!1}={}){Ee(this,"_board",new Array(128));Ee(this,"_turn",si);Ee(this,"_header",{});Ee(this,"_kings",{w:Ke,b:Ke});Ee(this,"_epSquare",-1);Ee(this,"_halfMoves",0);Ee(this,"_moveNumber",0);Ee(this,"_history",[]);Ee(this,"_comments",{});Ee(this,"_castling",{w:0,b:0});Ee(this,"_hash",0n);Ee(this,"_positionCount",new Map);this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:Ke,b:Ke},this._turn=si,this._castling={w:0,b:0},this._epSquare=Ke,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...xp},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:i=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];t=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:o,error:l}=Rp(t);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:i});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(Au(l))a+=parseInt(l,10);else{let c=l<"a"?si:Ai;this._put({type:l.toLowerCase(),color:c},$e(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=qt.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=qt.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=qt.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=qt.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Ke:kt[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,i="";for(let a=kt.a8;a<=kt.h1;a++){if(this._board[a]){e>0&&(i+=e,e=0);let{color:o,type:l}=this._board[a];i+=o===si?l.toUpperCase():l.toLowerCase()}else e++;a+1&136&&(e>0&&(i+=e),a!==kt.h1&&(i+="/"),e=0,a+=8)}let s="";this._castling[si]&qt.KSIDE_CASTLE&&(s+="K"),this._castling[si]&qt.QSIDE_CASTLE&&(s+="Q"),this._castling[Ai]&qt.KSIDE_CASTLE&&(s+="k"),this._castling[Ai]&qt.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Ke)if(t)r=$e(this._epSquare);else{let a=this._epSquare+(this._turn===si?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Oe){this._makeMove({color:c,from:l,to:this._epSquare,piece:Oe,captured:Oe,flags:qt.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=$e(this._epSquare);break}}}}return[i,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:i}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[i];return pp[s][r][t]}_epKey(){return this._epSquare===Ke?0n:mp[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return gp[t]}_computeHash(){let t=0n;for(let e=kt.a8;e<=kt.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=Dc),t}_updateSetup(t){this._history.length>0||(t!==Nc?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Nc)}get(t){return this._board[kt[t]]}findPiece(t){let e=[];for(let i=kt.a8;i<=kt.h1;i++){if(i&136){i+=7;continue}!this._board[i]||this._board[i]?.color!==t.color||this._board[i].color===t.color&&this._board[i].type===t.type&&e.push($e(i))}return e}put({type:t,color:e},i){return this._put({type:t,color:e},i)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},i){if(Sp.indexOf(t.toLowerCase())===-1||!(i in kt))return!1;let s=kt[i];if(t==Ve&&!(this._kings[e]==Ke||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===Ve&&(this._kings[r.color]=Ke),this._set(s,{type:t,color:e}),t===Ve&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(kt[t]),e&&e.type===Ve&&(this._kings[e.color]=Ke),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[kt.e1]?.type===Ve&&this._board[kt.e1]?.color===si,e=this._board[kt.e8]?.type===Ve&&this._board[kt.e8]?.color===Ai;(!t||this._board[kt.a1]?.type!==Rr||this._board[kt.a1]?.color!==si)&&(this._castling.w&=-65),(!t||this._board[kt.h1]?.type!==Rr||this._board[kt.h1]?.color!==si)&&(this._castling.w&=-33),(!e||this._board[kt.a8]?.type!==Rr||this._board[kt.a8]?.color!==Ai)&&(this._castling.b&=-65),(!e||this._board[kt.h8]?.type!==Rr||this._board[kt.h8]?.color!==Ai)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Ke)return;let t=this._epSquare+(this._turn===si?-16:16),e=this._epSquare+(this._turn===si?16:-16),i=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==Ar(this._turn)||this._board[e]?.type!==Oe){this._hash^=this._epKey(),this._epSquare=Ke;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Oe;i.some(s)||(this._hash^=this._epKey(),this._epSquare=Ke)}_attacked(t,e,i){let s=[];for(let r=kt.a8;r<=kt.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let a=this._board[r],o=r-e;if(o===0)continue;let l=o+119;if(vp[l]&Mp[a.type]){if(a.type===Oe){if(o>0&&a.color===si||o<=0&&a.color===Ai)if(i)s.push($e(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(i){s.push($e(r));continue}else return!0;let c=yp[l],u=r+c,d=!1;for(;u!==e;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(i){s.push($e(r));continue}else return!0}}return i?s:!1}attackers(t,e){return e?this._attacked(e,kt[t],!0):this._attacked(this._turn,kt[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(Ar(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,kt[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],i=0,s=0;for(let r=kt.a8;r<=kt.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(t[a.type]=a.type in t?t[a.type]+1:1,a.type===no&&e.push(s),i++)}if(i===2)return!0;if(i===3&&(t[no]===1||t[Bc]===1))return!0;if(i===t[no]+2){let r=0,a=e.length;for(let o=0;o<a;o++)r+=e[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:i=void 0}={}){let s=this._moves({square:e,piece:i});return t?s.map(r=>new Ds(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:i=void 0}={}){let s=i?i.toLowerCase():void 0,r=e?.toLowerCase(),a=[],o=this._turn,l=Ar(o),c=kt.a8,u=kt.h1,d=!1;if(s)if(s in kt)c=u=kt[s],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:g}=this._board[f],x;if(g===Oe){if(r&&r!==g)continue;x=f+Uc[o][0],this._board[x]||(zn(a,o,f,x,Oe),x=f+Uc[o][1],Ap[o]===cs(f)&&!this._board[x]&&zn(a,o,f,x,Oe,void 0,qt.BIG_PAWN));for(let m=2;m<4;m++)x=f+Uc[o][m],!(x&136)&&(this._board[x]?.color===l?zn(a,o,f,x,Oe,this._board[x].type,qt.CAPTURE):x===this._epSquare&&zn(a,o,f,x,Oe,Oe,qt.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=wu[g].length;m<p;m++){let v=wu[g][m];for(x=f;x+=v,!(x&136);){if(!this._board[x])zn(a,o,f,x,g);else{if(this._board[x].color===o)break;zn(a,o,f,x,g,this._board[x].type,qt.CAPTURE);break}if(g===Bc||g===Ve)break}}}}if((r===void 0||r===Ve)&&(!d||u===this._kings[o])){if(this._castling[o]&qt.KSIDE_CASTLE){let f=this._kings[o],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&zn(a,o,this._kings[o],g,Ve,void 0,qt.KSIDE_CASTLE)}if(this._castling[o]&qt.QSIDE_CASTLE){let f=this._kings[o],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&zn(a,o,this._kings[o],g,Ve,void 0,qt.QSIDE_CASTLE)}}if(!t||this._kings[o]===-1)return a;let h=[];for(let f=0,g=a.length;f<g;f++)this._makeMove(a[f]),this._isKingAttacked(o)||h.push(a[f]),this._undoMove();return h}move(t,{strict:e=!1}={}){let i=null;if(typeof t=="string")i=this._moveFromSan(t,e);else if(t===null)i=this._moveFromSan(Fc,e);else if(typeof t=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(t.from===$e(r[a].from)&&t.to===$e(r[a].to)&&(!("promotion"in r[a])||t.promotion===r[a].promotion)){i=r[a];break}}if(!i)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&i.flags&qt.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new Ds(this,i);return this._makeMove(i),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,i=Ar(e);if(this._push(t),t.flags&qt.NULL_MOVE){e===Ai&&this._moveNumber++,this._halfMoves++,this._turn=i,this._epSquare=Ke;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&qt.EP_CAPTURE&&(this._turn===Ai?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===Ve){if(this._kings[e]=t.to,t.flags&qt.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&qt.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=Bn[e].length;s<r;s++)if(t.from===Bn[e][s].square&&this._castling[e]&Bn[e][s].flag){this._castling[e]^=Bn[e][s].flag;break}}if(this._castling[i]){for(let s=0,r=Bn[i].length;s<r;s++)if(t.to===Bn[i][s].square&&this._castling[i]&Bn[i][s].flag){this._castling[i]^=Bn[i][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&qt.BIG_PAWN){let s;e===Ai?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===Oe&&this._board[t.to-1]?.color===i||!(t.to+1&136)&&this._board[t.to+1]?.type===Oe&&this._board[t.to+1]?.color===i?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Ke}else this._epSquare=Ke;t.piece===Oe?this._halfMoves=0:t.flags&(qt.CAPTURE|qt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===Ai&&this._moveNumber++,this._turn=i,this._hash^=Dc}undo(){let t=this._hash,e=this._undoMove();if(e){let i=new Ds(this,e);return this._decPositionCount(t),i}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Dc;let i=this._turn,s=Ar(i);if(e.flags&qt.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:i})),e.captured)if(e.flags&qt.EP_CAPTURE){let r;i===Ai?r=e.to-16:r=e.to+16,this._set(r,{type:Oe,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(qt.KSIDE_CASTLE|qt.QSIDE_CASTLE)){let r,a;e.flags&qt.KSIDE_CASTLE?(r=e.to+1,a=e.to-1):(r=e.to-2,a=e.to+1),this._movePiece(a,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let i=[],s=!1;for(let h in this._header)this._header[h]&&i.push(`[${h} "${this._header[h]}"]`+t),s=!0;s&&this._history.length&&i.push(t);let r=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let g=h.length>0?" ":"";h=`${h}${g}{${f}}`}return h},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let h=a.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),e===0)return i.join("")+o.join(" ");let c=function(){return i.length>0&&i[i.length-1]===" "?(i.pop(),!0):!1},u=function(h,f){for(let g of f.split(" "))if(g){if(h+g.length>e){for(;c();)h--;i.push(t),h=0}i.push(g),h+=g.length,i.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<o.length;h++){if(d+o[h].length>e&&o[h].includes("{")){d=u(d,o[h]);continue}d+o[h].length>e&&h!==0?(i[i.length-1]===" "&&i.pop(),i.push(t),d=0):h!==0&&(i.push(" "),d++),i.push(o[h]),d+=o[h].length}return i.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??zc[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=zc[t]||null,!0):!1}getHeaders(){let t={};for(let[e,i]of Object.entries(this._header))i!==null&&(t[e]=i);return t}loadPgn(t,{strict:e=!1,newlineChar:i=`\r?
`}={}){i!==`\r?
`&&(t=t.replace(new RegExp(i,"g"),`
`));let s=fp(t);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!e)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let i="";if(t.flags&qt.KSIDE_CASTLE)i="O-O";else if(t.flags&qt.QSIDE_CASTLE)i="O-O-O";else{if(t.flags&qt.NULL_MOVE)return Fc;if(t.piece!==Oe){let s=Cp(t,e);i+=t.piece.toUpperCase()+s}t.flags&(qt.CAPTURE|qt.EP_CAPTURE)&&(t.piece===Oe&&(i+=$e(t.from)[0]),i+="x"),i+=$e(t.to),t.promotion&&(i+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?i+="#":i+="+"),this._undoMove(),i}_moveFromSan(t,e=!1){let i=Oc(t);if(e||(i==="0-0"?i="O-O":i==="0-0-0"&&(i="O-O-O")),i==Fc)return{color:this._turn,from:0,to:0,piece:"k",flags:qt.NULL_MOVE};let s=Tu(i),r=this._moves({legal:!0,piece:s});for(let h=0,f=r.length;h<f;h++)if(i===Oc(this._moveToSan(r[h],r)))return r[h];if(e)return null;let a,o,l,c,u,d=!1;if(o=i.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],u=o[4],l.length==1&&(d=!0)):(o=i.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],u=o[4],l.length==1&&(d=!0))),s=Tu(i),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let h=0,f=r.length;h<f;h++)if(l){if((!a||a.toLowerCase()==r[h].piece)&&kt[l]==r[h].from&&kt[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(d){let g=$e(r[h].from);if((!a||a.toLowerCase()==r[h].piece)&&kt[c]==r[h].to&&(l==g[0]||l==g[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(i===Oc(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let t=`   +------------------------+
`;for(let e=kt.a8;e<=kt.h1;e++){if(Cr(e)===0&&(t+=" "+"87654321"[cs(e)]+" |"),this._board[e]){let i=this._board[e].type,r=this._board[e].color===si?i.toUpperCase():i.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),i=0,s=this._turn;for(let r=0,a=e.length;r<a;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?i+=this.perft(t-1):i++),this._undoMove();return i}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let i=kt.a8;i<=kt.h1;i++)this._board[i]==null?e.push(null):e.push({square:$e(i),type:this._board[i].type,color:this._board[i].color}),i+1&136&&(t.push(e),e=[],i+=8);return t}squareColor(t){if(t in kt){let e=kt[t];return(cs(e)+Cr(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],i=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?i.push(new Ds(this,s)):i.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return i}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},i=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(i(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),i(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[Ve,kn])e[s]!==void 0&&(e[s]?this._castling[t]|=eo[s]:this._castling[t]&=~eo[s]);this._updateCastlingRights();let i=this.getCastlingRights(t);return(e[Ve]===void 0||e[Ve]===i[Ve])&&(e[kn]===void 0||e[kn]===i[kn])}getCastlingRights(t){return{[Ve]:(this._castling[t]&eo[Ve])!==0,[kn]:(this._castling[t]&eo[kn])!==0}}moveNumber(){return this._moveNumber}};var af=0,vh=1,of=2;var vs=1,lf=2,lr=3,Qn=0,Qe=1,li=2,Rn=0,cr=1,Si=2,yh=3,Mh=4,cf=5;var ys=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,_f=203,Sh=204,bh=205,xf=206,vf=207,yf=208,Mf=209,Sf=210,bf=211,wf=212,Ef=213,Tf=214,Fo=0,Oo=1,Bo=2,Ks=3,zo=4,ko=5,Ho=6,Vo=7,wh=0,Af=1,Rf=2,Ni=0,ua=1,fa=2,da=3,Ms=4,pa=5,ma=6,ga=7;var Eh=300,Cn=301,jn=302,_a=303,xa=304,Js=1e3,sn=1001,Go=1002,Ae=1003,ul=1004;var Th=1005;var Je=1006,Cf=1007;var Pn=1008;var bi=1009,Ah=1010,Rh=1011,hr=1012,fl=1013,Ji=1014,Ui=1015,ze=1016,dl=1017,pl=1018,Ss=1020,Ch=35902,Ph=35899,Ih=1021,Lh=1022,Qi=1023,rn=1026,ln=1027,ml=1028,gl=1029,ts=1030,_l=1031;var xl=1033,va=33776,ya=33777,Ma=33778,Sa=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,El=37496,Tl=37488,Al=37489,ba=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Hl=37820,Vl=37821,Gl=36492,Wl=36494,ql=36495,Xl=36283,$l=36284,wa=36285,Yl=36286;var Fr=2300,Wo=2301,No=2302,hh=2303,uh=2400,fh=2401,dh=2402;var Pf=3200;var Zl=0,If=1,In="",oi="srgb",Or="srgb-linear",Br="linear",oe="srgb";var Uo=7680;var Lf=519,Df=512,Nf=513,Uf=514,Dh=515,Ff=516,Of=517,Nh=518,Uh=519,Fh=35044,Ea=35048;var Oh="300 es",ki=2e3,Qs=2001;function Pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=zr("canvas");return n.style.display="block",n}var Ru={},js=null;function kr(...n){let t="THREE."+n.shift();js?js("log",t,...n):console.log(t,...n)}function zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=zf(n);let t="THREE."+n.shift();if(js)js("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=zf(n);let t="THREE."+n.shift();if(js)js("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in Ru||(Ru[t]=!0,Ht(...n))}function kf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hf={[Fo]:Fo,[Bo]:Ho,[zo]:zo,[Ks]:ko,[Oo]:Oo,[Ho]:Bo,[Vo]:Vo,[ko]:Ks},an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,qo=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Dp(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function Kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Gf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var Tt=Vh,mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var O=Gh,Vc=new O,Cu=new mi,Wh=class Wh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],T=s[4],M=s[7],A=s[2],y=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*T+l*y,r[6]=a*p+o*M+l*_,r[1]=c*x+u*v+d*A,r[4]=c*m+u*T+d*y,r[7]=c*p+u*M+d*_,r[2]=h*x+f*v+g*A,r[5]=h*m+f*T+g*y,r[8]=h*p+f*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var Xt=Wh,Gc=new Xt,Pu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:t,whitePoint:i,transfer:Br,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var jt=Np();function Sn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=zr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sn(e[i]/255)*255):e[i]=Sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Fp=0,qc=new O,gi=class n extends an{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=sn,s=sn,r=Je,a=Pn,o=Qi,l=bi,c=n.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=bs(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=Eh;gi.DEFAULT_ANISOTROPY=1;var qh=class qh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(p+1)/2,y=(u+h)/4,_=(d+x)/4,b=(g+m)/4;return T>M&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=y/i,r=_/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qh.prototype.isVector4=!0;var fe=qh,$o=class extends an{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends $o{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hr=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hl=class hl{constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,i){let s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Vn.crossVectors(i,Ri),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Vn.crossVectors(i,Ri)),Vn.normalize(),ro.crossVectors(Ri,Vn),s[0]=Vn.x,s[4]=ro.x,s[8]=Ri.x,s[1]=Vn.y,s[5]=ro.y,s[9]=Ri.y,s[2]=Vn.z,s[6]=ro.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],T=i[7],M=i[11],A=i[15],y=s[0],_=s[4],b=s[8],P=s[12],C=s[1],U=s[5],H=s[9],N=s[13],W=s[2],K=s[6],et=s[10],Y=s[14],G=s[3],X=s[7],it=s[11],yt=s[15];return r[0]=a*y+o*C+l*W+c*G,r[4]=a*_+o*U+l*K+c*X,r[8]=a*b+o*H+l*et+c*it,r[12]=a*P+o*N+l*Y+c*yt,r[1]=u*y+d*C+h*W+f*G,r[5]=u*_+d*U+h*K+f*X,r[9]=u*b+d*H+h*et+f*it,r[13]=u*P+d*N+h*Y+f*yt,r[2]=g*y+x*C+m*W+p*G,r[6]=g*_+x*U+m*K+p*X,r[10]=g*b+x*H+m*et+p*it,r[14]=g*P+x*N+m*Y+p*yt,r[3]=v*y+T*C+M*W+A*G,r[7]=v*_+T*U+M*K+A*X,r[11]=v*b+T*H+M*et+A*it,r[15]=v*P+T*N+M*Y+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],v=l*f-c*h,T=o*f-c*d,M=o*h-l*d,A=a*f-c*u,y=a*h-l*u,_=a*d-o*u;return e*(x*v-m*T+p*M)-i*(g*v-m*A+p*y)+s*(g*T-x*A+p*_)-r*(g*M-x*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=e*o-i*a,T=e*l-s*a,M=e*c-r*a,A=i*l-s*o,y=i*c-r*o,_=s*c-r*l,b=u*x-d*g,P=u*m-h*g,C=u*p-f*g,U=d*m-h*x,H=d*p-f*x,N=h*p-f*m,W=v*N-T*H+M*U+A*C-y*P+_*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/W;return t[0]=(o*N-l*H+c*U)*K,t[1]=(s*H-i*N-r*U)*K,t[2]=(x*_-m*y+p*A)*K,t[3]=(h*y-d*_-f*A)*K,t[4]=(l*C-a*N-c*P)*K,t[5]=(e*N-s*C+r*P)*K,t[6]=(m*M-g*_-p*T)*K,t[7]=(u*_-h*M+f*T)*K,t[8]=(a*H-o*C+c*b)*K,t[9]=(i*C-e*H-r*b)*K,t[10]=(g*y-x*M+p*v)*K,t[11]=(d*M-u*y-f*v)*K,t[12]=(o*P-a*U-l*b)*K,t[13]=(e*U-i*P+s*b)*K,t[14]=(x*T-g*A-m*v)*K,t[15]=(u*A-d*T+h*v)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,x=a*u,m=a*d,p=o*d,v=l*c,T=l*u,M=l*d,A=i.x,y=i.y,_=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(h+p))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(g+T)*_,s[9]=(m-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,u=1/o,d=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=u,qi.elements[5]*=u,qi.elements[6]*=u,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ki)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ki)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};hl.prototype.isMatrix4=!0;var ne=hl,Fs=new O,qi=new ne,Op=new O(0,0,0),Bp=new O(1,1,1),Vn=new O,ro=new O,Ri=new O,Lu=new ne,Du=new mi,Pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Nu=new O,Os=new mi,_n=new ne,ao=new O,Pr=new O,kp=new O,Hp=new mi,Uu=new O(1,0,0),Fu=new O(0,1,0),Ou=new O(0,0,1),Bu={type:"added"},Vp={type:"removed"},Bs={type:"childadded",child:null},Xc={type:"childremoved",child:null},$c=!0,Yc=!0,_i=class n extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Pi,i=new mi,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Xt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ao.copy(t):ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Pr,ao,this.up):_n.lookAt(ao,Pr,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(_n),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=t}};_i.DEFAULT_UP=new O(0,1,0);var Ki=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=Dp(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zc(a,r,t+1/3),this.g=Zc(a,r,t),this.b=Zc(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return jt.workingToColorSpace(ai.copy(this),t),Math.round(te(ai.r*255,0,255))*65536+Math.round(te(ai.g*255,0,255))*256+Math.round(te(ai.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ai.copy(this),e);let i=ai.r,s=ai.g,r=ai.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=oi){jt.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,s=ai.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(hs),Xi.s===0&&(Xi.h=hs.h),hs.s===0&&(hs.h=Xi.h);let i=Hc(Xi.h,hs.h,e),s=Hc(Xi.s,hs.s,e),r=Hc(Xi.l,hs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new It;It.NAMES=Wf;var ms=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new O,xn=new O,Kc=new O,vn=new O,zs=new O,ks=new O,zu=new O,Jc=new O,Qc=new O,jc=new O,th=new fe,eh=new fe,ih=new fe,Gr=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),xn.subVectors(i,e),Kc.subVectors(t,e);let a=$i.dot($i),o=$i.dot(xn),l=$i.dot(Kc),c=xn.dot(xn),u=xn.dot(Kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return th.setScalar(0),eh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),xn.subVectors(t,e),$i.cross(xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),$i.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,i),ks.subVectors(r,i),Jc.subVectors(t,i);let l=zs.dot(Jc),c=ks.dot(Jc);if(l<=0&&c<=0)return e.copy(i);Qc.subVectors(t,s);let u=zs.dot(Qc),d=ks.dot(Qc);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(zs,a);jc.subVectors(t,r);let f=zs.dot(jc),g=ks.dot(jc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ks,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return zu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(zu,o);let p=1/(m+x+h);return a=x*p,o=h*p,e.copy(i).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),lo.subVectors(this.max,Ir),Hs.subVectors(t.a,Ir),Vs.subVectors(t.b,Ir),Gs.subVectors(t.c,Ir),!nh(Wp,Hs,Vs,Gs,lo)))return!1;Gn.subVectors(Vs,Hs),Wn.subVectors(Gs,Vs),us.subVectors(Hs,Gs);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-us.z,us.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,us.z,0,-us.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-us.y,us.x,0];return nh(e,Hs,Vs,Gs,lo)?(co.crossVectors(Gn,Wn),e=[co.x,co.y,co.z],nh(e,Hs,Vs,Gs,lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yn=[new O,new O,new O,new O,new O,new O,new O,new O],Yi=new O,oo=new on,Hs=new O,Vs=new O,Gs=new O,Gn=new O,Wn=new O,us=new O,Ir=new O,lo=new O,co=new O,fs=new O,Wp=[1,0,0,0,1,0,0,0,1];function nh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=i.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Be=new O,ho=new Tt,qp=0,De=class extends an{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var Wr=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qr=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xp=new on,Lr=new O,sh=new O,bn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(sh)),this.expandByPoint(Lr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$p=0,zi=new ne,rh=new _i,Ws=new O,Ci=new on,Dr=new on,en=new O,uo=new O,fo=new O,be=class n extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,Ci.min),fo.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(uo.addVectors(Ci.min,Dr.min),fo.addVectors(Ci.max,Dr.max),Ci.expandByPoint(uo),Ci.expandByPoint(fo)):(Ci.expandByPoint(Dr.min),Ci.expandByPoint(Dr.max))}Ci.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),en.add(Ws)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let u=new O,d=new O,h=new O,f=new Tt,g=new Tt,x=new Tt,m=new O,p=new O;function v(P,C,U){c[P]=c[C]=c[U]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let H=1/(g.x*x.y-x.x*g.y);isFinite(H)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(H),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(H),o[P].add(m),o[C].add(m),o[U].add(m),l[P].add(p),l[C].add(p),l[U].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let U=T[P],H=U.start,N=U.count;for(let W=H,K=Math.min(t.count,H+N);W<K;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new O,A=new O,y=new O,_=new O;function b(P){y.fromBufferAttribute(s,P),_.copy(y);let C=o[P];M.copy(C),M.sub(y.multiplyScalar(y.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,C);let H=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,H)}for(let P=0,C=i.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,d=new O;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new De(h,u,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ku(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pi=new O,$r=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyMatrix4(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyNormalMatrix(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.transformDirection(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.data.array)}},ah=new O,Yp=new O,Zp=new Xt,Zi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ah.subVectors(i,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,wn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=cr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mn=new O,oh=new O,po=new O,mo=new O,Yr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){oh.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oh).addScaledVector(po,h),f}intersectSphere(t,e){if(t.radius<0)return null;Mn.subVectors(t.center,this.origin);let i=Mn.dot(this.direction),s=Mn.dot(Mn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(l),A=Math.abs(c),y=Math.abs(u),_,b,P,C,U,H,N,W,K,et,Y,G;if(M>=A&&M>=y?(P=l,H=d,K=g,G=p,l>=0?(_=c,b=u,C=h,U=f,N=x,W=m,et=v,Y=T):(_=u,b=c,C=f,U=h,N=m,W=x,et=T,Y=v)):A>=y?(P=c,H=h,K=x,G=v,c>=0?(_=u,b=l,C=f,U=d,N=m,W=g,et=T,Y=p):(_=l,b=u,C=d,U=f,N=g,W=m,et=p,Y=T)):(P=u,H=f,K=m,G=T,u>=0?(_=l,b=c,C=d,U=h,N=g,W=x,et=p,Y=v):(_=c,b=l,C=h,U=d,N=x,W=g,et=v,Y=p)),P===0)return null;let X=_/P,it=b/P,yt=1/P,wt=C-X*H,$t=U-it*H,st=N-X*K,vt=W-it*K,At=et-X*G,Dt=Y-it*G,Mt=At*vt-Dt*st,Gt=wt*Dt-$t*At,Pe=st*$t-vt*wt;if(s){if(Mt<0||Gt<0||Pe<0)return null}else if((Mt<0||Gt<0||Pe<0)&&(Mt>0||Gt>0||Pe>0))return null;let Ft=Mt+Gt+Pe;if(Ft===0)return null;let le=yt*(Mt*H+Gt*K+Pe*G);return(Ft>0?le<0:le>0)?null:this.at(le/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new ne,ds=new Yr,go=new bn,Vu=new O,_o=new O,xo=new O,vo=new O,Gu=new O,Wu=new O,qu=new O,yo=new Tt,Mo=new Tt,So=new Tt,lh=new fe,bo=new fe,Xu=new O,wo=new O,se=class extends _i{constructor(t=new be,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(lh.fromBufferAttribute(a[c],e),o?bo.addScaledVector(lh,d):bo.addScaledVector(lh.sub(i),d))}i.add(bo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(go.containsPoint(ds.origin)===!1&&(ds.intersectSphere(go,Vu)===null||ds.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=T;M<A;M+=3){let y=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Eo(this,p,t,i,c,u,d,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Eo(this,a,t,i,c,u,d,v,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=T;M<A;M+=3){let y=M,_=M+1,b=M+2;s=Eo(this,p,t,i,c,u,d,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,T=m+1,M=m+2;s=Eo(this,a,t,i,c,u,d,v,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jp(n,t,e,i,s,r,a,o){let l;if(t.side===Qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,_o),n.getVertexAttribute("position",l,xo),n.getVertexAttribute("position",c,vo);let u=Jp(n,t,e,i,_o,xo,vo,Xu);if(u){let d=new O;Gr.getBarycoord(Xu,_o,xo,vo,d),s&&(n.getVertexAttribute("uv",o,yo),n.getVertexAttribute("uv",l,Mo),n.getVertexAttribute("uv",c,So),u.uv=new Tt().addScaledVector(yo,d.x).addScaledVector(Mo,d.y).addScaledVector(So,d.z)),r&&(n.getVertexAttribute("uv1",o,yo),n.getVertexAttribute("uv1",l,Mo),n.getVertexAttribute("uv1",c,So),u.uv1=new Tt().addScaledVector(yo,d.x).addScaledVector(Mo,d.y).addScaledVector(So,d.z)),a&&(n.getVertexAttribute("normal",o,Gu),n.getVertexAttribute("normal",l,Wu),n.getVertexAttribute("normal",c,qu),u.normal=new O().addScaledVector(Gu,d.x).addScaledVector(Wu,d.y).addScaledVector(qu,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Gr.getNormal(_o,xo,vo,h.normal),u.face=h,u.barycoord=d}return u}var Xn=class extends gi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ae,u=Ae,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new ne,$u=new ne,To=[],Yu=new on,Qp=new ne,Nr=new se,Ur=new bn,gs=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Yu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Ur.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),$u.multiplyMatrices(i,qs),Nr.matrixWorld=$u,Nr.raycast(t,To);for(let a=0,o=To.length;a<o;a++){let l=To[a];l.instanceId=r,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,ml,Ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new bn,jp=new Tt(.5,.5),Ao=new O,$n=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,p-g,A-v).normalize(),s[1].setComponents(c+a,f+u,p+g,A+v).normalize(),s[2].setComponents(c+o,f+d,p+x,A+T).normalize(),s[3].setComponents(c-o,f-d,p-x,A-T).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,f-h,p-m,A-M).normalize();else if(s[4].setComponents(c-l,f-h,p-m,A-M).normalize(),e===ki)s[5].setComponents(c+l,f+h,p+m,A+M).normalize();else if(e===Qs)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=jp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new ne,Zo=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $n),i[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ko=class extends wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new ne,ph=new Yr,Ro=new bn,Co=new O,_s=class extends _i{constructor(t=new be,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Ku.copy(s).invert(),ph.copy(t.ray).applyMatrix4(Ku);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);Co.fromBufferAttribute(d,m),Ju(Co,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)Co.fromBufferAttribute(d,g),Ju(Co,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(n,t,e,i,s,r,a){let o=ph.distanceSqToPoint(n);if(o<e){let l=new O;ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends gi{constructor(t=[],e=Cn,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends gi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends gi{constructor(t,e,i=Ji,s,r,a,o=Ae,l=Ae,c,u=rn,d=1){if(u!==rn&&u!==ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends En{constructor(t,e=Ji,i=Cn,s,r,a=Ae,o=Ae,l,c=rn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function g(x,m,p,v,T,M,A,y,_,b,P){let C=M/_,U=A/b,H=M/2,N=A/2,W=y/2,K=_+1,et=b+1,Y=0,G=0,X=new O;for(let it=0;it<et;it++){let yt=it*U-N;for(let wt=0;wt<K;wt++){let $t=wt*C-H;X[x]=$t*v,X[m]=yt*T,X[p]=W,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=y>0?1:-1,u.push(X.x,X.y,X.z),d.push(wt/_),d.push(1-it/b),Y+=1}}for(let it=0;it<b;it++)for(let yt=0;yt<_;yt++){let wt=h+yt+K*it,$t=h+yt+K*(it+1),st=h+(yt+1)+K*(it+1),vt=h+(yt+1)+K*it;l.push(wt,$t,vt),l.push($t,st,vt),G+=6}o.addGroup(f,G,P),f+=G,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ii=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],m=i/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function v(){let M=new O,A=new O,y=0,_=(e-t)/i;for(let b=0;b<=r;b++){let P=[],C=b/r,U=C*(e-t)+t;for(let H=0;H<=s;H++){let N=H/s,W=N*l+o,K=Math.sin(W),et=Math.cos(W);A.x=U*K,A.y=-C*i+m,A.z=U*et,d.push(A.x,A.y,A.z),M.set(K,_,et).normalize(),h.push(M.x,M.y,M.z),f.push(N,1-C),P.push(g++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=x[P][b],U=x[P+1][b],H=x[P+1][b+1],N=x[P][b+1];(t>0||P!==0)&&(u.push(C,U,N),y+=3),(e>0||P!==r-1)&&(u.push(U,H,N),y+=3)}c.addGroup(p,y,0),p+=y}function T(M){let A=g,y=new Tt,_=new O,b=0,P=M===!0?t:e,C=M===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let W=H/s*l+o,K=Math.cos(W),et=Math.sin(W);_.x=P*et,_.y=m*C,_.z=P*K,d.push(_.x,_.y,_.z),h.push(0,C,0),y.x=K*.5+.5,y.y=et*.5*C+.5,f.push(y.x,y.y),g++}for(let H=0;H<s;H++){let N=A+H,W=U+H;M===!0?u.push(W,W+1,N):u.push(W+1,W,N),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class n extends Ii{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new O,M=new O,A=new O;for(let y=0;y<e.length;y+=3)f(e[y+0],T),f(e[y+1],M),f(e[y+2],A),l(T,M,A,v)}function l(v,T,M,A){let y=A+1,_=[];for(let b=0;b<=y;b++){_[b]=[];let P=v.clone().lerp(M,b/y),C=T.clone().lerp(M,b/y),U=y-b;for(let H=0;H<=U;H++)H===0&&b===y?_[b][H]=P:_[b][H]=P.clone().lerp(C,H/U)}for(let b=0;b<y;b++)for(let P=0;P<2*(y-b)-1;P++){let C=Math.floor(P/2);P%2===0?(h(_[b][C+1]),h(_[b+1][C]),h(_[b][C])):(h(_[b][C+1]),h(_[b+1][C+1]),h(_[b+1][C]))}}function c(v){let T=new O;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let v=new O;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let T=a[v+0],M=a[v+2],A=a[v+4],y=Math.max(T,M,A),_=Math.min(T,M,A);y>.9&&_<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,T){let M=v*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){let v=new O,T=new O,M=new O,A=new O,y=new Tt,_=new Tt,b=new Tt;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),y.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),A.copy(v).add(T).add(M).divideScalar(3);let U=m(A);x(y,C+0,v,U),x(_,C+2,T,U),x(b,C+4,M,U)}}function x(v,T,M,A){A<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var nr=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ia=class n extends be{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new O,h=new Tt,f=new O,g=new O,x=new O,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let T=i+v*u*s,M=Math.sin(T),A=Math.cos(T);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*M,d.y=t[y].y,d.z=t[y].x*A,a.push(d.x,d.y,d.z),h.x=v/e,h.y=y/(t.length-1),o.push(h.x,h.y);let _=l[3*y+0]*M,b=l[3*y+1],P=l[3*y+0]*A;c.push(_,b,P)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let M=T+v*t.length,A=M,y=M+t.length,_=M+t.length+1,b=M+1;r.push(A,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Li=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let T=0;T<c;T++){let M=T*d-r;g.push(M,-v,0),x.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,M=v+c*(p+1),A=v+1+c*(p+1),y=v+1+c*p;f.push(T,M,y),f.push(M,A,y)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},na=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new O,g=new Tt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,T=v,M=v+i+1,A=v+i+2,y=v+1;o.push(T,M,y),o.push(M,A,y)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Yn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new O,h=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,M=a+T*o,A=t*Math.cos(M),y=Math.sqrt(t*t-A*A),_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let P=b/e,C=s+P*r;d.x=-y*Math.cos(C),d.y=A,d.z=y*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(P+_,1-T),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=u[p][v+1],M=u[p][v],A=u[p+1][v],y=u[p+1][v+1];(p!==0||a>0)&&f.push(T,M,y),(p!==i-1||l<Math.PI)&&f.push(M,A,y)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sa=class n extends ea{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ra=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new O,f=new O,g=new O;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Qu(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ci(n){let t={};for(let e=0;e<n.length;e++){let i=ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Qu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Ln={clone:ws,merge:ci},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sr=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends Ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jo=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Po(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Zn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-i;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,l=2*i-e;break;case dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+v*a[c+A]+T*a[l+A]+M*a[d+A];return r}},tl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},el=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends Zn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=f*h+g*2,v=d[p],T=d[p+1],M=t*h+g*2,A=u[M],y=u[M+1],_=sm(i,e,v,A,s);r[g]=qf(_,x,T,y,m)}return r}};function qf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function sm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=qf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=nm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Po(t.settings)&&(i.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Po(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Po(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[h+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ju(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function tf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Wo;var Kn=class extends Di{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Fr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="color";var sl=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="number";var rl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},aa=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Di{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Fr;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends _i{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ar=class extends rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new ne,ef=new O,nf=new O,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new O,Lo=new mi,nn=new O,la=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Lo,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Io,Lo,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new O,sf=new Tt,rf=new Tt,Ye=class extends la{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mh=class extends oa{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends rr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},An=class extends la{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends oa{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Ys=1,or=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye($s,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Ye($s,Ys,t,e);r.layers=this.layers,this.add(r);let a=new Ye($s,Ys,t,e);a.layers=this.layers,this.add(a);let o=new Ye($s,Ys,t,e);o.layers=this.layers,this.add(o);let l=new Ye($s,Ys,t,e);l.layers=this.layers,this.add(l);let c=new Ye($s,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},cl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=rm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rm(){this._document.hidden===!1&&this.reset()}var zh="\\[\\]\\.:\\/",am=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",om="[^"+zh.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",kh),cm=/(WCOD+)?/.source.replace("WCOD",om),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],_h=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(i)||Do.includes(e.objectIndex)||Do.includes(s)||Do.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=_h;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var Xh=class Xh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xh.prototype.isMatrix2=!0;var xh=Xh;function Hh(n,t,e,i){let s=pm(i);switch(e){case Ih:return n*t;case ml:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case ts:return n*t*2/s.components*s.byteLength;case _l:return n*t*2/s.components*s.byteLength;case Lh:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(n,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(n,8)*Math.max(t,8)/2;case bl:case wl:case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:case ba:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Wl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(n){switch(n){case bi:case Ah:return{byteLength:1,components:1};case hr:case Rh:case ze:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Ji:case fl:case Ui:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gm(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let x=h[f],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,km=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,E0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,I0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,H0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:_m,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:km,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:qm,colorspace_fragment:Xm,colorspace_pars_fragment:$m,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Km,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:lg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ig,gradientmap_pars_fragment:ng,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,lightprobes_pars_fragment:xg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:qg,premultiplied_alpha_fragment:Xg,project_vertex:$g,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:i0,skinning_pars_vertex:n0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:_0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:w0,distance_frag:E0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:W0,points_frag:q0,shadow_vert:X0,shadow_frag:$0,sprite_vert:Y0,sprite_frag:Z0},Ra=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mi(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Rn});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Je),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new se(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cn||t.mapping===jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(n,t,e){return new Ra(n,{minFilter:Pn,generateMipmaps:t,type:ze,colorSpace:Or,depthBuffer:e})}function dr(n,t,e){return new he({name:n,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Qe,blending:Rn,depthTest:!1,depthWrite:!1})}function $f(n){return dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yf(n){return dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K0=256,Zf=256,J0=512,Zh=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kl(6/r),16),K0),o=Math.min(2*a,Zf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ec(a,!1,!1),i.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cn||t.mapping===jn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kl(s),Zf),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q0(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var St={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},hn={basic:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ci([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ci([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ci([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ci([St.points,St.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ci([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ci([St.common,St.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ci([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ci([St.sprite,St.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ci([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ci([St.lights,St.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};hn.physical={uniforms:ci([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ql={r:0,b:0,g:0},j0=new ne,md=new Xt;md.set(-1,0,0,0,1,0,0,0,1);function t_(n,t,e,i,s,r){let a=new It(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function x(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let _=y.mapping;(_===Cn||_===jn||_===_a||_===xa)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=t.get(y)}return y}function m(A){let y=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Zh(n)),_.renderTarget=g.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function p(A){let y=!1,_=x(A);_===null?T(a,o):_&&_.isColor&&(T(_,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,y){let _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new se(new Mi(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:ws(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=jt.getTransfer(_.colorSpace)!==oe,(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new Li(2,2),new he({name:"BackgroundMaterial",uniforms:ws(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=jt.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,y){A.getRGB(Ql,Bh(n)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:p,addToRenderList:v,dispose:M}}function e_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(U,H,N,W,K){let et=!1,Y=d(U,W,N,H);r!==Y&&(r=Y,c(r.object)),et=f(U,W,N,K),et&&g(U,W,N,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,M(U,H,N,W),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,H,N,W){let K=W.wireframe===!0,et=i[H.id];et===void 0&&(et={},i[H.id]=et);let Y=U.isInstancedMesh===!0?U.id:0,G=et[Y];G===void 0&&(G={},et[Y]=G);let X=G[N.id];X===void 0&&(X={},G[N.id]=X);let it=X[K];return it===void 0&&(it=h(l()),X[K]=it),it}function h(U){let H=[],N=[],W=[];for(let K=0;K<e;K++)H[K]=0,N[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:W,object:U,attributes:{},index:null}}function f(U,H,N,W){let K=r.attributes,et=H.attributes,Y=0,G=N.getAttributes();for(let X in G)if(G[X].location>=0){let yt=K[X],wt=et[X];if(wt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),yt===void 0||yt.attribute!==wt||wt&&yt.data!==wt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function g(U,H,N,W){let K={},et=H.attributes,Y=0,G=N.getAttributes();for(let X in G)if(G[X].location>=0){let yt=et[X];yt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor));let wt={};wt.attribute=yt,yt&&yt.data&&(wt.data=yt.data),K[X]=wt,Y++}r.attributes=K,r.attributesNum=Y,r.index=W}function x(){let U=r.newAttributes;for(let H=0,N=U.length;H<N;H++)U[H]=0}function m(U){p(U,0)}function p(U,H){let N=r.newAttributes,W=r.enabledAttributes,K=r.attributeDivisors;N[U]=1,W[U]===0&&(n.enableVertexAttribArray(U),W[U]=1),K[U]!==H&&(n.vertexAttribDivisor(U,H),K[U]=H)}function v(){let U=r.newAttributes,H=r.enabledAttributes;for(let N=0,W=H.length;N<W;N++)H[N]!==U[N]&&(n.disableVertexAttribArray(N),H[N]=0)}function T(U,H,N,W,K,et,Y){Y===!0?n.vertexAttribIPointer(U,H,N,K,et):n.vertexAttribPointer(U,H,N,W,K,et)}function M(U,H,N,W){x();let K=W.attributes,et=N.getAttributes(),Y=H.defaultAttributeValues;for(let G in et){let X=et[G];if(X.location>=0){let it=K[G];if(it===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),it!==void 0){let yt=it.normalized,wt=it.itemSize,$t=t.get(it);if($t===void 0)continue;let st=$t.buffer,vt=$t.type,At=$t.bytesPerElement,Dt=vt===n.INT||vt===n.UNSIGNED_INT||it.gpuType===fl;if(it.isInterleavedBufferAttribute){let Mt=it.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=it.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)p(X.location+Ft,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ft=0;Ft<X.locationSize;Ft++)T(X.location+Ft,wt/X.locationSize,vt,yt,Gt*At,(Pe+wt/X.locationSize*Ft)*At,Dt)}else{if(it.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt,it.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Mt=0;Mt<X.locationSize;Mt++)T(X.location+Mt,wt/X.locationSize,vt,yt,wt*At,wt/X.locationSize*Mt*At,Dt)}}else if(Y!==void 0){let yt=Y[G];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(X.location,yt);break;case 3:n.vertexAttrib3fv(X.location,yt);break;case 4:n.vertexAttrib4fv(X.location,yt);break;default:n.vertexAttrib1fv(X.location,yt)}}}}v()}function A(){P();for(let U in i){let H=i[U];for(let N in H){let W=H[N];for(let K in W){let et=W[K];for(let Y in et)u(et[Y].object),delete et[Y];delete W[K]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;let H=i[U.id];for(let N in H){let W=H[N];for(let K in W){let et=W[K];for(let Y in et)u(et[Y].object),delete et[Y];delete W[K]}}delete i[U.id]}function _(U){for(let H in i){let N=i[H];for(let W in N){let K=N[W];if(K[U.id]===void 0)continue;let et=K[U.id];for(let Y in et)u(et[Y].object),delete et[Y];delete K[U.id]}}}function b(U){for(let H in i){let N=i[H],W=U.isInstancedMesh===!0?U.id:0,K=N[W];if(K!==void 0){for(let et in K){let Y=K[et];for(let G in Y)u(Y[G].object),delete Y[G];delete K[et]}delete N[W],Object.keys(N).length===0&&delete i[H]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function i_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bi&&_!==Ui&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:y}}function s_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,T=v*4,M=p.clippingState||null;l.value=M,M=u(g,h,T,f);for(let A=0;A!==T;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==x;++T,M+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Kf=256,r_=3,a_=20,gd=256,_d=16,o_=3,l_=new O,c_=new It,fr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=l_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(c_));let m=new or(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kf,Kl(t))}_fromTexture(t,e){t.mapping===Cn||t.mapping===jn?this._setSize(t.image.length===0?Kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),i=Math.log2(t)-r_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-o_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function h_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===_a||f===xa)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ra(g.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===_a||f===xa,x=f===Cn||f===jn;if(g||x){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new fr(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new fr(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===_a?h.mapping=Cn:f===xa&&(h.mapping=jn),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function p_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function m_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,T=m.count>=65535?qr:Wr,M=new T(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,P=0;b<v;b+=3){let C=_[b+0],U=_[b+1],H=_[b+2];A[P++]=C,A[P++]=U,A[P++]=U,A[P++]=H,A[P++]=H,A[P++]=C}}else{p=m.version;for(let _=0,b=0;_<v;_+=3){let P=_+0,C=_+1,U=_+2;A[b++]=P,A[b++]=C,A[b++]=C,A[b++]=U,A[b++]=U,A[b++]=P}}M.version=p;let y=r.get(g);y&&t.remove(y),r.set(g,M)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function g_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function __(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x_(n,t,e){let i=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*A*4*d),_=new Hr(y,M,A,d);_.type=Ui,_.needsUpdate=!0;let b=T*4;for(let C=0;C<d;C++){let U=m[C],H=p[C],N=v[C],W=M*A*4*C;for(let K=0;K<U.count;K++){let et=K*b;f===!0&&(s.fromBufferAttribute(U,K),y[W+et+0]=s.x,y[W+et+1]=s.y,y[W+et+2]=s.z,y[W+et+3]=0),g===!0&&(s.fromBufferAttribute(H,K),y[W+et+4]=s.x,y[W+et+5]=s.y,y[W+et+6]=s.z,y[W+et+7]=0),x===!0&&(s.fromBufferAttribute(N,K),y[W+et+8]=s.x,y[W+et+9]=s.y,y[W+et+10]=s.z,y[W+et+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Tt(M,A)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function v_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var y_={[ua]:"LINEAR_TONE_MAPPING",[fa]:"REINHARD_TONE_MAPPING",[da]:"CINEON_TONE_MAPPING",[Ms]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};function M_(n,t,e,i,s,r){let a=new Re(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ie([0,2,0,0,2,0],2));let d=new sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new se(u,d),f=new An(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,T=[],M=!1,A=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(y,_)}},this.setEffects=function(y){T=y,M=T.length>0&&T[0].isRenderPass===!0;let _=a.width,b=a.height;T.length>0&&o===null&&(o=new Re(_,b,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new Re(_,b,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new En(_,b),r===!0&&(c.format=ln,c.type=Ss)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(_,b),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,_){if(m||y.toneMapping===Ni&&T.length===0)return!1;if(v=_,_!==null){let b=_.width,P=_.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=p,m=!0;let _=performance.now(),b=(_-A)/1e3;A=_;let P=a,C=o;for(let U=0;U<T.length;U++){let H=T[U];H.enabled!==!1&&(H.render(y,C,P,b),H.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,d.defines={},jt.getTransfer(g)===oe&&(d.defines.SRGB_TRANSFER="");let U=y_[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xd=new gi,vd=new En(1,1),yd=new Qr(1),Md=new Hr,Sd=new Yo,bd=new Kr,Jf=[],Qf=[],jf=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nc(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function T_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;ed.set(i),n.uniformMatrix2fv(this.addr,!1,ed),qe(e,i)}}function A_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;td.set(i),n.uniformMatrix3fv(this.addr,!1,td),qe(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),qe(e,i)}}function C_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function sc(n){return n.version===0&&(n.compareFunction=Uh,n.needsUpdate=!0),n}function O_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=sc(vd):r=xd,e.setTexture2D(t||r,s)}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sd,s)}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=sc(yd):r=bd,e.setTextureCube(t||r,s)}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Md,s)}function H_(n){switch(n){case 5126:return S_;case 35664:return b_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}function V_(n,t){n.uniform1fv(this.addr,t)}function G_(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function W_(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function q_(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function X_(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $_(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y_(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z_(n,t){n.uniform1iv(this.addr,t)}function K_(n,t){n.uniform2iv(this.addr,t)}function J_(n,t){n.uniform3iv(this.addr,t)}function Q_(n,t){n.uniform4iv(this.addr,t)}function j_(n,t){n.uniform1uiv(this.addr,t)}function tx(n,t){n.uniform2uiv(this.addr,t)}function ex(n,t){n.uniform3uiv(this.addr,t)}function ix(n,t){n.uniform4uiv(this.addr,t)}function nx(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=sc(vd):a=xd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sx(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sd,r[a])}function rx(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=sc(yd):a=bd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ax(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Md,r[a])}function ox(n){switch(n){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return q_;case 35674:return X_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return K_;case 35668:case 35672:return J_;case 35669:case 35673:return Q_;case 5125:return j_;case 36294:return tx;case 36295:return ex;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}var Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function id(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(e,c===void 0?new Kh(o,n,t):new Jh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Qh(o),id(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cx=37297,hx=0;function ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var sd=new Xt;function fx(n){jt._getMatrix(sd,jt.workingColorSpace,n);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case Br:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ux(n.getShaderSource(t),o)}else return r}function dx(n,t){let e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[ua]:"Linear",[fa]:"Reinhard",[da]:"Cineon",[Ms]:"ACESFilmic",[ma]:"AgX",[ga]:"Neutral",[pa]:"Custom"};function mx(n,t){let e=px[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new O;function gx(){jt.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function xx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Aa(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function od(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(yx,Mx)}function Mx(n,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(Sx,bx)}function bx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wx={[vs]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Ex(n){return wx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[jn]:"ENVMAP_MODE_REFRACTION"};function Ax(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[wh]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function Cx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[n.combine]||"ENVMAP_BLENDING_NONE"}function Px(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ax(e),d=Cx(e),h=_x(e),f=xx(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(x=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=jh(a),a=ad(a,e),a=od(a,e),o=jh(o),o=ad(o,e),o=od(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+a,T=p+m+o,M=nd(s,s.VERTEX_SHADER,v),A=nd(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(A)||"",W=U.trim(),K=H.trim(),et=N.trim(),Y=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let X=rd(s,M,"vertex"),it=rd(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+X+`
`+it)}else W!==""?Ht("WebGLProgram: Program Info Log:",W):(K===""||et==="")&&(G=!1);G&&(C.diagnostics={runnable:Y,programLog:W,vertexShader:{log:K,prefix:x},fragmentShader:{log:et,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new ur(s,g),b=vx(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,cx)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Ix=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eu(t),e.set(t,i)),i}},eu=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Lx(n){return n===ts||n===ba||n===wa}function Dx(n,t,e,i,s,r){let a=new Vr,o=new tu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,P,C,U,H){let N=C.fog,W=U.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,et=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||K,et),G=h[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=it!==void 0?it.length:0,wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let $t,st,vt,At;if(G){let $=hn[G];$t=$.vertexShader,st=$.fragmentShader}else{$t=_.vertexShader,st=_.fragmentShader;let $=o.getVertexShaderStage(_),Wt=o.getFragmentShaderStage(_);o.update(_,$,Wt),vt=$.id,At=Wt.id}let Dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Ft=!!_.map,le=!!_.matcap,_e=!!Y,Jt=_e&&Y.isPMREMTexture===!0,Fe=!!_.aoMap,we=!!_.lightMap,xi=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,Ti=!!_.displacementMap,ke=!!_.emissiveMap,ui=!!_.metalnessMap,vi=!!_.roughnessMap,fi=_.anisotropy>0,B=_.clearcoat>0,yi=_.diffuseRoughness>0,xe=_.dispersion>0,pe=_.retroreflectivity>0,mt=_.iridescence>0,Ne=_.sheen>0,Ot=_.transmission>0,Vt=fi&&!!_.anisotropyMap,R=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,q=B&&!!_.clearcoatRoughnessMap,ot=yi&&!!_.diffuseRoughnessMap,rt=mt&&!!_.iridescenceMap,ft=mt&&!!_.iridescenceThicknessMap,gt=Ne&&!!_.sheenColorMap,j=Ne&&!!_.sheenRoughnessMap,tt=!!_.specularMap,dt=!!_.specularColorMap,Et=!!_.specularIntensityMap,I=Ot&&!!_.transmissionMap,Q=Ot&&!!_.thicknessMap,lt=!!_.gradientMap,ct=!!_.alphaMap,_t=_.alphaTest>0,xt=!!_.alphaHash,k=!!_.extensions,at=Ni;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Ut=Jt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Rt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:$t,fragmentShader:st,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:le,envMap:_e,envMapMode:_e&&Y.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Ut.length-1:null,envMapSize:Jt?Ut[0].width:null,aoMap:Fe,lightMap:we,bumpMap:xi,normalMap:de,displacementMap:Ti,emissiveMap:ke,normalMapObjectSpace:de&&_.normalMapType===If,normalMapTangentSpace:de&&_.normalMapType===Zl,packedNormalMap:de&&_.normalMapType===Zl&&Lx(_.normalMap.format),metalnessMap:ui,roughnessMap:vi,anisotropy:fi,anisotropyMap:Vt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:yi,diffuseRoughnessMap:ot,dispersion:xe,retroreflection:pe,iridescence:mt,iridescenceMap:rt,iridescenceThicknessMap:ft,sheen:Ne,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:dt,specularIntensityMap:Et,transmission:Ot,transmissionMap:I,thicknessMap:Q,gradientMap:lt,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:xt,combine:_.combine,mapUv:Ft&&f(_.map.channel),aoMapUv:Fe&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:xi&&f(_.bumpMap.channel),normalMapUv:de&&f(_.normalMap.channel),displacementMapUv:Ti&&f(_.displacementMap.channel),emissiveMapUv:ke&&f(_.emissiveMap.channel),metalnessMapUv:ui&&f(_.metalnessMap.channel),roughnessMapUv:vi&&f(_.roughnessMap.channel),anisotropyMapUv:Vt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:tt&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:Et&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(de||fi),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Ft||ct),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter($=>$.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===li,flipSided:_.side===Qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:k&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&_.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=h[_.type],P;if(b){let C=hn[b];P=Ln.clone(C.uniforms)}else P=_.uniforms;return P}function T(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new Px(n,b,_,s),c.push(P),u.set(b,P)),P}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:y}}function Nx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ud(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,p){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),t++,v}function l(h,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(h,f,g,x,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(h,f,g,x,m,p){let v=o(h,f,g,x,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||Ux),i.length>1&&i.sort(f||hd),s.length>1&&s.sort(f||hd)}function d(){for(let h=t,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ud,n.set(i,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new It};break;case"SpotLight":e={position:new O,direction:new O,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var zx=0;function kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hx(n){let t=new Ox,e=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ne,a=new ne;function o(c){let u=0,d=0,h=0,f=0,g=0,x=0,m=0,p=0,v=0,T=0,M=0,A=0,y=0,_=0,b=0,P=0;c.sort(kx);for(let U=0,H=c.length;U<H;U++){let N=c[U],W=N.color,K=N.intensity,et=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ts?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=W.r*K,d+=W.g*K,h+=W.b*K;else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=it,i.sunShadowMap[g]=Y;let yt=X.getViewportCount();for(let wt=0;wt<yt;wt++)i.sunShadowMatrix[x+wt]=X.getMatrix(wt),i.sunShadowCascade[x+wt]=X._cascadeData[wt];x+=yt,g++}i.sun[f]=G,f++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=N.shadow.matrix,A++}i.directional[m]=G,m++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(W).multiplyScalar(K),G.distance=et,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[v]=G;let X=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[v]=X.matrix,N.castShadow){let it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=Y,_++}v++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(W).multiplyScalar(K),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=G,T++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=N.shadow.matrix,y++}i.point[p]=G,p++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(K),G.groundColor.copy(N.groundColor).multiplyScalar(K),i.hemi[M]=G,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=b,i.version=zx++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function fd(n){let t=new Hx(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fd(n),t.set(s,[o])):r>=a.length?(o=new fd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Xx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],dd=new ne,Ta=new O,Yh=new O;function $x(n,t,e){let i=new $n,s=new Tt,r=new Tt,a=new fe,o=new Jo,l=new Qo,c={},u=e.maxTextureSize,d={[Qn]:Qe,[Qe]:Qn,[li]:li},h=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let p=this.type;this.render=function(y,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===lf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Rn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=p!==this.type;N&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(K=>K.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,K=y.length;W<K;W++){let et=y[W],Y=et.shadow;if(Y===void 0){Ht("WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let G=Y.getFrameExtents();s.multiply(G),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,Y.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=X,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===lr){if(et.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Re(s.x,s.y,{format:ts,type:ze,minFilter:Je,magFilter:Je,generateMipmaps:!1}),Y.map.texture.name=et.name+".shadowMap",Y.map.depthTexture=new En(s.x,s.y,Ui),Y.map.depthTexture.name=et.name+".shadowMapDepth",Y.map.depthTexture.format=rn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ae,Y.map.depthTexture.magFilter=Ae}else et.isPointLight?(Y.map=new Ra(s.x),Y.map.depthTexture=new Qr(s.x,Ji)):(Y.map=new Re(s.x,s.y),Y.map.depthTexture=new En(s.x,s.y,Ji)),Y.map.depthTexture.name=et.name+".shadowMap",Y.map.depthTexture.format=rn,this.type===vs?(Y.map.depthTexture.compareFunction=X?Nh:Dh,Y.map.depthTexture.minFilter=Je,Y.map.depthTexture.magFilter=Je):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ae,Y.map.depthTexture.magFilter=Ae);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let it=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();et.isPointLight!==!0&&Y.updateMatrices(et,b);let yt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let wt=0;wt<it;wt++){let $t=Y.getCamera(wt);if(et.isPointLight){let st=Y.camera,vt=Y.matrix,At=et.distance||st.far;At!==st.far&&(st.far=At,st.updateProjectionMatrix()),Ta.setFromMatrixPosition(et.matrixWorld),st.position.copy(Ta),Yh.copy(st.position),Yh.add(qx[wt]),st.up.copy(Xx[wt]),st.lookAt(Yh),st.updateMatrixWorld(),vt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),dd.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(dd,st.coordinateSystem,st.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(Y.map),n.clear());let st=Y.getViewport(wt);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),H.viewport(a)}i=Y.getFrustum(wt),M(_,b,$t,et,yt,this.type)}Y.isPointLightShadow!==!0&&this.type===lr&&v(Y,b),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,U)};function v(y,_){let b=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Re(s.x,s.y,{format:ts,type:ze}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function T(y,_,b,P){let C=null,U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=C.uuid,N=_.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let K=W[N];K===void 0&&(K=C.clone(),W[N]=K,_.addEventListener("dispose",A)),C=K}if(C.visible=_.visible,C.wireframe=_.wireframe,P===lr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=b}return C}function M(y,_,b,P,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===lr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let W=t.update(y),K=y.material;if(Array.isArray(K)){let et=W.groups;for(let Y=0,G=et.length;Y<G;Y++){let X=et[Y],it=K[X.materialIndex];if(it&&it.visible){let yt=T(y,it,P,U);y.onBeforeShadow(n,y,_,b,W,yt,X),n.renderBufferDirect(b,null,W,yt,y,X),y.onAfterShadow(n,y,_,b,W,yt,X)}}}else if(K.visible){let et=T(y,K,P,U);y.onBeforeShadow(n,y,_,b,W,et,null),n.renderBufferDirect(b,null,W,et,y,null),y.onAfterShadow(n,y,_,b,W,et,null)}}let N=y.children;for(let W=0,K=N.length;W<K;W++)M(N[W],_,b,P,C,U)}function A(y){y.target.removeEventListener("dispose",A);for(let b in c){let P=c[b],C=y.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Yx(n,t){function e(){let I=!1,Q=new fe,lt=null,ct=new fe(0,0,0,0);return{setMask:function(_t){lt!==_t&&!I&&(n.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){I=_t},setClear:function(_t,xt,k,at,Ut){Ut===!0&&(_t*=at,xt*=at,k*=at),Q.set(_t,xt,k,at),ct.equals(Q)===!1&&(n.clearColor(_t,xt,k,at),ct.copy(Q))},reset:function(){I=!1,lt=null,ct.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,lt=null,ct=null,_t=null;return{setReversed:function(xt){if(Q!==xt){let k=t.get("EXT_clip_control");xt?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),Q=xt;let at=_t;_t=null,this.setClear(at)}},getReversed:function(){return Q},setTest:function(xt){xt?Mt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(xt){lt!==xt&&!I&&(n.depthMask(xt),lt=xt)},setFunc:function(xt){if(Q&&(xt=Hf[xt]),ct!==xt){switch(xt){case Fo:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Ho:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=xt}},setLocked:function(xt){I=xt},setClear:function(xt){_t!==xt&&(_t=xt,Q&&(xt=1-xt),n.clearDepth(xt))},reset:function(){I=!1,lt=null,ct=null,_t=null,Q=!1}}}function s(){let I=!1,Q=null,lt=null,ct=null,_t=null,xt=null,k=null,at=null,Ut=null;return{setTest:function(Rt){I||(Rt?Mt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Rt){Q!==Rt&&!I&&(n.stencilMask(Rt),Q=Rt)},setFunc:function(Rt,$,Wt){(lt!==Rt||ct!==$||_t!==Wt)&&(n.stencilFunc(Rt,$,Wt),lt=Rt,ct=$,_t=Wt)},setOp:function(Rt,$,Wt){(xt!==Rt||k!==$||at!==Wt)&&(n.stencilOp(Rt,$,Wt),xt=Rt,k=$,at=Wt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){Ut!==Rt&&(n.clearStencil(Rt),Ut=Rt)},reset:function(){I=!1,Q=null,lt=null,ct=null,_t=null,xt=null,k=null,at=null,Ut=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,T=null,M=null,A=null,y=null,_=null,b=new It(0,0,0),P=0,C=!1,U=null,H=null,N=null,W=null,K=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,G=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=G>=2);let it=null,yt={},wt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),st=new fe().fromArray(wt),vt=new fe().fromArray($t);function At(I,Q,lt,ct){let _t=new Uint8Array(4),xt=n.createTexture();n.bindTexture(I,xt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let k=0;k<lt;k++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(Q+k,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return xt}let Dt={};Dt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(Ks),de(!1),Ti(vh),Mt(n.CULL_FACE),we(Rn);function Mt(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Gt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Pe(I,Q){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[I]===Q?!1:(n.bindFramebuffer(I,Q),h[I]=Q,!0)}function Ft(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function le(I,Q){let lt=g,ct=!1;if(I){lt=f.get(Q),lt===void 0&&(lt=[],f.set(Q,lt));let _t=I.textures;if(lt.length!==_t.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,k=_t.length;xt<k;xt++)lt[xt]=n.COLOR_ATTACHMENT0+xt;lt.length=_t.length,ct=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ct=!0);ct&&n.drawBuffers(lt)}function _e(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Jt={[ys]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Jt[ff]=n.MIN,Jt[df]=n.MAX;let Fe={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function we(I,Q,lt,ct,_t,xt,k,at,Ut,Rt){if(I===Rn){m===!0&&(Gt(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),I!==cf){if(I!==p||Rt!==C){if((v!==ys||A!==ys)&&(n.blendEquation(n.FUNC_ADD),v=ys,A=ys),Rt)switch(I){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}T=null,M=null,y=null,_=null,b.set(0,0,0),P=0,p=I,C=Rt}return}_t=_t||Q,xt=xt||lt,k=k||ct,(Q!==v||_t!==A)&&(n.blendEquationSeparate(Jt[Q],Jt[_t]),v=Q,A=_t),(lt!==T||ct!==M||xt!==y||k!==_)&&(n.blendFuncSeparate(Fe[lt],Fe[ct],Fe[xt],Fe[k]),T=lt,M=ct,y=xt,_=k),(at.equals(b)===!1||Ut!==P)&&(n.blendColor(at.r,at.g,at.b,Ut),b.copy(at),P=Ut),p=I,C=!1}function xi(I,Q){I.side===li?Gt(n.CULL_FACE):Mt(n.CULL_FACE);let lt=I.side===Qe;Q&&(lt=!lt),de(lt),I.blending===cr&&I.transparent===!1?we(Rn):we(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ui(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Ti(I){I!==af?(Mt(n.CULL_FACE),I!==H&&(I===vh?n.cullFace(n.BACK):I===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),H=I}function ke(I){I!==N&&(Y&&n.lineWidth(I),N=I)}function ui(I,Q,lt){I?(Mt(n.POLYGON_OFFSET_FILL),(W!==Q||K!==lt)&&(W=Q,K=lt,a.getReversed()&&(Q=-Q,lt=-lt),n.polygonOffset(Q,lt))):Gt(n.POLYGON_OFFSET_FILL)}function vi(I){I?Mt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function fi(I){I===void 0&&(I=n.TEXTURE0+et-1),it!==I&&(n.activeTexture(I),it=I)}function B(I,Q,lt){lt===void 0&&(it===null?lt=n.TEXTURE0+et-1:lt=it);let ct=yt[lt];ct===void 0&&(ct={type:void 0,texture:void 0},yt[lt]=ct),(ct.type!==I||ct.texture!==Q)&&(it!==lt&&(n.activeTexture(lt),it=lt),n.bindTexture(I,Q||Dt[I]),ct.type=I,ct.texture=Q)}function yi(){let I=yt[it];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function mt(){try{n.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function q(){try{n.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function ot(){try{n.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function rt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ft(I,Q){d[I]!==Q&&(n.pixelStorei(I,Q),d[I]=Q)}function gt(I){st.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),st.copy(I))}function j(I){vt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function tt(I,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let ct=lt.get(I);ct===void 0&&(ct=n.getUniformBlockIndex(Q,I.name),n.uniformBlockBinding(Q,ct,ct),lt.set(I,ct))}function dt(I,Q,lt){let _t=c.get(Q).get(I);l[_t]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,lt),l[_t]=lt)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},it=null,yt={},h={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,T=null,M=null,A=null,y=null,_=null,b=new It(0,0,0),P=0,C=!1,U=null,H=null,N=null,W=null,K=null,st.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Ft,drawBuffers:le,useProgram:_e,setBlending:we,setMaterial:xi,setFlipSided:de,setCullFace:Ti,setLineWidth:ke,setPolygonOffset:ui,setScissorTest:vi,activeTexture:fi,bindTexture:B,unbindTexture:yi,compressedTexImage2D:xe,compressedTexImage3D:pe,texImage2D:q,texImage3D:ot,pixelStorei:ft,getParameter:rt,updateUBOMapping:tt,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Vt,scissor:gt,viewport:j,reset:Et}}function Zx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return m?new OffscreenCanvas(R,S):zr("canvas")}function v(R,S,q){let ot=1,rt=Vt(R);if((rt.width>q||rt.height>q)&&(ot=q/Math.max(rt.width,rt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(ot*rt.width),gt=Math.floor(ot*rt.height);h===void 0&&(h=p(ft,gt));let j=S?p(ft,gt):h;return j.width=ft,j.height=gt,j.getContext("2d").drawImage(R,0,0,ft,gt),Ht("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ft+"x"+gt+")."),j}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function T(R){return R.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,q,ot,rt,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8),q===n.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),q===n.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),S===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8),q===n.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),q===n.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),S===n.RGB&&(q===n.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),q===n.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),S===n.RGBA){let tt=ft?Br:jt.getTransfer(rt);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=tt===oe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),q===n.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,S){let q;return R?S===null||S===Ji||S===Ss?q=n.DEPTH24_STENCIL8:S===Ui?q=n.DEPTH32F_STENCIL8:S===hr&&(q=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===Ss?q=n.DEPTH_COMPONENT24:S===Ui?q=n.DEPTH_COMPONENT32F:S===hr&&(q=n.DEPTH_COMPONENT16),q}function b(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ae&&R.minFilter!==Je?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);i.get(R).__ref=S,g.add(S),x.register(R,S,S)}function C(R){let S=i.get(R).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(R){N(R.target)}function H(R){W(R.target)}function N(R){R.removeEventListener("dispose",U),C(R),et(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function W(R){R.removeEventListener("dispose",H),C(R),G(R)}function K(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):N(S))}g.clear(),d.clear()}function et(R){let S=i.get(R);if(S.__webglInit===void 0)return;let q=R.source,ot=f.get(q);if(ot){let rt=ot[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Y(R),Object.keys(ot).length===0&&f.delete(q)}i.remove(R)}function Y(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let q=R.source,ot=f.get(q);delete ot[S.__cacheKey],a.memory.textures--}function G(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&N(q),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let ft=0;ft<S.__webglFramebuffer[rt].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[rt][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[rt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ot=R.textures;for(let rt=0,ft=ot.length;rt<ft;rt++){let gt=i.get(ot[rt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(ot[rt])}i.remove(R)}let X=0;function it(){X=0}function yt(){return X}function wt(R){X=R}function $t(){let R=X;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function st(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function vt(R,S){let q=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ot=R.image;if(ot===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{we(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+S)}function At(R,S){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){we(q,R,S);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+S)}function Dt(R,S){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){we(q,R,S);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+S)}function Mt(R,S){let q=i.get(R);if(R.version>0&&q.__version!==R.version){xi(q,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+S)}let Gt={[Js]:n.REPEAT,[sn]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},Pe={[Ae]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[Th]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},Ft={[Df]:n.NEVER,[Uh]:n.ALWAYS,[Nf]:n.LESS,[Dh]:n.LEQUAL,[Uf]:n.EQUAL,[Nh]:n.GEQUAL,[Ff]:n.GREATER,[Of]:n.NOTEQUAL};function le(R,S){let q=S.magFilter,ot=S.minFilter;if(S.type===Ui&&S.format!==rn&&S.format!==ln&&t.has("OES_texture_float_linear")===!1&&((q!==Ae||ot!==Ae&&ot!==ul)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ae,ot=ot!==Ae&&ot!==Je&&S.mipmaps.length>0?ul:Ae),n.texParameteri(R,n.TEXTURE_WRAP_S,Gt[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Gt[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Gt[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Pe[q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Pe[ot]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ae||S.minFilter!==Th&&S.minFilter!==Pn||S.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function _e(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),P(S));let ot=S.source,rt=f.get(ot);rt===void 0&&(rt={},f.set(ot,rt));let ft=st(S);if(ft!==R.__cacheKey){rt[ft]===void 0&&(rt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),rt[ft].usedTimes++;let gt=rt[R.__cacheKey];gt!==void 0&&(rt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&Y(S)),R.__cacheKey=ft,R.__webglTexture=rt[ft].texture}return q}function Jt(R,S,q){return Math.floor(Math.floor(R/q)/S)}function Fe(R,S,q,ot){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,q,ot,S.data);else{ft.sort((Et,I)=>Et.start-I.start);let gt=0;for(let Et=1;Et<ft.length;Et++){let I=ft[gt],Q=ft[Et],lt=I.start+I.count,ct=Jt(Q.start,S.width,4),_t=Jt(I.start,S.width,4);Q.start<=lt+1&&ct===_t&&Jt(Q.start+Q.count-1,S.width,4)===ct?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++gt,ft[gt]=Q)}ft.length=gt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Et=0,I=ft.length;Et<I;Et++){let Q=ft[Et],lt=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),_t=lt%S.width,xt=Math.floor(lt/S.width),k=ct,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(n.TEXTURE_2D,0,_t,xt,k,at,q,ot,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function we(R,S,q){let ot=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=n.TEXTURE_3D);let rt=_e(R,S),ft=S.source;e.bindTexture(ot,R.__webglTexture,n.TEXTURE0+q);let gt=i.get(ft);if(ft.version!==gt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=jt.getPrimaries(jt.workingColorSpace),Ut=S.colorSpace===In?null:jt.getPrimaries(S.colorSpace),Rt=S.colorSpace===In||at===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=v(S.image,!1,s.maxTextureSize);tt=Ot(S,tt);let dt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),I=y(S.internalFormat,dt,Et,S.normalized,S.colorSpace,S.isVideoTexture);le(ot,S);let Q,lt=S.mipmaps,ct=S.isVideoTexture!==!0,_t=gt.__version===void 0||rt===!0,xt=ft.dataReady,k=b(S,tt);if(S.isDepthTexture)I=_(S.format===ln,S.type),_t&&(ct?e.texStorage2D(n.TEXTURE_2D,1,I,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,dt,Et,null));else if(S.isDataTexture)if(lt.length>0){ct&&_t&&e.texStorage2D(n.TEXTURE_2D,k,I,lt[0].width,lt[0].height);for(let at=0,Ut=lt.length;at<Ut;at++)Q=lt[at],ct?xt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Q.width,Q.height,dt,Et,Q.data):e.texImage2D(n.TEXTURE_2D,at,I,Q.width,Q.height,0,dt,Et,Q.data);S.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(n.TEXTURE_2D,k,I,tt.width,tt.height),xt&&Fe(S,tt,dt,Et)):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,dt,Et,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,k,I,lt[0].width,lt[0].height,tt.depth);for(let at=0,Ut=lt.length;at<Ut;at++)if(Q=lt[at],S.format!==Qi)if(dt!==null)if(ct){if(xt)if(S.layerUpdates.size>0){let Rt=Hh(Q.width,Q.height,S.format,S.type);for(let $ of S.layerUpdates){let Wt=Q.data.subarray($*Rt/Q.data.BYTES_PER_ELEMENT,($+1)*Rt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,$,Q.width,Q.height,1,dt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,tt.depth,dt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,I,Q.width,Q.height,tt.depth,0,Q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,tt.depth,dt,Et,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,I,Q.width,Q.height,tt.depth,0,dt,Et,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(n.TEXTURE_2D,k,I,lt[0].width,lt[0].height);for(let at=0,Ut=lt.length;at<Ut;at++)Q=lt[at],S.format!==Qi?dt!==null?ct?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Q.width,Q.height,dt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,at,I,Q.width,Q.height,0,Q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?xt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Q.width,Q.height,dt,Et,Q.data):e.texImage2D(n.TEXTURE_2D,at,I,Q.width,Q.height,0,dt,Et,Q.data)}else if(S.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,k,I,tt.width,tt.height,tt.depth),xt)if(S.layerUpdates.size>0){let at=Hh(tt.width,tt.height,S.format,S.type);for(let Ut of S.layerUpdates){let Rt=tt.data.subarray(Ut*at/tt.data.BYTES_PER_ELEMENT,(Ut+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,tt.width,tt.height,1,dt,Et,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Et,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,tt.width,tt.height,tt.depth,0,dt,Et,tt.data);else if(S.isData3DTexture)ct?(_t&&e.texStorage3D(n.TEXTURE_3D,k,I,tt.width,tt.height,tt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Et,tt.data)):e.texImage3D(n.TEXTURE_3D,0,I,tt.width,tt.height,tt.depth,0,dt,Et,tt.data);else if(S.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(n.TEXTURE_2D,k,I,tt.width,tt.height);else{let at=tt.width,Ut=tt.height;for(let Rt=0;Rt<k;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,I,at,Ut,0,dt,Et,null),at>>=1,Ut>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==at){at.appendChild(tt),d.add(S),at.onpaint=Wt=>{let Kt=Wt.changedElements;for(let Ie of d)Kt.includes(Ie.image)&&(Ie.needsUpdate=!0)},at.requestPaint();return}let Ut;try{Ut=at.getElementImageDefaultSize(tt)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;at.requestPaint();return}let Rt=Math.ceil(Ut.width),$=Math.ceil(Ut.height);if(Rt===0||$===0)return;(_t||R.__width!==Rt||R.__height!==$)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Rt,$,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=$),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Rt,height:$}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ct&&_t){let at=Vt(lt[0]);e.texStorage2D(n.TEXTURE_2D,k,I,at.width,at.height)}for(let at=0,Ut=lt.length;at<Ut;at++)Q=lt[at],ct?xt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,dt,Et,Q):e.texImage2D(n.TEXTURE_2D,at,I,dt,Et,Q);S.generateMipmaps=!1}else if(ct){if(_t){let at=Vt(tt);e.texStorage2D(n.TEXTURE_2D,k,I,at.width,at.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Et,tt)}else e.texImage2D(n.TEXTURE_2D,0,I,dt,Et,tt);T(S)&&S.mipmapsAutoUpdate===!0&&M(ot),gt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xi(R,S,q){if(S.image.length!==6)return;let ot=_e(R,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let ft=i.get(rt);if(rt.version!==ft.__version||ot===!0){e.activeTexture(n.TEXTURE0+q);let gt=jt.getPrimaries(jt.workingColorSpace),j=S.colorSpace===In?null:jt.getPrimaries(S.colorSpace),tt=S.colorSpace===In||gt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,Et=S.image[0]&&S.image[0].isDataTexture,I=[];for(let $=0;$<6;$++)!dt&&!Et?I[$]=v(S.image[$],!0,s.maxCubemapSize):I[$]=Et?S.image[$].image:S.image[$],I[$]=Ot(S,I[$]);let Q=I[0],lt=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),_t=y(S.internalFormat,lt,ct,S.normalized,S.colorSpace),xt=S.isVideoTexture!==!0,k=ft.__version===void 0||ot===!0,at=rt.dataReady,Ut=b(S,Q);le(n.TEXTURE_CUBE_MAP,S);let Rt;if(S.isDepthTexture){if(_t=_(S.format===ln,S.type),k)if(xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let $=0;$<6;$++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_t,Q.width,Q.height,0,lt,ct,null)}else if(dt){xt&&k&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,_t,Q.width,Q.height);for(let $=0;$<6;$++){Rt=I[$].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let Kt=Rt[Wt];S.format!==Qi?lt!==null?xt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt,0,0,Kt.width,Kt.height,lt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt,_t,Kt.width,Kt.height,0,Kt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt,0,0,Kt.width,Kt.height,lt,ct,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt,_t,Kt.width,Kt.height,0,lt,ct,Kt.data)}}}else{if(Rt=S.mipmaps,xt&&k){Rt.length>0&&Ut++;let $=Vt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,_t,$.width,$.height)}for(let $=0;$<6;$++)if(Et){xt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,I[$].width,I[$].height,lt,ct,I[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_t,I[$].width,I[$].height,0,lt,ct,I[$].data);for(let Wt=0;Wt<Rt.length;Wt++){let Ie=Rt[Wt].image[$].image;xt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt+1,0,0,Ie.width,Ie.height,lt,ct,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt+1,_t,Ie.width,Ie.height,0,lt,ct,Ie.data)}}else{xt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,lt,ct,I[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_t,lt,ct,I[$]);for(let Wt=0;Wt<Rt.length;Wt++){let Kt=Rt[Wt];xt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt+1,0,0,lt,ct,Kt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Wt+1,_t,lt,ct,Kt.image[$])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ft.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function de(R,S,q,ot,rt,ft){let gt=r.convert(q.format,q.colorSpace),j=r.convert(q.type),tt=y(q.internalFormat,gt,j,q.normalized,q.colorSpace),dt=i.get(S),Et=i.get(q);if(Et.__renderTarget=S,!dt.__hasExternalTextures){let I=Math.max(1,S.width>>ft),Q=Math.max(1,S.height>>ft);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,ft,tt,I,Q,S.depth,0,gt,j,null):e.texImage2D(rt,ft,tt,I,Q,0,gt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,rt,Et.__webglTexture,0,pe(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,rt,Et.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ti(R,S,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let ot=S.depthTexture,rt=ot&&ot.isDepthTexture?ot.type:null,ft=_(S.stencilBuffer,rt),gt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(S),ft,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(S),ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let ot=S.textures;for(let rt=0;rt<ot.length;rt++){let ft=ot[rt],gt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),tt=y(ft.internalFormat,gt,j,ft.normalized,ft.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(S),tt,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(S),tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(R,S,q){let ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let ft=ot?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),ot?Mt(S.depthTexture,0):vt(S.depthTexture,0);let gt=rt.__webglTexture,j=pe(S),tt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,dt=S.depthTexture.format===ln?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===rn)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,tt,gt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,tt,gt,0);else if(S.depthTexture.format===ln)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,tt,gt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ui(R){let S=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",rt)};ot.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ot}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)ke(S.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],R,0):ke(S.__webglFramebuffer,R,0);else if(q){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=n.createRenderbuffer(),Ti(S.__webglDepthbuffer[ot],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ti(S.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vi(R,S,q){let ot=i.get(R);S!==void 0&&de(ot.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ui(R)}function fi(R){let S=R.texture,q=i.get(R),ot=i.get(S);R.addEventListener("dispose",H),P(R);let rt=R.textures,ft=R.isWebGLCubeRenderTarget===!0,gt=rt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=S.version,a.memory.textures++),ft){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[j][tt]=n.createFramebuffer()}else q.__webglFramebuffer[j]=n.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)q.__webglFramebuffer[j]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(gt)for(let j=0,tt=rt.length;j<tt;j++){let dt=i.get(rt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<rt.length;j++){let tt=rt[j];q.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let dt=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),I=y(tt.internalFormat,dt,Et,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),Q=pe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,q.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ti(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),le(n.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)de(q.__webglFramebuffer[j][tt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else de(q.__webglFramebuffer[j],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,tt=rt.length;j<tt;j++){let dt=rt[j],Et=i.get(dt),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),le(I,dt),de(q.__webglFramebuffer,R,dt,n.COLOR_ATTACHMENT0+j,I,0),T(dt)&&M(I)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),le(j,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)de(q.__webglFramebuffer[tt],R,S,n.COLOR_ATTACHMENT0,j,tt);else de(q.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,j,0);T(S)?M(j):S.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ui(R)}function B(R){let S=R.textures;for(let q=0,ot=S.length;q<ot;q++){let rt=S[q];if(T(rt)&&rt.mipmapsAutoUpdate===!0){let ft=A(R),gt=i.get(rt).__webglTexture;e.bindTexture(ft,gt),M(ft),e.unbindTexture()}}}let yi=[];function xe(R){if(R.samples>0){if(mt(R)===!1){let S=R.textures,q=R.width,ot=R.height,rt=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),j=S.length>1;if(j)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let Et=i.get(S[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,q,ot,0,0,q,ot,rt,n.NEAREST),l===!0&&(yi.length=0,yi.push(n.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yi.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let Et=i.get(S[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function pe(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ot(R,S){let q=R.colorSpace,ot=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Or&&q!==In&&(jt.getTransfer(q)===oe?(ot!==Qi||rt!==bi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",q)),S}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=it,this.getTextureUnits=yt,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=At,this.setTexture3D=Dt,this.setTextureCube=Mt,this.rebindTextures=vi,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ui,this.setupFrameBufferTexture=de,this.useMultisampledRTT=mt,this.dispose=K}function Kx(n,t){function e(i,s=In){let r,a=jt.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Rh)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===ze)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Lh)return n.RGB;if(i===Qi)return n.RGBA;if(i===rn)return n.DEPTH_COMPONENT;if(i===ln)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===va||i===ya||i===Ma||i===Sa)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===Ml||i===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===wl||i===El||i===Tl||i===Al||i===ba||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===wl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Wl||i===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===$l||i===wa||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:Jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends an{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,p={},v=e.getContextAttributes(),T=null,M=null,A=[],y=[],_=new Tt,b=null,P=null,C=new Ye;C.viewport=new fe;let U=new Ye;U.viewport=new fe;let H=[C,U],N=new cl,W=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=A[st];return vt===void 0&&(vt=new er,A[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=A[st];return vt===void 0&&(vt=new er,A[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=A[st];return vt===void 0&&(vt=new er,A[st]=vt),vt.getHandSpace()};function et(st){let vt=y.indexOf(st.inputSource);if(vt===-1)return;let At=A[vt];At!==void 0&&(At.update(st.inputSource,st.frame,c||a),At.dispatchEvent({type:st.type,data:st.inputSource}))}function Y(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",G);for(let st=0;st<A.length;st++){let vt=y[st];vt!==null&&(y[st]=null,A[st].disconnect(vt))}W=null,K=null,m.reset();for(let st in p)delete p[st];if(t.setRenderTarget(T),f=null,h=null,d=null,s=null,M=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),P!==null){let st=P.camera;st.fov=P.fov,st.zoom=P.zoom,st.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Dt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?ln:rn,Dt=v.stencil?Ss:Ji);let Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Re(h.textureWidth,h.textureHeight,{format:Qi,type:bi,depthTexture:new En(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Re(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(st){for(let vt=0;vt<st.removed.length;vt++){let At=st.removed[vt],Dt=y.indexOf(At);Dt>=0&&(y[Dt]=null,A[Dt].disconnect(At))}for(let vt=0;vt<st.added.length;vt++){let At=st.added[vt],Dt=y.indexOf(At);if(Dt===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=y.length){y.push(At),Dt=Gt;break}else if(y[Gt]===null){y[Gt]=At,Dt=Gt;break}if(Dt===-1)break}let Mt=A[Dt];Mt&&Mt.connect(At)}}function X(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,At=st.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),N.near=U.near=C.near=vt,N.far=U.far=C.far=At,(W!==N.near||K!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,K=N.far),N.layers.mask=st.layers.mask|6,C.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Dt=st.parent,Mt=N.cameras;X(N,Dt);for(let Gt=0;Gt<Mt.length;Gt++)X(Mt[Gt],Dt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&st.isPerspectiveCamera&&(P={camera:st,fov:st.fov,zoom:st.zoom}),it(st,N,Dt)};function it(st,vt,At){At===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(At.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=qo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(st){l=st,h!==null&&(h.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(st){return p[st]};let yt=null;function wt(st,vt){if(u=vt.getViewerPose(c||a),g=vt,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Dt=!1;At.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let Ft=0;Ft<At.length;Ft++){let le=At[Ft],_e=null;if(f!==null)_e=f.getViewport(le);else{let Fe=d.getViewSubImage(h,le);_e=Fe.viewport,Ft===0&&(t.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(M))}let Jt=H[Ft];Jt===void 0&&(Jt=new Ye,Jt.layers.enable(Ft),Jt.viewport=new fe,H[Ft]=Jt),Jt.matrix.fromArray(le.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(le.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(_e.x,_e.y,_e.width,_e.height),Ft===0&&(N.matrix.copy(Jt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Jt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ft=d.getDepthInformation(At[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<At.length;Ft++){let le=At[Ft].camera;if(le){let _e=p[le];_e||(_e=new jr,p[le]=_e);let Jt=d.getCameraImage(le);_e.sourceTexture=Jt}}}}for(let At=0;At<A.length;At++){let Dt=y[At],Mt=A[At];Dt!==null&&Mt!==void 0&&Mt.update(Dt,vt,c||a)}yt&&yt(st,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),g=null}let $t=new pd;$t.setAnimationLoop(wt),this.setAnimationLoop=function(st){yt=st},this.dispose=function(){}}},jx=new ne,wd=new Xt;wd.set(-1,0,0,0,1,0,0,0,1);function tv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ev(n,t,e,i){let s={},r={};function a(v,T){let M=T.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(v,A);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let T=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,_=M.length;y<_;y++){let b=M[y];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)u(b[P],y,P,A);else u(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,T,M,A){if(h(v,T,M,A)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let C=_[P],U=x(C,!0);d(C,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function d(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function h(v,T,M,A){let y=v.value,_=T+"_"+M;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);let b=A[_],P=!1;for(let C=0;C<y.length;C++)f(y[C],b,C)===!0&&(P=!0);return P}return f(y,A,_)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let A=T[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let T=v.uniforms,M=0,A=16;for(let _=0,b=T.length;_<b;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,U=P.length;C<U;C++){let H=P[C],N=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(T[_])||Array.isArray(H.value),K=M;for(let Y=0,G=N.length;Y<G;Y++){let X=N[Y],it=x(X,W),yt=M%A,wt=yt%it.boundary,$t=yt+wt;M+=wt,$t!==0&&A-$t<it.storage&&(M+=A-$t),Y===0&&(K=M),M+=it.storage}let et=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new et((M-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}let y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function x(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cn=null;function nv(){return cn===null&&(cn=new Xn(iv,16,16,ts,ze),cn.name="DFG_LUT",cn.minFilter=Je,cn.magFilter=Je,cn.wrapS=sn,cn.wrapT=sn,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}var ic=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,m=new Set([xl,_l,gl]),p=new Set([bi,Ji,hr,Ss,dl,pl]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,_=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,H=null,N=null,W=null,K=null;this._outputColorSpace=oi;let et=0,Y=0,G=null,X=-1,it=null,yt=new fe,wt=new fe,$t=null,st=new It(0),vt=0,At=e.width,Dt=e.height,Mt=1,Gt=null,Pe=null,Ft=new fe(0,0,At,Dt),le=new fe(0,0,At,Dt),_e=!1,Jt=new $n,Fe=new Zo,we=!1,xi=!1,de=new ne,Ti=new O,ke=new fe,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vi=!1;function fi(){return G===null?Mt:1}let B=i;function yi(w,D){return e.getContext(w,D)}let xe,pe,mt,Ne,Ot,Vt,R,S,q,ot,rt,ft,gt,j,tt,dt,Et,I,Q,lt,ct,_t,xt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",$,!1),B===null){let D="webgl2";if(B=yi(D,w),B===null)throw yi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}k()}catch(w){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),zt("WebGLRenderer: "+w.message),w}function k(){xe=new p_(B),xe.init(),ct=new Kx(B,xe),pe=new n_(B,xe,t,ct),mt=new Yx(B,xe),pe.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),W=B.createFramebuffer(),K=B.createFramebuffer(),Ne=new __(B),Ot=new Nx,Vt=new Zx(B,xe,mt,Ot,pe,ct,Ne),R=new d_(C),S=new gm(B),_t=new e_(B,S),q=new m_(B,S,Ne,_t),ot=new v_(B,q,S,_t,Ne),I=new x_(B,pe,Vt),tt=new s_(Ot),rt=new Dx(C,R,xe,pe,_t,tt),ft=new tv(C,Ot),gt=new Fx,j=new Vx(xe),Et=new t_(C,R,mt,ot,g,l),dt=new $x(C,ot,pe),xt=new ev(B,Ne,pe,mt),Q=new i_(B,xe,Ne),lt=new g_(B,xe,Ne),Ne.programs=rt.programs,C.capabilities=pe,C.extensions=xe,C.properties=Ot,C.renderLists=gt,C.shadowMap=dt,C.state=mt,C.info=Ne}x!==bi&&(P=new M_(x,e.width,e.height,o,s,r));let at=new nu(C,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(At,Dt,!1))},this.getSize=function(w){return w.set(At,Dt)},this.setSize=function(w,D,Z=!0){if(at.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,Dt=D,e.width=Math.floor(w*Mt),e.height=Math.floor(D*Mt),Z===!0&&(e.style.width=w+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(At*Mt,Dt*Mt).floor()},this.setDrawingBufferSize=function(w,D,Z){At=w,Dt=D,Mt=Z,e.width=Math.floor(w*Z),e.height=Math.floor(D*Z),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===bi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(yt)},this.getViewport=function(w){return w.copy(Ft)},this.setViewport=function(w,D,Z,V){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,D,Z,V),mt.viewport(yt.copy(Ft).multiplyScalar(fi()).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,D,Z,V){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,D,Z,V),mt.scissor(wt.copy(le).multiplyScalar(fi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){mt.setScissorTest(_e=w)},this.setOpaqueSort=function(w){Gt=w},this.setTransparentSort=function(w){Pe=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,Z=!0){let V=0;if(w){let E=!1;if(G!==null){let L=G.texture.format;E=m.has(L)}if(E){let L=G.texture.type,F=p.has(L),J=Et.getClearColor(),nt=Et.getClearAlpha(),pt=J.r,Nt=J.g,Yt=J.b;F?(v[0]=pt,v[1]=Nt,v[2]=Yt,v[3]=nt,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=pt,T[1]=Nt,T[2]=Yt,T[3]=nt,B.clearBufferiv(B.COLOR,0,T))}else V|=B.COLOR_BUFFER_BIT}D&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),P!==null&&P.dispose(),Et.dispose(),gt.dispose(),j.dispose(),Vt.dispose(),Ot.dispose(),R.dispose(),ot.dispose(),q.dispose(),_t.dispose(),xt.dispose(),rt.dispose(),at.dispose(),at.removeEventListener("sessionstart",wr),at.removeEventListener("sessionend",Lt),gn.stop()};function Ut(w){w.preventDefault(),kr("WebGLRenderer: Context Lost."),U=!0}function Rt(){kr("WebGLRenderer: Context Restored."),U=!1;let w=Ne.autoReset,D=dt.enabled,Z=dt.autoUpdate,V=dt.needsUpdate,E=dt.type;k(),Ne.autoReset=w,dt.enabled=D,dt.autoUpdate=Z,dt.needsUpdate=V,dt.type=E}function $(w){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Wt(w){let D=w.target;D.removeEventListener("dispose",Wt),Kt(D)}function Kt(w){Ie(w),Ot.remove(w)}function Ie(w){let D=Ot.get(w).programs;D!==void 0&&(D.forEach(function(Z){rt.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,Z,V,E,L){D===null&&(D=ui);let F=E.isMesh&&E.matrixWorld.determinantAffine()<0,J=Pc(w,D,Z,V,E);mt.setMaterial(V,F);let nt=Z.index,pt=1;if(V.wireframe===!0){if(nt=q.getWireframeAttribute(Z),nt===void 0)return;pt=2}let Nt=Z.drawRange,Yt=Z.attributes.position,Pt=Nt.start*pt,Qt=(Nt.start+Nt.count)*pt;L!==null&&(Pt=Math.max(Pt,L.start*pt),Qt=Math.min(Qt,(L.start+L.count)*pt)),nt!==null?(Pt=Math.max(Pt,0),Qt=Math.min(Qt,nt.count)):Yt!=null&&(Pt=Math.max(Pt,0),Qt=Math.min(Qt,Yt.count));let Le=Qt-Pt;if(Le<0||Le===1/0)return;_t.setup(E,V,J,Z,nt);let ve,me=Q;if(nt!==null&&(ve=S.get(nt),me=lt,me.setIndex(ve)),E.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*fi()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(E.isLine){let ii=V.linewidth;ii===void 0&&(ii=1),mt.setLineWidth(ii*fi()),E.isLineSegments?me.setMode(B.LINES):E.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else E.isPoints?me.setMode(B.POINTS):E.isSprite&&me.setMode(B.TRIANGLES);if(E.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))me.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let ii=E._multiDrawStarts,Ct=E._multiDrawCounts,di=E._multiDrawCount,ce=nt?S.get(nt).bytesPerElement:1,as=Ot.get(V).currentProgram.getUniforms();for(let ni=0;ni<di;ni++)as.setValue(B,"_gl_DrawID",ni),me.render(ii[ni]/ce,Ct[ni])}else if(E.isInstancedMesh)me.renderInstances(Pt,Le,E.count);else if(Z.isInstancedBufferGeometry){let ii=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,ii);me.renderInstances(Pt,Le,Ct)}else me.render(Pt,Le)};function Wa(w,D,Z,V){H!==null&&w.isNodeMaterial&&H.setObject(V,w),we===!0&&tt.setState(w,Z,!1),w.transparent===!0&&w.side===li&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,Fn(w,D,V),w.side=Qn,w.needsUpdate=!0,Fn(w,D,V),w.side=li):Fn(w,D,V)}this.compile=function(w,D,Z=null){Z===null&&(Z=w),H!==null&&H.renderStart(w,D,Z),y=j.get(Z),y.init(D),b.push(y),Z.traverseVisible(function(E){E.isLight&&E.layers.test(D.layers)&&(y.pushLight(E),E.castShadow&&y.pushShadow(E))}),w!==Z&&w.traverseVisible(function(E){E.isLight&&E.layers.test(D.layers)&&(y.pushLight(E),E.castShadow&&y.pushShadow(E))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),xi=this.localClippingEnabled,we=tt.init(this.clippingPlanes,xi),we===!0&&tt.setGlobalState(this.clippingPlanes,D),H!==null&&dt.render(y.state.shadowsArray,Z,D);let V=new Set;return w.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let L=E.material;if(L)if(Array.isArray(L))for(let F=0;F<L.length;F++){let J=L[F];Wa(J,Z,D,E),V.add(J)}else Wa(L,Z,D,E),V.add(L)}),y=b.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(w,D,Z=null){let V=this.compile(w,D,Z);return new Promise(E=>{function L(){if(V.forEach(function(F){let nt=Ot.get(F).currentProgram;(nt===void 0||nt.isReady())&&V.delete(F)}),V.size===0){E(w);return}setTimeout(L,10)}xe.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let ei=null;function qa(w){ei&&ei(w)}function wr(){gn.stop()}function Lt(){gn.start()}let gn=new pd;gn.setAnimationLoop(qa),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(w){ei=w,at.setAnimationLoop(w),w===null?gn.stop():gn.start()},at.addEventListener("sessionstart",wr),at.addEventListener("sessionend",Lt),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(w,D);let Z=at.enabled===!0&&at.isPresenting===!0,V=P!==null&&(G===null||Z)&&P.begin(C,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(D),D=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,D,G),y=j.get(w,b.length),y.init(D),y.state.textureUnits=Vt.getTextureUnits(),b.push(y),de.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Fe.setFromArrayCamera(D):Jt.setFromProjectionMatrix(de,ki,D.reversedDepth),xi=this.localClippingEnabled,we=tt.init(this.clippingPlanes,xi),A=gt.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let F=C.xr.getDepthSensingMesh();F!==null&&Is(F,D,-1/0,C.sortObjects)}Is(w,D,0,C.sortObjects),A.finish(),H!==null&&H.updateLights(y.state.lightsArray),C.sortObjects===!0&&A.sort(Gt,Pe),vi=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,vi&&Et.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),we===!0&&tt.beginShadows();let E=y.state.shadowsArray;if(dt.render(E,w,D),we===!0&&tt.endShadows(),(V&&P.hasRenderPass())===!1){let F=A.opaque,J=A.transmissive;if(y.setupLights(),D.isArrayCamera){let nt=D.cameras;if(J.length>0)for(let pt=0,Nt=nt.length;pt<Nt;pt++){let Yt=nt[pt];Er(F,J,w,Yt)}vi&&Et.render(w);for(let pt=0,Nt=nt.length;pt<Nt;pt++){let Yt=nt[pt];Xa(A,w,Yt,Yt.viewport)}}else J.length>0&&Er(F,J,w,D),vi&&Et.render(w),Xa(A,w,D)}G!==null&&Y===0&&(Vt.updateMultisampleRenderTarget(G),Vt.updateRenderTargetMipmap(G)),V&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,D),_t.resetDefaultState(),X=-1,it=null,b.pop(),b.length>0?(y=b[b.length-1],Vt.setTextureUnits(y.state.textureUnits),we===!0&&tt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function Is(w,D,Z,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let F=D.isArrayCamera?Fe:Jt;if(!w.frustumCulled||w.intersectsFrustum(F)){V&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);let J=ot.update(w),nt=w.material;nt.visible&&A.push(w,J,nt,Z,ke.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let F=D.isArrayCamera?Fe:Jt;if(!w.frustumCulled||w.intersectsFrustum(F)){let J=ot.update(w),nt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),ke.copy(J.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(nt)){let pt=J.groups;for(let Nt=0,Yt=pt.length;Nt<Yt;Nt++){let Pt=pt[Nt],Qt=nt[Pt.materialIndex];Qt&&Qt.visible&&A.push(w,J,Qt,Z,ke.z,Pt,D)}}else nt.visible&&A.push(w,J,nt,Z,ke.z,null,D)}}}let L=w.children;for(let F=0,J=L.length;F<J;F++)Is(L[F],D,Z,V)}function Xa(w,D,Z,V){let{opaque:E,transmissive:L,transparent:F}=w;y.setupLightsView(Z),we===!0&&tt.setGlobalState(C.clippingPlanes,Z),V&&mt.viewport(yt.copy(V)),E.length>0&&Ls(E,D,Z),L.length>0&&Ls(L,D,Z),F.length>0&&Ls(F,D,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Er(w,D,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Pt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new Re(1,1,{generateMipmaps:!0,type:Pt?ze:bi,minFilter:Pn,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let L=y.state.transmissionRenderTarget[V.id],F=V.viewport||yt;L.setSize(F.z*C.transmissionResolutionScale,F.w*C.transmissionResolutionScale);let J=C.getRenderTarget(),nt=C.getActiveCubeFace(),pt=C.getActiveMipmapLevel();C.setRenderTarget(L),C.getClearColor(st),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),vi&&Et.render(Z);let Nt=C.toneMapping;C.toneMapping=Ni;let Yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),we===!0&&tt.setGlobalState(C.clippingPlanes,V),Ls(w,Z,V),Vt.updateMultisampleRenderTarget(L),Vt.updateRenderTargetMipmap(L),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Qt=0,Le=D.length;Qt<Le;Qt++){let ve=D[Qt],{object:me,geometry:ii,material:Ct,group:di}=ve;if(Ct.side===li&&me.layers.test(V.layers)){let ce=Ct.side;Ct.side=Qe,Ct.needsUpdate=!0,$a(me,Z,V,ii,Ct,di),Ct.side=ce,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(L),Vt.updateRenderTargetMipmap(L))}C.setRenderTarget(J,nt,pt),C.setClearColor(st,vt),Yt!==void 0&&(V.viewport=Yt),C.toneMapping=Nt}function Ls(w,D,Z){let V=D.isScene===!0?D.overrideMaterial:null;for(let E=0,L=w.length;E<L;E++){let F=w[E],{object:J,geometry:nt,group:pt}=F,Nt=F.material;Nt.allowOverride===!0&&V!==null&&(Nt=V),J.layers.test(Z.layers)&&$a(J,D,Z,nt,Nt,pt)}}function $a(w,D,Z,V,E,L){H!==null&&E.isNodeMaterial&&H.setObject(w,E),w.onBeforeRender(C,D,Z,V,E,L),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),E.onBeforeRender(C,D,Z,V,w,L),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,C.renderBufferDirect(Z,D,V,E,w,L),E.side=Qn,E.needsUpdate=!0,C.renderBufferDirect(Z,D,V,E,w,L),E.side=li):C.renderBufferDirect(Z,D,V,E,w,L),w.onAfterRender(C,D,Z,V,E,L)}function Ya(w){let D=0;for(let Z of w)Z.texture!==null&&D++;return D}function Fn(w,D,Z){D.isScene!==!0&&(D=ui);let V=Ot.get(w),E=y.state.lights,L=y.state.shadowsArray,F=E.state.version,J=rt.getParameters(w,E.state,L,D,Z,y.state.lightProbeGridArray),nt=rt.getProgramCacheKey(J),pt=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,Nt),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,pt===void 0&&(w.addEventListener("dispose",Wt),pt=new Map,V.programs=pt,V.programVariants=new Map);let Yt=pt.get(nt);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===F)return Ja(w,J),Yt}else J.uniforms=rt.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,Z,J),w.onBeforeCompile(J,C),Yt=rt.acquireProgram(J,nt),pt.set(nt,Yt),V.uniforms=J.uniforms;let Pt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),Ja(w,J),V.needsLights=Tr(w),V.lightsStateVersion=F,V.needsLights&&(Pt.ambientLightColor.value=E.state.ambient,Pt.sunLights.value=E.state.sun,Pt.sunLightShadows.value=E.state.sunShadow,Pt.directionalLights.value=E.state.directional,Pt.directionalLightShadows.value=E.state.directionalShadow,Pt.spotLights.value=E.state.spot,Pt.spotLightShadows.value=E.state.spotShadow,Pt.rectAreaLights.value=E.state.rectArea,Pt.ltc_1.value=E.state.rectAreaLTC1,Pt.ltc_2.value=E.state.rectAreaLTC2,Pt.pointLights.value=E.state.point,Pt.pointLightShadows.value=E.state.pointShadow,Pt.hemisphereLights.value=E.state.hemi,Pt.sunShadowMatrix.value=E.state.sunShadowMatrix,Pt.sunShadowCascade.value=E.state.sunShadowCascade,Pt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,Pt.spotLightMatrix.value=E.state.spotLightMatrix,Pt.spotLightMap.value=E.state.spotLightMap,Pt.pointShadowMatrix.value=E.state.pointShadowMatrix),V.numLightProbeGrids=Ya(y.state.lightProbeGridArray),V.currentProgram=Yt,V.uniformsList=null,Yt}function Za(w,D,Z,V,E){let L=Ot.get(w),F=L.currentProgram.id+","+V+","+E,J=L.programVariants.get(F);return J===void 0?(J=Fn(w,D,Z),L.programVariants.set(F,J)):(L.currentProgram=J,L.uniformsList=null,L.outputColorSpace=V,L.toneMapping=E),J}function Ka(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Ja(w,D){let Z=Ot.get(w);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Pc(w,D,Z,V,E){D.isScene!==!0&&(D=ui),Vt.resetTextureUnits();let L=D.fog,F=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,J=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:jt.workingColorSpace,nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,pt=R.get(V.envMap||F,nt),Nt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,Le=!!Z.morphAttributes.color,ve=Ni;V.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ve=C.toneMapping);let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ii=me!==void 0?me.length:0,Ct=Ot.get(V),di=y.state.lights;if(we===!0&&(xi===!0||w!==it)){let Me=w===it&&V.id===X;tt.setState(V,w,Me)}let ce=!1,as=!1;V.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==di.state.version||E.isBatchedMesh&&Ct.batching===!1||!E.isBatchedMesh&&Ct.batching===!0||E.isBatchedMesh&&Ct.batchingColor===!0&&E._colorsTexture===null||E.isBatchedMesh&&Ct.batchingColor===!1&&E._colorsTexture!==null||E.isInstancedMesh&&Ct.instancing===!1||!E.isInstancedMesh&&Ct.instancing===!0||E.isSkinnedMesh&&Ct.skinning===!1||!E.isSkinnedMesh&&Ct.skinning===!0||E.isInstancedMesh&&Ct.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&Ct.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&Ct.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&Ct.instancingMorph===!1&&E.morphTexture!==null||Ct.envMap!==pt||V.fog===!0&&Ct.fog!==L||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==tt.numPlanes||Ct.numIntersection!==tt.numIntersection)||Ct.vertexAlphas!==Nt||Ct.vertexTangents!==Yt||Ct.morphTargets!==Pt||Ct.morphNormals!==Qt||Ct.morphColors!==Le||Ct.morphTargetsCount!==ii||Ct.numLightProbeGrids!==Ya(y.state.lightProbeGridArray)?ce=!0:(Ct.outputColorSpace!==J||Ct.toneMapping!==ve)&&(as=!0):(ce=!0,Ct.__version=V.version);let ni=Ct.currentProgram;(ce===!0||as===!0)&&(ni=as===!0?Za(V,D,E,J,ve):Fn(V,D,E),H&&V.isNodeMaterial&&H.onUpdateProgram(V,ni,Ct));let to=!1,On=!1,os=!1,ae=ni.getUniforms(),Xe=Ct.uniforms;if(mt.useProgram(ni.program)&&(to=!0,On=!0,os=!0),V.id!==X&&(X=V.id,On=!0),to||it!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(B,"projectionMatrix",w.projectionMatrix),ae.setValue(B,"viewMatrix",w.matrixWorldInverse);let He=ae.map.cameraPosition;He!==void 0&&He.setValue(B,Ti.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&ae.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ae.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,On=!0,os=!0)}if(Ct.needsLights&&(di.state.sunShadowMap.length>0&&ae.setValue(B,"sunShadowMap",di.state.sunShadowMap,Vt),di.state.directionalShadowMap.length>0&&ae.setValue(B,"directionalShadowMap",di.state.directionalShadowMap,Vt),di.state.spotShadowMap.length>0&&ae.setValue(B,"spotShadowMap",di.state.spotShadowMap,Vt),di.state.pointShadowMap.length>0&&ae.setValue(B,"pointShadowMap",di.state.pointShadowMap,Vt)),E.isSkinnedMesh){ae.setOptional(B,E,"bindMatrix"),ae.setOptional(B,E,"bindMatrixInverse");let Me=E.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ae.setValue(B,"boneTexture",Me.boneTexture,Vt))}E.isBatchedMesh&&(ae.setOptional(B,E,"batchingTexture"),ae.setValue(B,"batchingTexture",E._matricesTexture,Vt),ae.setOptional(B,E,"batchingIdTexture"),ae.setValue(B,"batchingIdTexture",E._indirectTexture,Vt),ae.setOptional(B,E,"batchingColorTexture"),E._colorsTexture!==null&&ae.setValue(B,"batchingColorTexture",E._colorsTexture,Vt));let Wi=Z.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&I.update(E,Z,ni),(On||Ct.receiveShadow!==E.receiveShadow)&&(Ct.receiveShadow=E.receiveShadow,ae.setValue(B,"receiveShadow",E.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Xe.envMapIntensity.value=D.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=nv()),On){if(ae.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&Qa(Xe,os),L&&V.fog===!0&&ft.refreshFogUniforms(Xe,L),ft.refreshMaterialUniforms(Xe,V,Mt,Dt,y.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Me=M,He=0;for(let tn of y.state.lightProbeGridArray)tn.texture!==null&&(Me.textures[He]=tn.texture,Me.min[He]=tn.boundingBox.min,Me.max[He]=tn.boundingBox.max,Me.resolution[He]=tn.resolution,Me.intensity[He]=tn.intensity,He++);for(let tn in Me)Me[tn].length=He;Xe.probesSH.value=Me.textures,Xe.probesMin.value=Me.min,Xe.probesMax.value=Me.max,Xe.probesResolution.value=Me.resolution,Xe.probesIntensity.value=Me.intensity}ur.upload(B,Ka(Ct),Xe,Vt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ur.upload(B,Ka(Ct),Xe,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ae.setValue(B,"center",E.center),ae.setValue(B,"modelViewMatrix",E.modelViewMatrix),ae.setValue(B,"normalMatrix",E.normalMatrix),ae.setValue(B,"modelMatrix",E.matrixWorld),V.uniformsGroups!==void 0){let Me=V.uniformsGroups;for(let He=0,tn=Me.length;He<tn;He++){let Su=Me[He];xt.update(Su,ni),xt.bind(Su,ni)}}return ni}function Qa(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Tr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,D,Z){let V=Ot.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ot.get(w.texture).__webglTexture=D,Ot.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let Z=Ot.get(w);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,Z=0){G=w,et=D,Y=Z;let V=null,E=!1,L=!1;if(w){let J=Ot.get(w);if(J.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,J.__webglFramebuffer),yt.copy(w.viewport),wt.copy(w.scissor),$t=w.scissorTest,mt.viewport(yt),mt.scissor(wt),mt.setScissorTest($t),X=-1;return}else if(J.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(J.__hasExternalTextures)Vt.rebindTextures(w,Ot.get(w.texture).__webglTexture,Ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(J.__boundDepthTexture!==Nt){if(Nt!==null&&Ot.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let nt=w.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(L=!0);let pt=Ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(pt[D])?V=pt[D][Z]:V=pt[D],E=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?V=Ot.get(w).__webglMultisampledFramebuffer:Array.isArray(pt)?V=pt[Z]:V=pt,yt.copy(w.viewport),wt.copy(w.scissor),$t=w.scissorTest}else yt.copy(Ft).multiplyScalar(Mt).round(),wt.copy(le).multiplyScalar(Mt).round(),$t=_e;if(Z!==0&&(V=N),mt.bindFramebuffer(B.FRAMEBUFFER,V)&&mt.drawBuffers(w,V),mt.viewport(yt),mt.scissor(wt),mt.setScissorTest($t),E){let J=Ot.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,J.__webglTexture,Z)}else if(L){let J=D;for(let nt=0;nt<w.textures.length;nt++){let pt=Ot.get(w.textures[nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+nt,pt.__webglTexture,Z,J)}}else if(w!==null&&Z!==0){let J=Ot.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,J.__webglTexture,Z)}X=-1};function ja(w){let D=Ot.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=pe.textureFormatReadable(w.format),D.__typeReadable=pe.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,Z,V,E,L,F,J=0){if(!(w&&w.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&F!==void 0&&(nt=nt[F]),Array.isArray(nt)&&(nt=nt[0]),nt){let pt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,nt);try{let Nt=w.textures[J],Yt=Nt.format,Pt=Nt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+J);let Qt=ja(Nt);if(Qt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&Z>=0&&Z<=w.height-E&&B.readPixels(D,Z,V,E,ct.convert(Yt),ct.convert(Pt),L)}finally{mt.bindFramebuffer(B.READ_FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(w,D,Z,V,E,L,F,J=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&F!==void 0&&(nt=nt[F]),Array.isArray(nt)&&(nt=nt[0]),nt)if(D>=0&&D<=w.width-V&&Z>=0&&Z<=w.height-E){let pt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,nt);let Nt=w.textures[J],Yt=Nt.format,Pt=Nt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+J);let Qt=ja(Nt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Le),B.bufferData(B.PIXEL_PACK_BUFFER,L.byteLength,B.STREAM_READ),B.readPixels(D,Z,V,E,ct.convert(Yt),ct.convert(Pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(B.READ_FRAMEBUFFER,pt);let ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kf(B,ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Le),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,L),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Le),B.deleteSync(ve),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,Z=0){let V=Math.pow(2,-Z),E=Math.floor(w.image.width*V),L=Math.floor(w.image.height*V),F=D!==null?D.x:0,J=D!==null?D.y:0;Vt.setTexture2D(w,0),mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,F,J,E,L),mt.unbindTexture()},this.copyTextureToTexture=function(w,D,Z=null,V=null,E=0,L=0){let F,J,nt,pt,Nt,Yt,Pt,Qt,Le,ve=w.isCompressedTexture?w.mipmaps[L]:w.image;if(Z!==null)F=Z.max.x-Z.min.x,J=Z.max.y-Z.min.y,nt=Z.isBox3?Z.max.z-Z.min.z:1,pt=Z.min.x,Nt=Z.min.y,Yt=Z.isBox3?Z.min.z:0;else{let ae=Math.pow(2,-E);F=Math.floor(w.width*ae),J=Math.floor(w.height*ae),w.isDataArrayTexture?nt=ve.depth:w.isData3DTexture?nt=Math.floor(ve.depth*ae):nt=1,pt=0,Nt=0,Yt=0}V!==null?(Pt=V.x,Qt=V.y,Le=V.z):(Pt=0,Qt=0,Le=0);let me=ct.convert(D.format),ii=ct.convert(D.type),Ct;D.isData3DTexture?(Vt.setTexture3D(D,0),Ct=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Vt.setTexture2DArray(D,0),Ct=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(D,0),Ct=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let di=mt.getParameter(B.UNPACK_ROW_LENGTH),ce=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),as=mt.getParameter(B.UNPACK_SKIP_PIXELS),ni=mt.getParameter(B.UNPACK_SKIP_ROWS),to=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,pt),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Nt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Yt);let On=w.isDataArrayTexture||w.isData3DTexture,os=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let ae=Ot.get(w),Xe=Ot.get(D),Wi=Ot.get(ae.__renderTarget),Me=Ot.get(Xe.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Wi.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let He=0;He<nt;He++)On&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(w).__webglTexture,E,Yt+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(D).__webglTexture,L,Le+He)),B.blitFramebuffer(pt,Nt,pt+F,Nt+J,Pt,Qt,Pt+F,Qt+J,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(E!==0||w.isRenderTargetTexture||Ot.has(w)){let ae=Ot.get(w),Xe=Ot.get(D);mt.bindFramebuffer(B.READ_FRAMEBUFFER,W),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,K);for(let Wi=0;Wi<nt;Wi++)On?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.__webglTexture,E,Yt+Wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ae.__webglTexture,E),os?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,L,Le+Wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,L),E!==0?B.blitFramebuffer(pt,Nt,pt+F,Nt+J,Pt,Qt,Pt+F,Qt+J,B.COLOR_BUFFER_BIT,B.NEAREST):os?B.copyTexSubImage3D(Ct,L,Pt,Qt,Le+Wi,pt,Nt,F,J):B.copyTexSubImage2D(Ct,L,Pt,Qt,pt,Nt,F,J);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ct,L,Pt,Qt,Le,F,J,nt,me,ii,ve.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,L,Pt,Qt,Le,ve.width,ve.height,nt,me,ve.data):B.texSubImage3D(Ct,L,Pt,Qt,Le,F,J,nt,me,ii,ve):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,L,Pt,Qt,F,J,me,ii,ve.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,L,Pt,Qt,ve.width,ve.height,me,ve.data):B.texSubImage2D(B.TEXTURE_2D,L,Pt,Qt,F,J,me,ii,ve);mt.pixelStorei(B.UNPACK_ROW_LENGTH,di),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,as),mt.pixelStorei(B.UNPACK_SKIP_ROWS,ni),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,to),L===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(Ct),mt.unbindTexture()},this.initRenderTarget=function(w){Ot.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){et=0,Y=0,G=null,mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sv=new An(-1,1,1,-1,0,1),ru=class extends be{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},rv=new ru,es=class{constructor(t){this._mesh=new se(rv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gr=class extends Fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ln.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new es(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ca=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ac=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Tt);this._width=i.width,this._height=i.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gr(mr),this.copyPass.material.blending=Rn,this.timer=new ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ca!==void 0&&(a instanceof Ca?i=!0:a instanceof rc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oc=class extends Fi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ed={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var _r=class n extends Fi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,a,{type:ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Re(r,a,{type:ze,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Re(r,a,{type:ze,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Ed;this.highPassUniforms=Ln.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ln.clone(mr.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Vi,this._fsQuad=new es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new he({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};_r.BlurDirectionX=new Tt(1,0);_r.BlurDirectionY=new Tt(0,1);var Pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var lc=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ln.clone(Pa.uniforms),this.material=new sr({name:Pa.name,uniforms:this.uniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ua?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ms?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ia=new O;function Gi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ia.copy(t),Ia[i]=0,Ia.normalize();let c=.5*a/(a+o),u=1-Ia.angleTo(n)/l;return Math.sign(Ia[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Es=class n extends Mi{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,u=new O(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new O,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=Gi(x,c,"z","y",r,i),f[v+1]=1-Gi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Gi(x,c,"z","y",r,i),f[v+1]=1-Gi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Gi(x,c,"x","z",r,t),f[v+1]=Gi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[v+0]=1-Gi(x,c,"x","z",r,t),f[v+1]=1-Gi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[v+0]=1-Gi(x,c,"x","y",r,t),f[v+1]=1-Gi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Gi(x,c,"x","y",r,t),f[v+1]=1-Gi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var av=n=>new It(n),un=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float fbm3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`,Ts=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ov="varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",lv="float st(vec3 d,float s,float th){vec2 u=vec2(atan(d.z,d.x)*s*.5,asin(clamp(d.y,-1.,1.))*s);vec2 i=floor(u),f=fract(u)-.5;float r=h21(i);vec2 o=(vec2(h21(i+7.),h21(i+13.))-.5)*.6;float tw=.6+.4*sin(t*2.+r*60.);return step(th,r)*smoothstep(.12,.0,length(f-o))*tw*(r-th)/(1.-th);}",fn={temple:{sky:`float y=d.y;vec3 c=mix(vec3(.95,.42,.18),vec3(.52,.21,.29),smoothstep(-.02,.22,y));c=mix(c,vec3(.13,.12,.30),smoothstep(.12,.75,y));
  vec3 S=normalize(vec3(-.17,.135,-.97));float s=max(dot(d,S),0.);c+=vec3(1.2,.5,.16)*pow(s,24.)*.34+vec3(1.5,.95,.45)*smoothstep(.9984,.9990,s);
  vec2 u=d.xz/(abs(y)+.12);float k=fbm(u*.55+vec2(t*.008,0.));c=mix(c,mix(vec3(1.35,.62,.42),vec3(.38,.2,.32),smoothstep(.45,.8,k)),smoothstep(.42,.75,k)*smoothstep(.0,.16,y)*.75);
  float a=atan(d.x,-d.z);float m=.055*fbm3(vec2(a*5.,1.))+.02;float v=.20-.85*abs(a-.03);v=min(v,.125+.006*sin(a*70.));float H=max(m,v);if(y<H){vec3 mc=mix(vec3(.17,.08,.16),vec3(.50,.21,.19),smoothstep(H,-.05,y));c=mix(c,mc,.92);}
  c+=vec3(1.)*st(d,60.,.985)*smoothstep(.35,.7,y);`,key:["#ffc48a",3.1,[-6,6.5,-3]],fill:["#7f78c8","#5a3428",.55],rim:["#ff9a55",1.1,[5,4,-7]],fog:"#7a3d3f",exp:1,w:{c:"#f2e8d8",v:"#a98f78",t:"#d9a441",r:.3,vs:.75,em:"#000000"},b:{c:"#4a1620",v:"#a8574c",t:"#d9a441",r:.24,vs:.8,em:"#000000"},L:{a:"#efe2cb",b:"#5d2a2a",va:"#b49b80",vb:"#a35a4a",r:.2,f:"#2f6058",ft:"#d9a441",em:"#000000"},acc:"#ffc55c",part:{n:260,c:"#ffd9a0",m:0,s:.06},shard:["#efe2cf","#6b2430"],ui:"#b3392f"},ice:{sky:`float y=d.y;vec3 c=mix(vec3(.10,.24,.36),vec3(.012,.03,.10),smoothstep(-.05,.6,y));c+=vec3(.9,.95,1.)*(st(d,70.,.975)+st(d,130.,.985));
  float a=atan(d.x,-d.z);for(int i=0;i<3;i++){float f=float(i);float w=fbm3(vec2(a*(1.6+f*.5)+t*.03+f*4.,t*.02+f));float h=.07+.24*w+f*.06;float ray=.55+.45*vn(vec2(a*(38.+f*14.)+t*.5,t*.12+f*9.));float q=exp(-max(y-h,0.)*(5.5-f))*smoothstep(h-.05,h+.015,y);vec3 k=mix(vec3(.10,1.25,.62),vec3(.50,.25,1.2),clamp((y-h)*2.6+f*.12,0.,1.));c+=k*q*ray*(.62-.12*f)*smoothstep(.2,.6,vn(vec2(a*1.3+f*3.+t*.04,f)));}
  float m=.07*fbm(vec2(a*7.,2.))+.07*abs(sin(a*3.+1.))*vn(vec2(a*9.,3.));if(y<m){float sn=smoothstep(.35,.6,fbm3(vec2(a*30.,y*50.)));c=mix(vec3(.05,.12,.20),vec3(.35,.55,.72),sn*smoothstep(-.02,m,y));}`,key:["#cfe6ff",2.3,[-5,8,4]],fill:["#4fd6b0","#16284a",.9],rim:["#8f7bff",2,[4,4,-7]],fog:"#12304a",exp:1.05,w:{c:"#e4f4ff",v:"#9ccdf0",t:"#dfe9f2",r:.12,vs:.5,em:"#0c2433"},b:{c:"#0a1a44",v:"#3a78c8",t:"#c9d6e6",r:.12,vs:.8,em:"#020a22"},L:{a:"#d3ebf7",b:"#1d4a78",va:"#8fc3e2",vb:"#63aee0",r:.08,f:"#12304e",ft:"#cfe0ee",em:"#000000"},acc:"#6ff2ff",part:{n:700,c:"#ffffff",m:1,s:.05},shard:["#dff3ff","#2b62c4"],ui:"#1d6a94"},volcano:{sky:`float y=d.y;float a=atan(d.x,-d.z);vec2 u=vec2(a*2.,y*3.);float k=fbm(u*1.4+vec2(t*.02,-t*.05));float k2=fbm(u*2.6+k*2.-vec2(0.,t*.04));vec3 c=mix(vec3(.75,.16,.03),vec3(.07,.022,.028),smoothstep(-.02,.42,y));c=mix(c,vec3(.02,.012,.015),smoothstep(.35,.75,k)*.8);c+=vec3(1.3,.33,.05)*pow(smoothstep(.45,.95,k2),2.)*smoothstep(.55,-.05,y)*.9;
  float v=.29-1.15*abs(a-.0);v=min(v,.165+.006*sin(a*90.));float m=max(v,.05*fbm3(vec2(a*8.,4.))+.03);if(y<m){vec3 r=vec3(.035,.016,.016);float x=a;float rv=smoothstep(.011,.0,abs(x-.006*sin(y*60.)-(.165-y)*.2))+smoothstep(.009,.0,abs(x+.03*(1.+sin(y*27.))*(.19-y)*6.));r+=vec3(2.6,.55,.06)*rv*step(y,v)*(.7+.3*vn(vec2(y*60.+t*2.,x*20.)));r+=vec3(.5,.10,.02)*smoothstep(.05,-.03,y);c=r;}else{float g=exp(-length(vec2(a*1.3,(y-.17)))*7.);c+=vec3(1.5,.42,.08)*g*(.8+.2*sin(t*3.+a*9.));}`,key:["#ffbe90",2.7,[-5,8,2.5]],fill:["#6a3030","#d0420f",.95],rim:["#ff5a1e",1.8,[3,2.5,-7]],fog:"#2a0d0a",exp:1.05,w:{c:"#eadcc8",v:"#9a7d66",t:"#c9773f",r:.36,vs:.8,em:"#000000"},b:{c:"#191316",v:"#ff5a14",t:"#8f4b2a",r:.16,vs:.55,em:"#ff4a0c"},L:{a:"#c9b39a",b:"#241a1b",va:"#7e6552",vb:"#ff5a16",r:.24,f:"#1d1415",ft:"#b8683a",em:"#ff4a0c"},acc:"#ffb03a",part:{n:420,c:"#ff8a3a",m:2,s:.045},shard:["#eadcc8","#2a1f22"],ui:"#a8380f"},space:{sky:"vec2 u=vec2(atan(d.z,d.x),d.y*1.8);vec3 q=d*2.2;float n=fbm(q.xy+q.z*1.3+vec2(t*.004,0.));float n2=fbm(q.yz*1.5+n*2.2+4.);float n3=fbm(q.xz*2.3-n2+9.);vec3 c=vec3(.006,.006,.022);c+=vec3(.62,.10,.62)*pow(smoothstep(.38,.95,n),1.8);c+=vec3(.05,.42,.72)*pow(smoothstep(.42,.95,n2),1.8);c+=vec3(1.1,.45,.22)*pow(smoothstep(.55,1.,n3*n*2.),2.)*.7;c*=1.15;c+=vec3(1.)*(st(d,60.,.965)*1.6+st(d,120.,.97)+st(d,220.,.98)*.8);",key:["#fff1df",2.6,[-6,7,3]],fill:["#7a6cff","#2a1550",.8],rim:["#3fd8ff",2.2,[5,3,-6]],fog:"#0a0820",exp:1.05,w:{c:"#f1edff",v:"#b9a9e8",t:"#7fe9ff",r:.18,vs:.5,em:"#000000",ir:1},b:{c:"#15112a",v:"#5a34b8",t:"#ff5fc4",r:.2,vs:.7,em:"#1a0850"},L:{a:"#c9c6e6",b:"#2a2352",va:"#8f86c8",vb:"#7a5be0",r:.1,f:"#15122a",ft:"#7f74ff",em:"#1c0d60"},acc:"#7af0ff",part:{n:420,c:"#bfd4ff",m:3,s:.04},shard:["#f1edff","#4a35a0"],ui:"#6a3fc0"}};function au(n,t){let e=fn[n];return new se(new Yn(90,48,32),new he({side:Qe,depthWrite:!1,uniforms:{t},vertexShader:ov,fragmentShader:`varying vec3 d0;varying vec3 d;uniform float t;${un}${lv}
void main(){vec3 d=normalize(d);${e.sky}gl_FragColor=vec4(max(c,0.),1.);${Ts}}`.replace("varying vec3 d0;","")}))}function Td(n,t,e){let i=new Ki,s=fn[n],r=(v,T)=>v+Math.random()*(T-v),a=new ne,o=new mi,l=(v,T,M)=>new O(v,T,M),c=(v,T,M)=>new mi().setFromEuler(new Pi(v,T,M)),u=(v,T,M)=>{let A=new gs(v,T,M.length);return M.forEach(([y,_,b],P)=>A.setMatrixAt(P,a.compose(y,_,b))),A.castShadow=!1,A.receiveShadow=!1,i.add(A),A},d=[];if(n==="temple"){let v=new Ge({color:"#d8bfa2",roughness:.75}),T=new Ge({color:"#6b4338",roughness:.85}),M=[];for(let G=0;G<=20;G++){let X=G/20;M.push(new Tt(.62-.13*X**1.6,X*8))}let A=new ia(M,48),y=A.attributes.position;for(let G=0;G<y.count;G++){let X=y.getX(G),it=y.getZ(G),yt=Math.atan2(it,X),wt=1-.075*Math.abs(Math.cos(yt*12))**.6;y.setX(G,X*wt),y.setZ(G,it*wt)}A.computeVertexNormals();let _=[],b=16;for(let G=0;G<b;G++){let X=(G+.5)/b*6.2832,it=14.5;_.push([l(Math.sin(X)*it,-2.2,Math.cos(X)*it),X,G])}let P={3:.45,12:.7,8:.32};u(A,v,_.map(([G,X,it])=>[G,c(0,X,0),l(1.15,P[it]||1,1.15)]));let C=new Ii(1.05,.62,.5,24),U=new Mi(2.2,.34,2.2),H=new ra(.72,.17,10,28).rotateX(Math.PI/2),N=_.filter(G=>!P[G[2]]);u(C,v,N.map(([G,X])=>[l(G.x,5.95,G.z),c(0,X,0),l(1,1,1)])),u(U,v,N.map(([G,X])=>[l(G.x,6.35,G.z),c(0,X,0),l(1,1,1)])),u(H,v,_.map(([G,X])=>[l(G.x,-2.08,G.z),c(0,X,0),l(1.1,1.1,1.1)]));let W=[];for(let G=0;G<b;G++){let X=(G+1)/b*6.2832;P[G]||P[(G+1)%b]||W.push([l(Math.sin(X)*14.25,7,Math.cos(X)*14.25),c(0,X,0),l(1,1,1)])}u(new Mi(5.85,1,1.9),v,W),u(new Mi(6.2,.28,2.4),v,W.map(([G,X,it])=>[l(G.x,7.62,G.z),X,it]));let K=new Ge({roughness:.42});K.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pW=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pW;`+un).replace("#include <color_fragment>",`
float R=length(pW.xz),A=atan(pW.z,pW.x);float ts=.17;float rr=floor(R/ts);float nA=floor(6.2832*(rr+.5));vec2 tc=vec2(fract(R/ts),fract(A/6.2832*nA));float id=h21(vec2(rr,floor(A/6.2832*nA)));float R2=(rr+.5)*ts,A2=(floor(A/6.2832*nA)+.5)/nA*6.2832;
vec3 iv=vec3(.62,.50,.37),tr=vec3(.42,.13,.09),dk=vec3(.09,.06,.075),gr=vec3(.10,.25,.23),oc=vec3(.62,.36,.10);vec3 c=iv;
float wv=sin(A2*24.);if(R2>10.9)c=dk;else if(R2>10.2)c=(R2-10.55)*3.>wv*.75?tr:iv;else if(R2>9.95)c=dk;else if(R2>8.3){float a=abs(fract(A2/6.2832*18.)-.5)*2.;float k=(R2-8.3)/1.65;c=k<1.-a?gr:(k<1.25-a?oc:dk);}else if(R2>8.05)c=dk;else if(R2>7.2){float b=sin(A2*30.+(R2-7.6)*0.);c=abs((R2-7.62)*2.4-b*.6)<.32?tr:(abs((R2-7.62)*2.4+b*.6)<.32?oc:iv*.9);}else if(R2>6.95)c=dk;else c=mix(iv,tr,step(.5,fract(R2*.9+A2/6.2832*8.)));
c*=(.78+.4*id)*.5;float e=min(min(tc.x,1.-tc.x),min(tc.y,1.-tc.y));c*=mix(.42,1.,smoothstep(.03,.12,e));diffuseColor.rgb=c;`)};for(let[G,X]of[[18,-2.45],[11.4,-2.2]]){let it=new se(new Ii(G,G+.5,.5,72),X<-2.3?T:K);it.position.y=X,it.receiveShadow=!0,i.add(it)}let et=[];for(let G=0;G<8;G++){let X=G/8*6.2832+.39;et.push(l(Math.sin(X)*9.6,-1.95,Math.cos(X)*9.6))}u(new Ii(.42,.22,.7,18),new Ge({color:"#7a4a24",metalness:.8,roughness:.45}),et.map(G=>[l(G.x,G.y+.35,G.z),c(0,0,0),l(1,1,1)]));let Y=new he({transparent:!0,depthWrite:!1,blending:Si,side:li,uniforms:{t},vertexShader:"varying vec2 u;varying float s;void main(){u=uv;vec4 c=instanceMatrix*vec4(0.,0.,0.,1.);s=c.x*3.+c.z;vec4 m=modelViewMatrix*c;m.xy+=position.xy*vec2(1.,1.);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;varying float s;uniform float t;${un}void main(){vec2 p=u*2.-1.;p.x+=(vn(vec2(u.y*3.-t*3.+s,s))-.5)*.7*u.y;float w=.62*(1.-u.y)*smoothstep(0.,.14,u.y);float a=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.,.35,u.y+.35*vn(vec2(p.x*3.,u.y*4.-t*4.+s)));gl_FragColor=vec4(mix(vec3(2.6,.55,.08),vec3(3.2,1.9,.6),a*(1.-u.y))*a,a);${Ts}}`});u(new Li(1.1,1.9),Y,et.map(G=>[l(G.x,G.y+1.5,G.z),c(0,0,0),l(1,1,1)]))}else if(n==="ice"){let v=new Ii(0,.5,1,6,1).toNonIndexed();v.computeVertexNormals();let T=new Tn({color:"#a9dcf5",roughness:.08,metalness:0,emissive:"#1a5f86",emissiveIntensity:.55,flatShading:!0,transparent:!0,opacity:.86}),M=[];for(let y=0;y<90;y++){let _=y/90*6.2832+r(-.05,.05),b=r(9.5,20),P=r(1.2,3)*(b/10)**1.3;M.push([l(Math.sin(_)*b,-2.4+P*.45,Math.cos(_)*b),c(r(-.35,.35),r(0,6),r(-.35,.35)),l(r(.6,1.5),P,r(.6,1.5))])}u(v,T,M);let A=new se(new ir(60,64).rotateX(-Math.PI/2),new he({uniforms:{t},vertexShader:"varying vec3 p;varying vec3 v;void main(){p=(modelMatrix*vec4(position,1.)).xyz;v=cameraPosition-p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;varying vec3 v;uniform float t;${un}void main(){float r=length(p.xz);float n=fbm(p.xz*.35);float k=abs(fbm(p.xz*.8+n)-.5);float cr=smoothstep(.03,.0,k);float fr=pow(1.-max(normalize(v).y,0.),3.);vec3 c=mix(vec3(.02,.09,.16),vec3(.10,.30,.42),n);c+=vec3(.35,.75,.9)*cr*.5;c+=vec3(.10,.65,.45)*fr*(.5+.5*vn(p.xz*.15+t*.1));c+=vec3(.6,.8,.95)*smoothstep(.55,.85,fbm3(p.xz*.6+3.))*.45;c=mix(c,vec3(.06,.16,.25),smoothstep(18.,50.,r));gl_FragColor=vec4(c,1.);${Ts}}`}));A.position.y=-2.4,i.add(A)}else if(n==="volcano"){let v=new se(new ir(60,64).rotateX(-Math.PI/2),new he({uniforms:{t},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;uniform float t;${un}void main(){vec2 u=p.xz*.28;float a=t*.05;vec2 q=vec2(fbm(u+a),fbm(u-a+5.));float n=fbm(u*1.5+q*1.9+a*.6);float cr=smoothstep(.36,.50,n);vec3 hot=mix(vec3(1.7,.62,.10),vec3(.85,.11,.012),smoothstep(.20,.40,n));vec3 c=mix(hot,vec3(.035,.018,.018)*(.6+n),cr);c+=vec3(.55,.06,.005)*smoothstep(.60,.44,n)*.3;c=mix(c,vec3(.22,.045,.015),smoothstep(20.,55.,length(p.xz)));gl_FragColor=vec4(c,1.);${Ts}}`}));v.position.y=-2.6,i.add(v);let T=new nr(1,2),M=T.attributes.position;for(let _=0;_<M.count;_++){let b=l(M.getX(_),M.getY(_),M.getZ(_)),P=1+.28*Math.sin(b.x*5.1+b.y*3)*Math.cos(b.z*4.3+b.y*2)+.12*Math.sin(b.x*11+b.z*9);M.setXYZ(_,b.x*P,b.y*P,b.z*P)}T.computeVertexNormals();let A=[];for(let _=0;_<46;_++){let b=_/46*6.2832+r(-.06,.06),P=r(10,24),C=r(.6,1.7)*(P/12);A.push([l(Math.sin(b)*P,-2.6,Math.cos(b)*P),c(r(0,6),r(0,6),r(0,6)),l(C*r(.7,1.2),C*r(.8,2),C)])}u(T,new Ge({color:"#2b1b1b",roughness:.9,flatShading:!0}),A);let y=new se(new Ii(6.6,7.6,2.2,9,3).toNonIndexed(),new Ge({color:"#2a1c1c",roughness:.95,flatShading:!0}));y.geometry.computeVertexNormals(),y.position.y=-1.75,i.add(y)}else{let v=new se(new Yn(9,64,48),new he({uniforms:{t,L:{value:l(-.6,.45,.45).normalize()}},vertexShader:"varying vec3 n;varying vec3 o;varying vec3 v;void main(){o=position/9.;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 n;varying vec3 o;varying vec3 v;uniform float t;uniform vec3 L;${un}void main(){float b=fbm(vec2(o.y*5.+.35*fbm3(o.xz*3.+t*.01),1.));float s=fbm3(vec2(o.y*22.+b*3.,o.x*1.5));vec3 c=mix(vec3(.85,.42,.30),vec3(.98,.80,.58),smoothstep(.3,.7,b));c=mix(c,vec3(.45,.20,.38),smoothstep(.45,.8,s)*.6);float l=max(dot(n,L),0.);c*=l*1.5+.015;float f=pow(1.-max(dot(n,v),0.),3.);c+=vec3(.55,.45,1.)*f*(.25+l);gl_FragColor=vec4(c,1.);${Ts}}`}));v.position.set(-5,11,-62),v.rotation.z=.35,i.add(v);let T=new se(new na(11.5,20,96,1).rotateX(-Math.PI/2),new he({side:li,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;${un}void main(){float r=length(p.xz);float a=fbm3(vec2(r*3.2,1.))*smoothstep(11.5,12.3,r)*smoothstep(20.,18.,r);a*=smoothstep(.02,.1,abs(r-16.2));gl_FragColor=vec4(vec3(.95,.8,.72)*(.6+.5*vn(vec2(r*9.,2.))),a);${Ts}}`}));T.position.copy(v.position),T.rotation.set(.42,0,.32),i.add(T);let M=new nr(1,2),A=M.attributes.position;for(let P=0;P<A.count;P++){let C=l(A.getX(P),A.getY(P),A.getZ(P)),U=1+.25*Math.sin(C.x*4+C.y*3)*Math.cos(C.z*4)+.1*Math.sin(C.x*10+C.z*8);A.setXYZ(P,C.x*U,C.y*U,C.z*U)}M.computeVertexNormals();let y=[];for(let P=0;P<120;P++){let C=Math.random()*6.2832,U=r(12,30),H=r(.1,.7)*(U>18?1.6:1);y.push([l(Math.sin(C)*U,r(-7,-1)+(U-12)*.12,Math.cos(C)*U),c(r(0,6),r(0,6),r(0,6)),l(H,H*r(.6,1),H)])}let _=u(M,new Ge({color:"#6f6590",roughness:.85}),y);d.push(P=>{_.rotation.y+=P*.012,v.rotation.y+=P*.01});let b=new se(new ta(5.4,3.2,8,4,!1).rotateX(Math.PI).toNonIndexed(),new Ge({color:"#2a2350",roughness:.6,metalness:.3,flatShading:!0,emissive:"#3a1a90",emissiveIntensity:.35}));b.geometry.computeVertexNormals(),b.position.y=-2.3,i.add(b)}let h=s.part,f=new be,g=new Float32Array(h.n*3),x=new Float32Array(h.n*4);for(let v=0;v<h.n;v++){g[v*3]=r(-13,13),g[v*3+1]=r(0,12),g[v*3+2]=r(-13,13);for(let T=0;T<4;T++)x[v*4+T]=Math.random()}f.setAttribute("position",new De(g,3)),f.setAttribute("r",new De(x,4));let m=new he({transparent:!0,depthWrite:!1,blending:Si,uniforms:{t,c:{value:av(h.c)},s:{value:h.s},px:{value:900}},vertexShader:`attribute vec4 r;uniform float t,s,px;varying float a;void main(){vec3 p=position;float m=${h.m.toFixed(1)};
  if(m<.5){p.y=mod(p.y+t*(.08+.12*r.x),12.)-1.5;p.x+=sin(t*.4*(.5+r.y)+r.z*6.3)*1.2;p.z+=cos(t*.3+r.w*6.3)*1.2;a=.5+.5*sin(t*(1.+r.x*2.)+r.y*6.3);}
  else if(m<1.5){p.y=mod(p.y-t*(.45+.5*r.x),12.)-2.;p.x=mod(p.x+13.+t*.25+sin(t*.7+r.z*6.3)*.6,26.)-13.;p.z+=cos(t*.5+r.w*6.3)*.6;a=.75;}
  else if(m<2.5){p.y=mod(p.y+t*(.6+1.3*r.x),12.)-2.5;p.x+=sin(t*(1.+r.y)+r.z*6.3)*.7;p.z+=cos(t*(1.+r.x)+r.w*6.3)*.7;a=(1.-p.y/10.)*(.6+.4*sin(t*9.*r.x+r.y*6.3));}
  else{p.x+=sin(t*.05+r.z*6.3)*2.;p.y=p.y-3.+sin(t*.2+r.x*6.3)*.5;a=.4+.6*pow(.5+.5*sin(t*(.6+r.x)+r.y*6.3),4.);}
  a*=smoothstep(-2.5,-1.,p.y)*smoothstep(10.,8.,p.y);vec4 q=modelViewMatrix*vec4(p,1.);gl_PointSize=min(26.,s*(.5+r.w)*px/-q.z);gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);float k=smoothstep(.5,.0,d);gl_FragColor=vec4(c*1.8*k*k*a,1.);${Ts}}`}),p=new _s(f,m);return p.frustumCulled=!1,p.renderOrder=5,i.add(p),{group:i,upd:v=>d.forEach(T=>T(v)),setPx:v=>m.uniforms.px.value=v}}var ou=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ue=(n,t)=>n+Math.random()*(t-n),cc=class{constructor(t,e){this.s=t,this.T=e,this.trauma=0;let i=this.N=2600,s=new be;this.p=new Float32Array(i*3),this.v=new Float32Array(i*3),this.c=new Float32Array(i*4),this.z=new Float32Array(i),this.l=new Float32Array(i),this.L=new Float32Array(i),this.o=new Float32Array(i*2),this.col=new Float32Array(i*3),this.i=0;let r=(c,u,d)=>s.setAttribute(c,new De(u,d).setUsage(Ea));r("position",this.p,3),r("c",this.c,4),r("z",this.z,1),this.pm=new he({transparent:!0,depthWrite:!1,blending:Si,uniforms:{px:{value:900}},vertexShader:"attribute vec4 c;attribute float z;varying vec4 k;uniform float px;void main(){k=c;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=c.a<=0.?0.:min(90.,z*px/-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec4 k;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);a=a*a+smoothstep(.18,.0,d)*.8;gl_FragColor=vec4(k.rgb*a*k.a,1.);${ou}}`}),this.pts=new _s(s,this.pm),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts);let a=this.S=420,o=new sa(1,0);o.scale(1,.7,.55),this.sm=new Ge({roughness:.25,metalness:.05,flatShading:!0}),this.sh=new gs(o,this.sm,a),this.sh.instanceMatrix.setUsage(Ea),this.sh.castShadow=!0,this.sh.frustumCulled=!1,this.sd=[];let l=new ne().makeScale(0,0,0);for(let c=0;c<a;c++)this.sd.push({l:0}),this.sh.setMatrixAt(c,l),this.sh.setColorAt(c,new It(1,1,1));this.si=0,t.add(this.sh),this.rings=[];for(let c=0;c<6;c++){let u=new se(new Li(2,2).rotateX(-Math.PI/2),new he({transparent:!0,depthWrite:!1,blending:Si,uniforms:{k:{value:1},c:{value:new It}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float k;uniform vec3 c;${un}void main(){float r=length(u);float e=k*.92;float a=smoothstep(e-.22*(1.-k*.5),e,r)*smoothstep(e+.035,e,r);float n=.6+.6*vn(vec2(atan(u.y,u.x)*9.,k*6.));gl_FragColor=vec4(c*a*n*(1.-k)*(1.-k)*3.2,1.);${ou}}`}));u.visible=!1,u.renderOrder=4,t.add(u),this.rings.push({m:u,t:9,d:1})}this.beam=new se(new Ii(.5,.5,9,40,1,!0).translate(0,4.5,0),new he({transparent:!0,depthWrite:!1,side:li,blending:Si,uniforms:{k:{value:0},t:e,c:{value:new It}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;varying float f;uniform float k,t;uniform vec3 c;${un}void main(){float n=vn(vec2(u.x*26.,u.y*5.-t*3.))*.6+vn(vec2(u.x*60.,u.y*2.-t*5.))*.5;float a=pow(f,1.6)*(1.-u.y)*(1.-u.y)*(.35+n);gl_FragColor=vec4(c*a*k*2.,1.);${ou}}`})),this.beam.visible=!1,this.beam.renderOrder=4,t.add(this.beam),this.ray=new se(new Ii(1,1,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new Vi({color:16777215,transparent:!0,blending:Si,depthWrite:!1})),this.ray.visible=!1,t.add(this.ray),this.bolts=[];for(let c=0;c<3;c++){let d=new be;d.setAttribute("position",new De(new Float32Array(156),3).setUsage(Ea));let h=[];for(let g=0;g<25;g++)h.push(g*2,g*2+1,g*2+2,g*2+1,g*2+3,g*2+2);d.setIndex(h);let f=new se(d,new Vi({color:new It(3,4,8),transparent:!0,blending:Si,depthWrite:!1,side:li}));f.visible=!1,f.frustumCulled=!1,t.add(f),this.bolts.push(f)}this.bo=null,this.light=new ca(16777215,0,9,1.6),t.add(this.light),this.lk=0,this.ld=3,this._m=new ne,this._q=new mi,this._e=new Pi,this._s=new O,this._p=new O}emit(t,e,i,s,r,a,o,l,c,u=-3,d=1){let h=this.i=(this.i+1)%this.N;this.p.set([t,e,i],h*3),this.v.set([s,r,a],h*3),this.col.set([o.r,o.g,o.b],h*3),this.z[h]=l,this.l[h]=this.L[h]=c,this.o[h*2]=u,this.o[h*2+1]=d}burst(t,e,i,{sp:s=2.5,up:r=1.5,size:a=.09,life:o=.9,grav:l=-4,drag:c=1.6,spread:u=.1,flat:d=0}={}){for(let h=0;h<e;h++){let f=Math.random()*6.2832,g=ue(-1,1),x=Math.sqrt(1-g*g),m=s*ue(.25,1);this.emit(t.x+ue(-u,u),t.y+ue(0,u),t.z+ue(-u,u),Math.cos(f)*x*m,(d?Math.abs(g)*.25:g)*m+r*ue(.3,1),Math.sin(f)*x*m,i,a*ue(.4,1.3),o*ue(.5,1.2),l,c)}}dust(t,e,i=26,s=1.7){for(let r=0;r<i;r++){let a=r/i*6.2832+ue(-.1,.1),o=s*ue(.6,1);this.emit(t.x+Math.cos(a)*.3,.05,t.z+Math.sin(a)*.3,Math.cos(a)*o,ue(.1,.6),Math.sin(a)*o,e,ue(.05,.13),ue(.4,.8),-.6,3.2)}}shards(t,e,i,s,r,a=2.4){let o=t.attributes.position,l=t.attributes.normal,c=this._p;for(let u=0;u<s;u++){let d=Math.random()*o.count|0,h=this.si=(this.si+1)%this.S,f=this.sd[h];c.fromBufferAttribute(o,d).applyMatrix4(e),f.x=c.x,f.y=c.y,f.z=c.z;let g=l.getX(d),x=l.getZ(d);f.vx=g*ue(.4,1.6)+r.x*a*ue(.3,1.1)+ue(-.6,.6),f.vy=ue(.6,3.2)+c.y*.9,f.vz=x*ue(.4,1.6)+r.z*a*ue(.3,1.1)+ue(-.6,.6),f.a=[ue(0,6),ue(0,6),ue(0,6)],f.w=[ue(-9,9),ue(-9,9),ue(-9,9)],f.s=ue(.025,.085),f.l=ue(1.3,2.4),this.sh.setColorAt(h,i)}this.sh.instanceColor.needsUpdate=!0}ring(t,e,i=2.2,s=.7){let r=this.rings.reduce((a,o)=>a.t/a.d>o.t/o.d?a:o);r.t=0,r.d=s,r.m.position.set(t.x,.03,t.z),r.m.scale.setScalar(i),r.m.material.uniforms.c.value.copy(e),r.m.visible=!0}flash(t,e,i=30,s=5){this.light.position.set(t.x,t.y??1.2,t.z),this.light.color.copy(e),this.lk=i*.3,this.ld=s}strike(t,e,i=.5,s){this.bo={a:t.clone(),b:e.clone(),t:i,n:0},s&&this.bolts.forEach(r=>r.material.color.copy(s).multiplyScalar(5))}shake(t){this.trauma=Math.min(1,this.trauma+t)}get busy(){return this.active}update(t,e){let i=!1,{p:s,v:r,c:a,l:o,L:l,o:c,col:u}=this;for(let h=0;h<this.N;h++){if(o[h]<=0){a[h*4+3]&&(a[h*4+3]=0);continue}i=!0,o[h]-=t;let f=h*3,g=Math.exp(-c[h*2+1]*t);r[f]*=g,r[f+1]=r[f+1]*g+c[h*2]*t,r[f+2]*=g,s[f]+=r[f]*t,s[f+1]+=r[f+1]*t,s[f+2]+=r[f+2]*t,s[f+1]<.02&&Math.abs(s[f])<4.6&&Math.abs(s[f+2])<4.6&&r[f+1]<0&&(s[f+1]=.02,r[f+1]*=-.35);let x=Math.max(0,o[h]/l[h]);a[h*4]=u[f],a[h*4+1]=u[f+1],a[h*4+2]=u[f+2],a[h*4+3]=Math.min(1,x*2)}if(i||this._pa){let h=this.pts.geometry.attributes;h.position.needsUpdate=h.c.needsUpdate=h.z.needsUpdate=!0}this._pa=i;let d=!1;for(let h=0;h<this.S;h++){let f=this.sd[h];if(f.l<=0)continue;d=!0,f.l-=t,f.vy-=9.5*t,f.x+=f.vx*t,f.y+=f.vy*t,f.z+=f.vz*t,f.y<.03&&Math.abs(f.x)<4.7&&Math.abs(f.z)<4.7&&(f.y=.03,f.vy=Math.abs(f.vy)*.38,f.vx*=.7,f.vz*=.7,f.w=f.w.map(x=>x*.6));for(let x=0;x<3;x++)f.a[x]+=f.w[x]*t;let g=f.l<=0?0:f.s*Math.min(1,f.l*2.2);this._m.compose(this._p.set(f.x,f.y,f.z),this._q.setFromEuler(this._e.set(...f.a)),this._s.setScalar(g)),this.sh.setMatrixAt(h,this._m)}d&&(this.sh.instanceMatrix.needsUpdate=!0),this.shActive=d;for(let h of this.rings)if(h.m.visible){i=!0,h.t+=t;let f=h.t/h.d;f>=1?h.m.visible=!1:h.m.material.uniforms.k.value=1-(1-f)**2.2}if(this.lk*=Math.exp(-this.ld*t),this.light.intensity=this.lk<.05?0:this.lk,this.bo){let h=this.bo;if(h.t-=t,h.t<=0)this.bo=null,this.bolts.forEach(f=>f.visible=!1);else if((h.n++&1)===0){let f=new O().subVectors(h.b,h.a),g=new O().crossVectors(f,new O().subVectors(e.position,h.a)).normalize(),x=new O().crossVectors(f,g).normalize();this.bolts.forEach((m,p)=>{m.visible=Math.random()>.18*p;let v=m.geometry.attributes.position,T=v.count/2,M=0,A=0;for(let y=0;y<T;y++){let _=y/(T-1),b=Math.sin(Math.min(1,_*1.02)*Math.PI)**.6;M+=ue(-.14,.14),A+=ue(-.14,.14);let P=(p?.012:.034)*(1.1-_*.4),C=p?1.7:1,U=h.a.x+f.x*_+(g.x*M+x.x*A)*b*C,H=h.a.y+f.y*_+(g.y*M+x.y*A)*b*C,N=h.a.z+f.z*_+(g.z*M+x.z*A)*b*C;v.setXYZ(y*2,U-g.x*P,H-g.y*P,N-g.z*P),v.setXYZ(y*2+1,U+g.x*P,H+g.y*P,N+g.z*P)}v.needsUpdate=!0})}}this.trauma=Math.max(0,this.trauma-t*1.7),this.active=i||d||!!this.bo}};var ee=n=>new It(n),re=(n,t,e)=>new O(n,t,e),Ue=(n,t,e)=>n+(t-n)*e,Ad=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Bt={io:n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,o:n=>1-(1-n)**3,i:n=>n*n*n,l:n=>n,b:n=>1+2.7*(n-1)**3+1.7*(n-1)**2,s:n=>n*n*(3-2*n)},je=n=>re(n.charCodeAt(0)-97-3.5,0,3.5-(n.charCodeAt(1)-49)),La={p:.83,r:.99,n:1.11,b:1.25,q:1.51,k:1.74},cv={p:[.045,.127,.484,.53],r:[.045,.127,.667,.713],n:[.045,.127,-1,-1],b:[.045,.127,.71,.754],q:[.045,.127,.908,.957],k:[.045,.127,.988,1.037]},hv={p:[9,9,0],r:[9,9,0],n:[9,9,0],b:[1.155,9,0],q:[1.335,9,0],k:[1.38,9,0]},hc=class{constructor(t,e){this.cv=t,this.sfx=e,this.T={value:0},this.pcs=new Map,this.tw=new Set,this.scale=1,this.slow=1,this.q=3,this.cine=!0,this.flip=!1;let i=this.r=new ic({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=vs,i.shadowMap.autoUpdate=!1,i.toneMapping=Ms,this.s=new ms,this.cam=new Ye(32,1,.3,200),this.cam.layers.enable(1),this.key=new xs(16777215,3);let s=this.key;s.castShadow=!0,Object.assign(s.shadow.camera,{left:-6.6,right:6.6,top:6.6,bottom:-6.6,near:1,far:24}),s.shadow.bias=-6e-4,s.shadow.normalBias=.018,s.shadow.radius=3,this.s.add(s,s.target),this.hemi=new ar,this.rim=new xs,this.s.add(this.hemi,this.rim),this.noise=this.mkNoise(),this.fx=new cc(this.s,this.T),this.orb={th:0,ph:.82,r:14,x:0,y:0,z:0},this.go={...this.orb},this.ci={w:0,to:0,th:0,ph:1,r:6,x:0,y:.6,z:0},this.zoom=1,this.menuSpin=0,this.H=new Float32Array(256),this.Ht=new Float32Array(256),this.hd=new Uint8Array(256),this.htex=new Xn(this.hd,8,8),this.htex.needsUpdate=!0,this.refl=new Re(4,4,{type:ze}),this.rcam=new Ye,this.rm=new ne,this.shK=2,this.ft=[],this.pads={t:70,b:120}}mkNoise(){let e=new Uint8Array(262144),i=(a,o)=>{let l=[];for(let c=0;c<a*a;c++)l.push((Math.sin(c*127.1+o*311.7)*43758.5453%1+1)%1);return(c,u)=>{c*=a/256,u*=a/256;let d=c|0,h=u|0,f=c-d,g=u-h,x=f*f*(3-2*f),m=g*g*(3-2*g),p=(v,T)=>l[T%a*a+v%a];return Ue(Ue(p(d,h),p(d+1,h),x),Ue(p(d,h+1),p(d+1,h+1),x),m)}},s=[0,1].map(a=>[4,8,16,32,64,128].map((o,l)=>[i(o,l+a*9+1),.5**(l+1)]));for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=(a*256+o)*4,c=0,u=0,d=0;for(let[h,f]of s[0]){let g=h(o,a);c+=g*f,u+=Math.abs(g-.5)*2*f}for(let[h,f]of s[1])d+=h(o,a)*f;e[l]=c*255,e[l+1]=u*255,e[l+2]=d*255,e[l+3]=255}let r=new Xn(e,256,256);return r.wrapS=r.wrapT=Js,r.minFilter=Pn,r.magFilter=Je,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}load(t){let e=new DataView(t),i=e.getUint32(0,!0),s=4,r=[];for(let a=0;a<i;a++)r.push([String.fromCharCode(e.getUint8(s)),e.getUint32(s+4,!0),e.getUint32(s+8,!0)]),s+=12;this.geo={};for(let[a,o,l]of r){let c=new Int16Array(t,s,o*3),u=new Float32Array(o*3);for(let m=0;m<o*3;m++)u[m]=c[m]*2/32767;s+=o*6;let d=new Int8Array(t,s,o*4),h=new Int8Array(o*4),f=new Uint8Array(o);for(let m=0;m<o;m++)h[m*4]=d[m*4],h[m*4+1]=d[m*4+1],h[m*4+2]=d[m*4+2],f[m]=Math.max(0,d[m*4+3])*2;s+=o*4;let g=new Uint16Array(t,s,l*3);s+=l*6,s=s+3&-4;let x=new be;x.setAttribute("position",new De(u,3)),x.setAttribute("normal",new $r(new Xr(h,4),3,0,!0)),x.setAttribute("ao",new De(f,1,!0)),x.setIndex(new De(g,1)),x.computeBoundingSphere(),this.geo[a]=x}}mat(t,e){let i=fn[this.world][e],s=this.q>=2,r=s?Tn:Ge,a=new r({color:i.c,roughness:i.r,metalness:0});s&&(a.clearcoat=.55,a.clearcoatRoughness=.12,i.ir&&(a.iridescence=.85,a.iridescenceIOR=1.45));let[o,l,c,u]=cv[t],d=hv[t],h=a.userData.u={uN:{value:this.noise},uV:{value:ee(i.v)},uTr:{value:ee(i.t)},uEm:{value:ee(i.em)},uVs:{value:i.vs},uB:{value:new fe(o,l,c,u)},uTp:{value:new Tt(d[0],d[1])},uDis:{value:0},uGl:{value:new It(0,0,0)},uSd:{value:Math.random()*9},uT:this.T,uAc:{value:ee(fn[this.world].acc)},uLv:{value:this.world==="volcano"&&e==="b"?1:0},uRim:{value:ee(fn[this.world].rim[0])}};return a.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAo;varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAo=ao;vOb=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;varying vec3 vOb;uniform sampler2D uN;uniform vec3 uV,uTr,uEm,uGl,uAc,uRim;uniform float uVs,uDis,uSd,uT,uLv;uniform vec4 uB;uniform vec2 uTp;float gTr,gVn,gDs;
float bnd(float y,float a,float b){float w=fwidth(y)*.8+.0008;return smoothstep(a-w,a+w,y)*smoothstep(b+w,b-w,y);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 nu=vec2(vOb.x*.55+vOb.z*.42,vOb.y*.5+vOb.z*.21)+uSd;vec3 n1=texture2D(uN,nu).rgb;vec3 n2=texture2D(uN,nu*2.3+n1.r*.35).rgb;gDs=n2.r*.62+n1.b*.38;
if(uDis>0.&&gDs<uDis*.86+.06*step(.001,uDis))discard;
gVn=smoothstep(.36,.12,n1.g*.6+n2.g*.4);float cl=smoothstep(.35,.7,n1.b);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.13*cl),uV,gVn*uVs);
gTr=max(max(bnd(vOb.y,uB.x,uB.y),bnd(vOb.y,uB.z,uB.w)),smoothstep(uTp.x-.002,uTp.x+.002,vOb.y));diffuseColor.rgb=mix(diffuseColor.rgb,uTr,gTr);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor+gVn*.08,.2,gTr);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,1.,gTr);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);
totalEmissiveRadiance+=uEm*mix(1.,gVn*(1.6+.8*sin(uT*1.6+uSd*3.+vOb.y*5.)),uLv)*(1.-gTr)*(uLv>.5?1.1:1.)+uRim*fr*.13*vAo+uGl*(.25+fr*1.6);
if(uDis>0.){float e=smoothstep(uDis*.86+.19,uDis*.86+.06,gDs);totalEmissiveRadiance+=uAc*e*e*7.;}`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vAo;reflectedLight.indirectSpecular*=mix(vAo,1.,.15);reflectedLight.directDiffuse*=mix(vAo,1.,.55);")},a.customProgramCacheKey=()=>"pc"+s+!!i.ir,a}buildBoard(){let t=fn[this.world],e=t.L,i=new Ki,s=this.q>=2,r=new(s?Tn:Ge)({color:"#fff",roughness:e.r,metalness:0});s&&(r.clearcoat=.4,r.clearcoatRoughness=.08);let a=this.bu={uN:{value:this.noise},uA:{value:ee(e.a)},uB:{value:ee(e.b)},uVA:{value:ee(e.va)},uVB:{value:ee(e.vb)},uEm:{value:ee(e.em)},uH:{value:this.htex},uT:this.T,uAc:{value:ee(t.acc)},uR:{value:this.refl.texture},uRM:{value:this.rm},uRk:{value:this.q>=3?1:0}};r.onBeforeCompile=m=>{Object.assign(m.uniforms,a),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec4 vRf;uniform mat4 uRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vRf=uRM*vec4(vW,1.);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec4 vRf;uniform sampler2D uN,uH,uR;uniform vec3 uA,uB,uVA,uVB,uEm,uAc;uniform float uT,uRk;float gV,gG,gD;vec3 gHl;`).replace("#include <color_fragment>",`
vec2 bp=vW.xz+4.;vec2 ce=clamp(floor(bp),0.,7.),bf=bp-ce;gD=mod(ce.x+ce.y,2.);float hs=fract(sin(dot(ce,vec2(12.98,78.23)))*43758.5);vec2 nu=(bp*.16+hs*7.);if(hs>.5)nu=nu.yx;vec3 n1=texture2D(uN,nu).rgb,n2=texture2D(uN,nu*2.7+n1.r*.3).rgb;gV=smoothstep(.34,.13,n1.g*.6+n2.g*.4);
vec3 bs=mix(uA*(1.-.16*n1.b),uB*(.72+.6*n1.b),gD);diffuseColor.rgb=mix(bs,mix(uVA,uVB,gD),gV*.7);vec2 ed=min(bf,1.-bf);float e=min(ed.x,ed.y);gG=smoothstep(.0,.022,e);diffuseColor.rgb*=mix(.25,1.,gG);
vec4 h=texture2D(uH,(ce+.5)/8.);vec2 q=bf-.5;float r=length(q);float pu=.5+.5*sin(uT*3.2);vec2 aq=abs(q);float bx=max(aq.x,aq.y);float bord=smoothstep(.40,.47,bx)*smoothstep(.5,.485,bx);
gHl=uAc*(min(h.r,.45)*1.1*(.16+.55*smoothstep(.25,.5,bx))+max(h.r-.45,0.)*(1.2*bord+.35*(.6+.4*pu)));
float dot_=clamp(h.g*2.,0.,1.)*(1.-clamp(h.g*2.-1.,0.,1.)),cap=clamp(h.g*2.-1.,0.,1.);
gHl+=uAc*dot_*(1.7*smoothstep(.15,.12,r)+.75*smoothstep(.03,.0,abs(r-(.15+.22*fract(uT*.55))))*(1.-fract(uT*.55)));
gHl+=mix(uAc,vec3(1.,.25,.10),.75)*cap*(2.4*smoothstep(.04,.0,abs(r-.42-.02*pu))+.35);
gHl+=vec3(.15,.85,1.)*h.b*(1.8*bord+.5*pu*smoothstep(.1,.5,bx));gHl+=vec3(1.7,.06,.03)*h.a*(.35+.75*pu)*(.3+smoothstep(.1,.5,r)*.9);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 sg=sign(bf-.5);vec2 k=smoothstep(.035,.0,ed)*sg*.5;vec3 wn=normalize(vec3(k.x,1.,k.y));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.8,roughnessFactor+gV*.08+n2.b*.08,gG);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gHl+uEm*gD*gV*(.9+.5*sin(uT*1.3+hs*20.));`).replace("#include <opaque_fragment>",`if(uRk>0.){vec2 ru=vRf.xy/vRf.w;ru+=(n2.rb-.5)*.012;vec3 rf=texture2D(uR,ru).rgb;float f=.10+.62*pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.5);outgoingLight=mix(outgoingLight,rf,f*gG*mix(.75,1.,gD)*uRk);}
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"bd"+s;let o=new se(new Li(8,8).rotateX(-Math.PI/2),r);o.receiveShadow=!0,o.layers.set(1),i.add(o),this.board=o;let l=new Tn({color:e.f,roughness:.28,clearcoat:.5,clearcoatRoughness:.15}),c=new Ge({color:e.ft,metalness:1,roughness:.24}),u=(m,p,v,T,M,A=0)=>{let y=new se(m,p);return y.position.set(v,T,M),y.rotation.y=A,y.receiveShadow=!0,y.castShadow=!1,y.layers.set(1),i.add(y),y},d=new Es(9.5,.42,.72,4,.09);for(let m=0;m<4;m++){let p=m*Math.PI/2;u(d,l,Math.sin(p)*4.4,-.17,Math.cos(p)*4.4,p),u(new Mi(8.12,.05,.06),c,Math.sin(p)*4.03,.005,Math.cos(p)*4.03,p),u(new Es(9.62,.09,.05,2,.02),c,Math.sin(p)*4.76,-.2,Math.cos(p)*4.76,p);let T=u(new Yn(.2,28,20),c,Math.sin(p+Math.PI/4)*6.24,.08,Math.cos(p+Math.PI/4)*6.24);T.castShadow=!0}u(new Es(9.3,.5,9.3,3,.12),l,0,-.5,0),u(new Es(10.1,.3,10.1,3,.1),l,0,-.86,0);let h=document.createElement("canvas");h.width=1024,h.height=128;let f=h.getContext("2d");f.font="700 84px Heebo, sans-serif",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#fff","abcdefgh".split("").forEach((m,p)=>{f.fillText(m,32+p*64,68),f.fillText(p+1,544+p*64,68)});let g=new Jr(h);g.colorSpace=oi,g.anisotropy=8;let x=new Vi({map:g,transparent:!0,color:ee(e.ft).multiplyScalar(1.1),depthWrite:!1});this.lab=[];for(let m=0;m<8;m++)for(let p of[1,-1])for(let v of[0,1]){let T=new Li(.26,.26),M=(v*8+m)/16,A=T.attributes.uv;for(let _=0;_<4;_++)A.setX(_,M+A.getX(_)/16);T.rotateX(-Math.PI/2);let y=new se(T,x);y.layers.set(1),y.position.set(v?p*4.42:m-3.5,.044,v?3.5-m:p*4.42),y.renderOrder=2,i.add(y),this.lab.push(y)}return i}setWorld(t){let e=fn[t];this.world=t;let i=u=>{u&&(this.s.remove(u),u.traverse(d=>{d.geometry&&d.geometry.dispose(),d.material&&[].concat(d.material).forEach(h=>h.dispose())}))};i(this.dome),i(this.sc?.group),i(this.bg),this.dome=au(t,this.T),this.s.add(this.dome),this.sc=Td(t,this.T,this.noise),this.sc.group.traverse(u=>{u.isPoints||u.layers.set(1)}),this.s.add(this.sc.group),this.bg=this.buildBoard(),this.s.add(this.bg),this.key.color.set(e.key[0]),this.key.intensity=e.key[1],this.key.position.set(...e.key[2]),this.hemi.color.set(e.fill[0]),this.hemi.groundColor.set(e.fill[1]),this.hemi.intensity=e.fill[2],this.rim.color.set(e.rim[0]),this.rim.intensity=e.rim[1],this.rim.position.set(...e.rim[2]),this.r.toneMappingExposure=e.exp;let s=new ms,r=au(t,this.T);s.add(r);let a=(u,d,h,f,g,x,m)=>{let p=new se(new Li(h,f),new Vi({color:ee(u).multiplyScalar(d),side:2}));p.position.set(g,x,m),p.lookAt(0,0,0),s.add(p)};a(e.key[0],7,9,6,...e.key[2].map(u=>u*2.2)),a("#ffffff",3.2,16,3,0,17,3),a(e.rim[0],5,3,12,...e.rim[2].map(u=>u*2)),a("#ffffff",1.6,5,9,15,6,8);let o=new fr(this.r),l=this.r.toneMapping;this.r.toneMapping=Ni;let c=this.env;this.env=o.fromScene(s,.015,.1,200),this.r.toneMapping=l,o.dispose(),c&&c.dispose(),this.s.environment=this.env.texture,this.s.environmentIntensity=.75,this.fx.sm.color.set("#fff");for(let u of this.pcs.values())u.m.material.dispose(),u.m.material=this.mat(u.t,u.c);this.thumbs=null,this.resize(),this.dirty()}quality(t){this.q=t;let e=this.world;if(this.comp&&(this.comp.dispose(),this.comp=null),this.key.shadow.mapSize.setScalar(t>=2?2048:1024),this.key.shadow.map&&(this.key.shadow.map.dispose(),this.key.shadow.map=null),t>=1){let i=new Re(4,4,{type:ze,samples:t>=2?4:0}),s=this.comp=new ac(this.r,i);s.addPass(new oc(this.s,this.cam)),this.bloom=new _r(new Tt(4,4),.42,.62,.92),s.addPass(this.bloom),s.addPass(new lc),this.gr=new gr({uniforms:{tDiffuse:{value:null},v:{value:1},f:{value:0},fc:{value:new It(1,1,1)},ab:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float v,f,ab;uniform vec3 fc;void main(){vec2 d=u-.5;vec3 c;if(ab>.001){c.r=texture2D(tDiffuse,u+d*ab*.03).r;c.g=texture2D(tDiffuse,u).g;c.b=texture2D(tDiffuse,u-d*ab*.03).b;}else c=texture2D(tDiffuse,u).rgb;float k=dot(d,d);c*=1.-v*k*.85;c=mix(c,c*c*(3.-2.*c),.18);c=mix(c,fc,f);gl_FragColor=vec4(c,1.);}"}),s.addPass(this.gr)}else this.gr=null;e&&this.setWorld(e)}resize(){let t=this.cv.clientWidth||innerWidth,e=this.cv.clientHeight||innerHeight;if(!t||!e)return;let i=Math.min(devicePixelRatio||1,[1,1.25,1.6,2][this.q])*(this.prk||1);this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.comp&&(this.comp.setPixelRatio(i),this.comp.setSize(t,e),this.bloom.setSize(t*i/2,e*i/2)),this.q>=3&&this.refl.setSize(t*i*.5|0,e*i*.5|0),this.cam.aspect=t/e,this.cam.fov=t<e?34:30,this.cam.updateProjectionMatrix();let s=e*i/(2*Math.tan(this.cam.fov*Math.PI/360));this.fx.pm.uniforms.px.value=s,this.sc&&this.sc.setPx(s),this.W=t,this.HH=e,this.fit()}fit(){let t=this.go,e=new Ye(this.cam.fov,this.W/this.HH,.1,200),i=[];if(this.menuSpin){t.r=this.W<this.HH?10.4:9;return}for(let c of[-4.72,4.72])for(let u of[-4.72,4.72])i.push(re(c,0,u),re(c*.8,1.45,u*.8));let s=1-2*this.pads.t/this.HH,r=-1+2*this.pads.b/this.HH,a=6,o=60,l=0;for(let c=0;c<22;c++){let u=(a+o)/2;this.place(e,{...t,r:u,x:0,y:0,z:0});let d=1e9,h=-1e9,f=0;for(let g of i){let x=g.clone().project(e);f=Math.max(f,Math.abs(x.x)),d=Math.min(d,x.y),h=Math.max(h,x.y)}f<.985&&h-d<s-r?(o=u,l=(s+r)/2-(d+h)/2):a=u}this.fr=o,this.yo=l,t.r=o*this.zoom}place(t,e){let i=Math.sin(e.ph);t.position.set(e.x+e.r*i*Math.sin(e.th),e.y+e.r*Math.cos(e.ph),e.z+e.r*i*Math.cos(e.th)),t.up.set(0,1,0),t.lookAt(e.x,e.y,e.z),t.updateMatrixWorld()}side(t,e){this.go.th=t?Math.PI:0,this.go.ph=this.top?.02:this.W<this.HH?.6:.84,this.zoom=1,e&&Object.assign(this.orb,this.go),this.fit(),this.labels(t)}labels(t){this.lab?.forEach(e=>e.rotation.y=t?Math.PI:0)}orbit(t,e){this.go.th-=t*.006,this.go.ph=Ad(this.go.ph-e*.005,.02,1.42),this.user=!0,this.fit()}zoomBy(t){this.zoom=Ad(this.zoom*t,.42,1.35),this.fit()}dirty(t=3){this.shK=Math.max(this.shK,t)}add(t,e,i){let s=new se(this.geo[t],this.mat(t,e));s.castShadow=!0,s.receiveShadow=!0;let r={t,c:e,sq:i,m:s,ry:t==="n"?e==="w"?Math.PI/2-.22:-Math.PI/2-.22:t==="b"?e==="w"?1:1+Math.PI:0};return s.rotation.y=r.ry,s.position.copy(je(i)),this.s.add(s),this.pcs.set(i,r),this.dirty(),r}drop(t){this.s.remove(t.m),t.m.material.dispose(),this.pcs.get(t.sq)===t&&this.pcs.delete(t.sq),this.dirty()}sync(t){let e=new Map;t.forEach(i=>i.forEach(s=>s&&e.set(s.square,s)));for(let[i,s]of[...this.pcs]){let r=e.get(i);!r||r.type!==s.t||r.color!==s.c?this.drop(s):(s.m.position.copy(je(i)),s.m.rotation.set(0,s.ry,0),s.m.scale.setScalar(1))}for(let[i,s]of e)this.pcs.has(i)||this.add(s.type,s.color,i)}clear(){for(let t of[...this.pcs.values()])this.drop(t)}tween(t,e,i=Bt.io){return new Promise(s=>{if(this.instant)return e(1),this.dirty(),s();this.tw.add({t:0,d:t*this.scale,f:e,e:i,r:s})})}wait(t){return this.tween(t,()=>{},Bt.l)}hl(t,e,i=1){let s="rgba".indexOf(t);for(let r=0;r<64;r++)this.Ht[r*4+s]=t==="r"&&i===1?Math.min(this.Ht[r*4+s],.45):0;for(let r of e){let a=(8-+r[1])*8+r.charCodeAt(0)-97;this.Ht[a*4+s]=i}}marks({last:t=[],sel:e=null,legal:i=[],caps:s=[],check:r=null,hint:a=[]}){this.Ht.fill(0);let o=(l,c,u)=>{this.Ht[((8-+l[1])*8+l.charCodeAt(0)-97)*4+c]=u};t.forEach(l=>o(l,0,.45)),e&&o(e,0,1),i.forEach(l=>o(l,1,.5)),s.forEach(l=>o(l,1,1)),a.forEach(l=>o(l,2,1)),r&&o(r,3,1)}glow(t,e,i){t.m.material.userData.u.uGl.value.set(e).multiplyScalar(i)}focus(t,e=7.5,i=1.02,s=.35){if(!this.cine||this.instant||this.top)return;let r=je(t);Object.assign(this.ci,{to:1,x:r.x*.8,y:.55,z:r.z*.8,r:Math.max(e,this.go.r*.5),ph:Math.min(1.12,Math.max(i,this.go.ph)),th:this.go.th+(r.x>0?-s:s)})}unfocus(){this.ci.to=0}shard(t){return ee(fn[this.world].shard[t==="w"?0:1])}get acc(){return ee(fn[this.world].acc)}async dissolve(t,e=.8,i=re(0,0,0),s=70,r=2.4){t.m.updateMatrixWorld(),this.fx.shards(t.m.geometry,t.m.matrixWorld,this.shard(t.c),s,i,r);let a=this.acc,o=t.m.position;this.fx.burst(re(o.x,La[t.t]*.5,o.z),70,a,{sp:2.6,up:1.6,size:.1,life:1,spread:.22});let l=t.m.material.userData.u.uDis;await this.tween(e,c=>{l.value=Math.max(.002,c*1.08)},Bt.o),this.drop(t)}lift(t,e,i){t.m.position.y=e*Math.sin(Math.PI*i)}async settle(t,e=.08){await this.tween(.2,i=>{let s=Math.sin(i*Math.PI)*e;t.m.scale.set(1+s,1-s*1.4,1+s)},Bt.l),t.m.scale.setScalar(1)}async slide(t,e){let i=t.m,s=i.position.clone(),r=je(e),a=s.distanceTo(r),o=r.clone().sub(s).normalize(),l=this.fx,c=this.acc;s.y=0;let u=h=>{i.position.x=Ue(s.x,r.x,h),i.position.z=Ue(s.z,r.z,h)};this.pcs.delete(t.sq),t.sq=e,this.pcs.set(e,t);let d=t.ry;switch(t.t){case"n":this.sfx.whoosh(.5),await this.tween(.62+a*.03,h=>{u(Bt.io(h)),i.position.y=1.75*Math.sin(Math.PI*h)**.85;let f=Math.sin(Math.PI*h*2)*.42;i.rotation.set(0,d,0),i.rotateZ((t.c==="w",1*f))},Bt.l),i.rotation.set(0,d,0),this.sfx.land(1),l.dust(r,ee("#cbb59a").multiplyScalar(.35),34,2.1),l.ring(r,c,1.35,.55),l.shake(.16),await this.settle(t,.11);break;case"b":this.sfx.slide(.45);{let h=re(o.z,0,-o.x);await this.tween(.34+a*.075,f=>{u(f),i.position.y=.12*Math.sin(Math.PI*f);let g=Math.sin(Math.PI*f)*.2;i.rotation.set(0,d,0),i.rotateOnWorldAxis(h,g);for(let x=0;x<2;x++)l.emit(i.position.x+(Math.random()-.5)*.35,.1+Math.random()*1.1,i.position.z+(Math.random()-.5)*.35,-o.x*.5,.35,-o.z*.5,c,.07,.7,.2,1)},Bt.io)}i.rotation.set(0,d,0),this.sfx.place(.7),await this.settle(t,.05);break;case"r":this.sfx.grind(.3+a*.07),await this.tween(.3+a*.085,h=>{if(u(h),Math.random()<.9)for(let f of[-1,1])l.emit(i.position.x+o.z*.26*f,.04,i.position.z-o.x*.26*f,-o.x*1.8+(Math.random()-.5),.7+Math.random(),-o.z*1.8+(Math.random()-.5),ee("#ffb860").multiplyScalar(1.4),.05,.4,-6,1)},h=>h<.5?2*h*h:1-(-2*h+2)**2/2),this.sfx.place(1.15),l.dust(r,ee("#cbb59a").multiplyScalar(.3),20,1.3),l.shake(.08),await this.settle(t,.04);break;case"q":this.sfx.whoosh(.35),this.sfx.shimmer(.3),await this.tween(.46+a*.07,h=>{u(Bt.io(h)),i.position.y=.42*Math.sin(Math.PI*h),i.rotation.y=d+Bt.io(h)*Math.PI*2;let f=h*14;for(let g=0;g<3;g++){let m=f+g*2.09;l.emit(i.position.x+Math.cos(m)*.36,i.position.y+.15+h*1.1*Math.random()+.2,i.position.z+Math.sin(m)*.36,0,.3,0,c,.085,.75,.1,1)}},Bt.l),i.rotation.y=d,this.sfx.place(.9),l.ring(r,c,1.2,.6),await this.settle(t,.06);break;case"k":this.sfx.slide(.4),await this.tween(.5+a*.06,h=>{u(h),i.position.y=.2*Math.sin(Math.PI*h),Math.random()<.6&&l.emit(i.position.x+(Math.random()-.5)*.5,.1+Math.random()*1.5,i.position.z+(Math.random()-.5)*.5,0,.25,0,ee("#ffd27a"),.06,.9,0,1)},Bt.io),this.sfx.place(1.2),l.dust(r,ee("#ffd27a").multiplyScalar(.4),22,1.1),await this.settle(t,.05);break;default:await this.tween(.3+a*.04,h=>{u(h),i.position.y=.3*Math.sin(Math.PI*h)},Bt.io),this.sfx.place(.65),l.dust(r,ee("#cbb59a").multiplyScalar(.18),12,.9),await this.settle(t,.09)}i.position.set(r.x,0,r.z)}async capture(t,e,i){let s=this.pcs.get(i),r=this.fx,a=t.m,o=a.position.clone(),l=je(e),c=je(i),u=c.clone().sub(o).setY(0).normalize(),d=this.acc,h=t.ry;if(o.y=0,!s)return this.slide(t,e);this.focus(i);let f=async(x,m)=>{this.cine&&!this.instant&&(this.slow=x,setTimeout(()=>this.slow=1,m))},g=()=>{this.pcs.delete(t.sq),t.sq=e,this.pcs.set(e,t),a.position.set(l.x,0,l.z),a.rotation.set(0,h,0),a.scale.setScalar(1)};if(this.pcs.delete(i),this.cine&&await this.wait(.18),t.t==="n"){this.sfx.whoosh(.7),await this.tween(.8,p=>{a.position.x=Ue(o.x,l.x,Bt.io(Math.min(1,p*1.12))),a.position.z=Ue(o.z,l.z,Bt.io(Math.min(1,p*1.12))),a.position.y=p<.62?2.9*Bt.o(p/.62):Ue(2.9,La[s.t]*.85,Bt.i((p-.62)/.38)),a.rotation.set(0,h,0),a.rotateZ(Math.sin(p*Math.PI)*.35)},Bt.l),f(.28,420),this.sfx.crash(1),r.flash(re(l.x,1,l.z),d,45,5),r.shake(.55),r.ring(l,d,3.1,.8),r.dust(l,ee("#cbb59a").multiplyScalar(.4),46,3);let x=this.dissolve(s,.45,re(0,0,0),110,0),m=a.position.y;await this.tween(.16,p=>{a.position.y=Ue(m,0,p),s.m.scale.set(1+p*.5,1-p*.8,1+p*.5)},Bt.i),g(),await Promise.all([x,this.settle(t,.14)])}else if(t.t==="b"){this.sfx.charge(.55);let x=re(o.x,1.05,o.z),m=re(c.x,La[s.t]*.55,c.z);await this.tween(.5,M=>{this.glow(t,d,M*2.2);for(let A=0;A<4;A++){let y=Math.random()*6.28,_=.8*(1-M)+.12;r.emit(x.x+Math.cos(y)*_,x.y+(Math.random()-.5)*_,x.z+Math.sin(y)*_,-Math.cos(y)*1.6,0,-Math.sin(y)*1.6,d,.07,.35,0,.5)}},Bt.l);let p=r.ray;p.visible=!0,p.position.copy(x),p.lookAt(m);let v=x.distanceTo(m);this.sfx.beam(.7),r.flash(m,d,38,2.5),f(.4,350);let T=(async()=>{await this.wait(.14),this.sfx.shatter(.8),r.shake(.32),r.ring(c,d,2.3,.7),await this.dissolve(s,.75,u,90,2.2)})();await this.tween(.6,M=>{let A=Math.sin(Math.PI*Math.min(1,M*1.05))*.055+.004;p.scale.set(A,A,v*Math.min(1,M*7)),p.material.color.copy(d).multiplyScalar(3*(1-M*.6)),r.emit(m.x,m.y,m.z,(Math.random()-.5)*4,Math.random()*2.5,(Math.random()-.5)*4,d,.1,.5,-4,1)},Bt.l),p.visible=!1,await T,this.glow(t,"#000",0),await this.slide(t,e)}else if(t.t==="q"){this.sfx.charge(.6);let x=re(c.x+(Math.random()-.5)*2,9,c.z-1.5);await this.tween(.6,v=>{a.position.y=Bt.o(v)*.75,a.rotation.y=h+Bt.i(v)*6.283,this.glow(t,d,v*1.6);for(let T=0;T<3;T++){let M=v*16+T*2.09;r.emit(a.position.x+Math.cos(M)*.45,a.position.y+Math.random()*1.4,a.position.z+Math.sin(M)*.45,0,.9,0,d,.09,.6,0,1)}},Bt.l),this.sfx.thunder(1),r.strike(x,re(c.x,.1,c.z),.55,d),r.flash(re(c.x,1.6,c.z),ee("#dfe8ff").lerp(d,.35),90,3.2),this.gr&&(this.gfl=.16),r.shake(.65),r.ring(c,d,3.4,.9),f(.3,520),await this.tween(.1,()=>{},Bt.l);let m=this.dissolve(s,1,re(0,0,0),120,0);this.sfx.shatter(.9),await this.wait(.42),this.sfx.whoosh(.4);let p=a.position.y;await this.tween(.55,v=>{a.position.x=Ue(o.x,l.x,v),a.position.z=Ue(o.z,l.z,v),a.position.y=Ue(p,0,Bt.i(v))+.3*Math.sin(Math.PI*v),a.rotation.y=h+v*6.283,this.glow(t,d,1.6*(1-v))},Bt.io),g(),this.sfx.place(1),await Promise.all([m,this.settle(t,.06)])}else if(t.t==="r"){let x=o.clone().addScaledVector(u,-.32),m=c.clone().addScaledVector(u,-.55);await this.tween(.32,y=>{a.position.lerpVectors(o,x,y),a.rotation.set(0,h,0),a.rotateOnWorldAxis(re(u.z,0,-u.x),-.16*y)},Bt.o),this.sfx.grind(.35);let p=x.distanceTo(m);await this.tween(.14+p*.035,y=>{a.position.lerpVectors(x,m,y),a.rotation.set(0,h,0),a.rotateOnWorldAxis(re(u.z,0,-u.x),.2);for(let _ of[-1,1])r.emit(a.position.x+u.z*.28*_,.04,a.position.z-u.x*.28*_,-u.x*3,1.4,-u.z*3,ee("#ffb860").multiplyScalar(1.8),.07,.45,-6,1)},Bt.i),f(.25,480),this.sfx.crash(1.2),r.flash(re(m.x,.8,m.z),ee("#ffc27a"),50,5),r.shake(.6),r.ring(c,d,2.6,.7),r.burst(re(m.x+u.x*.25,.6,m.z+u.z*.25),60,ee("#ffb860").multiplyScalar(1.5),{sp:4,up:2,size:.07,life:.6});let v=s.m.position.clone(),T=re(u.z,0,-u.x),M=(async()=>{await this.tween(.3,y=>{s.m.position.copy(v).addScaledVector(u,y*.9),s.m.position.y=Math.sin(y*2)*.55,s.m.rotation.set(0,s.ry,0),s.m.rotateOnWorldAxis(T,y*1.1)},Bt.o),this.sfx.shatter(.8),await this.dissolve(s,.6,u,110,2.6)})();await this.wait(.1);let A=a.position.clone();await this.tween(.3,y=>{a.position.lerpVectors(A,l,y),a.rotation.set(0,h,0),a.rotateOnWorldAxis(T,.2*(1-y))},Bt.o),g(),await M}else if(t.t==="k"){this.sfx.charge(.5);let x=c.clone().addScaledVector(u,-.62);await this.tween(.5,p=>{a.position.lerpVectors(o,x,p),a.position.y=.55*Bt.o(p),this.glow(t,"#ffc55c",p*1.4)},Bt.io),await this.wait(.08),f(.3,450),await this.tween(.13,p=>{a.position.y=.55*(1-p)},Bt.i),this.sfx.crash(1.1),this.sfx.shimmer(.5),r.flash(re(c.x,1.2,c.z),ee("#ffcf73"),60,3.5),r.ring(x,ee("#ffcf73"),3.4,.9),r.shake(.55);let m=this.dissolve(s,.9,u,110,2);this.sfx.shatter(.8),await this.wait(.3),await this.tween(.35,p=>{a.position.lerpVectors(x,l,p),this.glow(t,"#ffc55c",1.4*(1-p))},Bt.io),g(),await m}else{let x=o.clone().addScaledVector(u,-.14),m=c.clone().addScaledVector(u,-.42);await this.tween(.2,M=>{a.position.lerpVectors(o,x,M),a.scale.set(1+.1*M,1-.16*M,1+.1*M)},Bt.o),this.sfx.whoosh(.35);let p=x.distanceTo(m);await this.tween(.24+p*.02,M=>{a.position.lerpVectors(x,m,M),a.position.y=.75*Math.sin(Math.PI*Math.min(1,M*.92)),a.scale.setScalar(1),a.rotation.set(0,h,0),a.rotateOnWorldAxis(re(u.z,0,-u.x),.55*M)},M=>M),f(.35,320),this.sfx.crash(.75),this.sfx.shatter(.6),r.flash(re(c.x,.8,c.z),d,30,6),r.shake(.32),r.ring(c,d,1.8,.6),r.burst(re(m.x+u.x*.2,.6,m.z+u.z*.2),40,ee("#ffd9a0"),{sp:3,size:.07,life:.5});let v=this.dissolve(s,.65,u,80,2.6),T=a.position.clone();await this.tween(.32,M=>{a.position.lerpVectors(T,l,M),a.position.y=Ue(T.y,0,Bt.i(M))+.18*Math.sin(Math.PI*M),a.rotation.set(0,h,0),a.rotateOnWorldAxis(re(u.z,0,-u.x),.55*(1-M))},Bt.io),g(),await Promise.all([v,this.settle(t,.09)])}g(),this.glow(t,"#000",0),this.slow=1,this.unfocus()}async castle(t,e,i,s){let r=this.pcs.get(i),a=r.m.position.clone(),o=je(s),l=this.slide(t,e);await this.wait(.22),this.sfx.whoosh(.5),await this.tween(.62,c=>{r.m.position.lerpVectors(a,o,Bt.io(c)),r.m.position.y=2.1*Math.sin(Math.PI*c)},Bt.l),this.pcs.delete(i),r.sq=s,this.pcs.set(s,r),r.m.position.set(o.x,0,o.z),this.sfx.land(1),this.fx.dust(o,ee("#cbb59a").multiplyScalar(.35),30,1.8),this.fx.ring(o,this.acc,1.6,.6),this.fx.shake(.2),await Promise.all([l,this.settle(r,.08)])}async promote(t,e){let i=this.fx,s=t.m,r=ee("#ffd27a").lerp(this.acc,.35),a=i.beam;this.focus(t.sq,7,1.05),a.position.copy(je(t.sq)),a.material.uniforms.c.value.copy(r),a.visible=!0,this.sfx.promote(),await this.tween(.8,u=>{a.material.uniforms.k.value=u,s.position.y=u*.7,s.rotation.y=t.ry+Bt.i(u)*12.56,this.glow(t,r,u*u*5);for(let d=0;d<4;d++){let h=Math.random()*6.28,f=.2+Math.random()*.5;i.emit(s.position.x+Math.cos(h)*f,0,s.position.z+Math.sin(h)*f,0,2+Math.random()*2.5,0,r,.08,.9,0,.4)}},Bt.l);let o=t.sq,l=t.c;this.drop(t);let c=this.add(e,l,o);i.flash(re(s.position.x,1.4,s.position.z),r,80,2.6),i.ring(a.position,r,3.4,1),i.burst(re(s.position.x,1,s.position.z),130,r,{sp:4,up:2,size:.1,life:1.4}),i.shake(.35),await this.tween(.8,u=>{a.material.uniforms.k.value=1-u,c.m.position.y=.7*(1-Bt.o(u)),c.m.rotation.y=c.ry+(1-Bt.o(u))*9,this.glow(c,r,5*(1-u)**2)},Bt.l),a.visible=!1,c.m.rotation.y=c.ry,c.m.position.y=0,this.glow(c,"#000",0),this.sfx.place(1.1),await this.settle(c,.08),this.unfocus()}async check(t){let e=this.pcs.get(t);e&&(this.sfx.check(),this.fx.ring(je(t),ee("#ff3a1c"),2.4,.8),await this.tween(.7,i=>{this.glow(e,"#ff2a10",Math.sin(i*Math.PI*2)**2*1.5),e.m.position.x=je(t).x+Math.sin(i*38)*.035*(1-i)},Bt.l),e.m.position.copy(je(t)),this.glow(e,"#000",0))}async mate(t,e){let i=this.pcs.get(t),s=this.fx,r=i.m,a=je(t);this.sfx.mate(),!this.instant&&!this.top&&Object.assign(this.ci,{to:1,x:a.x*.85,y:.7,z:a.z*.85,r:Math.max(7,this.go.r*.46),ph:1.12,th:this.go.th+.5,spin:.22});let o=e&&this.pcs.get(e)?.m.position,l=o?a.clone().sub(o).setY(0).normalize():re(1,0,0);l.lengthSq()||l.set(1,0,0),await this.tween(1.1,d=>{this.glow(i,"#ff3010",d*2.2+Math.sin(d*40)*.3),r.position.x=a.x+Math.sin(d*60)*.02*d},Bt.l);let c=re(l.z,0,-l.x),u=a.clone().addScaledVector(l,.3);await this.tween(1.15,d=>{let h=Bt.i(d)*1.5;r.rotation.set(0,i.ry,0),r.rotateOnWorldAxis(c,h);let f=re(0,0,0).addScaledVector(l,-.3).applyAxisAngle(c,h);r.position.copy(u).add(f),r.position.y=Math.max(0,f.y)},Bt.l),this.sfx.crash(1.4),this.sfx.thunder(.6),s.shake(.8),s.ring(a,ee("#ff6a3a"),5,1.3),s.flash(re(a.x,1,a.z),ee("#ff7a4a"),90,2),this.gr&&(this.gfl=.15),s.dust(a,ee("#cbb59a").multiplyScalar(.5),60,3.5),this.sfx.shatter(1),await this.dissolve(i,1.5,l,170,2)}async celebrate(t){let e=[...this.pcs.values()].filter(i=>i.c===t);this.ci.to=0,this.ci.spin=0,e.forEach((i,s)=>{(async()=>{await this.wait(s*.07);for(let r=0;r<3;r++)await this.tween(.45,a=>{i.m.position.y=.5*Math.sin(Math.PI*a),i.m.rotation.y=i.ry+Bt.io(a)*6.283},Bt.l);i.m.position.y=0,i.m.rotation.y=i.ry})()}),this.fire=9}firework(){let t=(Math.random()-.5)*9,e=-(Math.random()*5+1)*(Math.cos(this.go.th)>0?1:-1),i=3.6+Math.random()*2.6,s=ee().setHSL(Math.random(),.9,.6);this.sfx.fire();let r=120;for(let a=0;a<r;a++){let o=1-2*(a+.5)/r,l=a*2.39996,c=Math.sqrt(1-o*o),u=3.3+Math.random()*.5;this.fx.emit(t,i,e,Math.cos(l)*c*u,o*u,Math.sin(l)*c*u,a%5?s:ee("#ffffff"),.14,1.5+Math.random()*.6,-1.4,1.3)}this.fx.flash(re(t,i,e),s,30,3)}async intro(){let t=[...this.pcs.values()],e=this.go.th;Object.assign(this.orb,{th:e+1.9,ph:1.25,r:this.go.r*1.25,y:1}),t.forEach(s=>{s.m.position.y=9,s.m.visible=!1});let i=t.map(s=>(async()=>{let r=je(s.sq),a=Math.abs(r.z)>3?0:1;await this.wait(.35+a*.55+Math.abs(r.x+(s.c==="w"?-4:4))*.075+(s.c==="w"?0:.12)),s.m.visible=!0,await this.tween(.42,o=>{s.m.position.y=8*(1-o),s.m.rotation.y=s.ry+(1-o)*2},Bt.i),s.m.position.y=0,s.m.rotation.y=s.ry,this.sfx.place(.35+Math.random()*.3),this.fx.dust(r,this.acc.multiplyScalar(.45),9,1.1),"kq".includes(s.t)&&(this.fx.ring(r,this.acc,1.8,.7),this.fx.shake(.12)),await this.settle(s,.12)})());await Promise.all(i),this.dirty()}pick(t,e,i,s){let r=[],a=re(t/this.W*2-1,-(e/this.HH*2-1),.5).unproject(this.cam),o=this.cam.position,l=a.sub(o).normalize(),c=null,u=1e9;for(let x of this.pcs.values()){let m=x.m.position,p=.34,v=La[x.t],T=o.x-m.x,M=o.z-m.z,A=l.x*l.x+l.z*l.z,y=T*l.x+M*l.z,_=y*y-A*(T*T+M*M-p*p),b=1e9;if(_>0){b=(-y-Math.sqrt(_))/A;let P=o.y+l.y*b;(P<0||P>v)&&(b=P>v&&l.y<0?(()=>{let C=(v-o.y)/l.y,U=T+l.x*C,H=M+l.z*C;return U*U+H*H<p*p?C:1e9})():1e9)}b<1e9&&r.push([b,x.sq]),b<u&&(u=b,c=x.sq)}let d=-o.y/l.y,h=o.x+l.x*d,f=o.z+l.z*d,g=null;if(d>0&&Math.abs(h)<4&&Math.abs(f)<4&&(g=String.fromCharCode(97+Math.floor(h+4))+(8-Math.floor(f+4))),i){if(c&&i.has(c))return c;if(g&&i.has(g))return g}if(s){let x=r.sort((m,p)=>m[0]-p[0]).find(m=>s.has(m[1]));if(x)return x[1];if(g&&s.has(g))return g}return c||g}ground(t,e,i){let s=re(t/this.W*2-1,-(e/this.HH*2-1),.5).unproject(this.cam),r=this.cam.position,a=s.sub(r).normalize(),o=(i-r.y)/a.y;return re(r.x+a.x*o,i,r.z+a.z*o)}mkThumbs(){if(this.thumbs)return this.thumbs;let t=128,e=new Re(t,t,{samples:4,colorSpace:oi}),i=new ms;i.environment=this.env.texture,i.environmentIntensity=.55;let s=new xs("#fff",2.2);s.position.set(-2,3,3),i.add(s,new ar("#fff","#554",.7));let r=new An(-.62,.62,.62,-.62,.1,10),a=new Uint8Array(t*t*4),o=document.createElement("canvas");o.width=o.height=t;let l=o.getContext("2d"),c={},u=this.r.toneMapping,d=new It;this.r.getClearColor(d);let h=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let f of"wb")for(let g of"pnbrqk"){let x=new se(this.geo[g],this.mat(g,f));x.rotation.y=g==="n"?.35:g==="b"?.6:.1,i.add(x);let m=La[g],p=Math.max(.5,m*.56);r.left=-p,r.right=p,r.top=p,r.bottom=-p,r.position.set(0,m*.5+.75,3),r.lookAt(0,m*.49,0),r.updateProjectionMatrix(),this.r.setRenderTarget(e),this.r.clear(),this.r.render(i,r),this.r.readRenderTargetPixels(e,0,0,t,t,a);let v=l.createImageData(t,t),T=M=>255*Math.min(1,M/255*(f==="b"?.7:1.1))**(1/2.2);for(let M=0;M<t;M++)for(let A=0;A<t;A++){let y=((t-1-M)*t+A)*4,_=(M*t+A)*4;v.data[_]=T(a[y]),v.data[_+1]=T(a[y+1]),v.data[_+2]=T(a[y+2]),v.data[_+3]=a[y+3]}l.putImageData(v,0,0),c[f+g]=o.toDataURL(),i.remove(x),x.material.dispose()}return this.r.setRenderTarget(null),this.r.setClearColor(d,h),e.dispose(),this.thumbs=c}mirror(){let t=this.cam,e=this.rcam;e.copy(t,!1),e.layers.set(0);let i=t.position,s=t.getWorldDirection(re(0,0,0));e.position.set(i.x,-i.y,i.z),e.up.set(0,-1,0);let r=i.clone().add(s);e.up.set(0,1,0),e.lookAt(r.x,-r.y,r.z),e.updateMatrixWorld(),e.projectionMatrix.copy(t.projectionMatrix),this.rm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.rm.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);let a=this.r,o=a.toneMapping,l=this.fx.beam.layers;a.toneMapping=Ni,a.setRenderTarget(this.refl),a.clear(),a.render(this.s,e),a.setRenderTarget(null),a.toneMapping=o}frame(t){let e=Math.min(.1,(t-(this.last||t))/1e3);this.last=t;let i=Math.min(.05,e)*this.slow;this.T.value+=i;for(let f of[...this.tw]){f.t+=i;let g=Math.min(1,f.d?f.t/f.d:1);f.f(f.e(g)),g>=1&&(this.tw.delete(f),f.r())}if((this.tw.size||this.fx.shActive)&&this.dirty(),this.fx.update(i,this.cam),this.sc&&this.sc.upd(i),this.fire>0){let f=this.fire;this.fire-=i,Math.floor(f/.55)!==Math.floor(this.fire/.55)&&this.firework()}let s=!1;for(let f=0;f<256;f++){let g=this.Ht[f]-this.H[f];Math.abs(g)>.004?(this.H[f]+=g*Math.min(1,e*11),s=!0):g&&(this.H[f]=this.Ht[f],s=!0),this.hd[f]=this.H[f]*255}s&&(this.htex.needsUpdate=!0);let r=this.orb,a=this.go,o=this.ci,l=1-Math.exp(-e*(this.user?14:3.2));this.menuSpin&&(this.mt=(this.mt||0)+e,a.th=(this.mb||0)+.12+.5*Math.sin(this.mt*.16));for(let f of["ph","r","x","y","z"])r[f]=Ue(r[f],a[f],l);let c=a.th-r.th;this.user||(c=Math.atan2(Math.sin(c),Math.cos(c))),r.th=a.th-c*(1-l),this.user=this.user&&Math.abs(c)>.002,o.w=Ue(o.w,o.to,1-Math.exp(-e*(o.to?4.2:3))),o.spin&&(o.th+=e*o.spin);let u=o.w,d={th:Ue(r.th,o.th,u),ph:Ue(r.ph,o.ph,u),r:Ue(r.r,o.r,u),x:Ue(r.x,o.x,u),y:Ue(r.y,o.y,u),z:Ue(r.z,o.z,u)};!this.top&&!this.instant&&(d.th+=Math.sin(this.T.value*.23)*.012,d.ph+=Math.sin(this.T.value*.31)*.006),this.place(this.cam,d);let h=this.fx.trauma**2*(this.calm?0:1);if(h>5e-4){let f=t*.03;this.cam.position.x+=Math.sin(f*1.7)*h*.22,this.cam.position.y+=Math.sin(f*2.3+1)*h*.2,this.cam.rotation.z+=Math.sin(f*1.9+2)*h*.02,this.cam.updateMatrixWorld()}if(this.cam.projectionMatrix.elements[9]=-(this.yo||0)*(1-u*.85)*(this.menuSpin?0:1)+(this.menuSpin&&this.W<this.HH?-.14:0),this.cam.projectionMatrix.elements[8]=this.menuSpin&&this.W>=this.HH?.34:0,this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.shK>0&&(this.shK--,this.r.shadowMap.needsUpdate=!0),this.q>=3&&!this.noRef?(this.bu.uRk.value=1,this.mirror()):this.bu.uRk.value=0,this.comp){this.gfl=Math.max(0,(this.gfl||0)-e*1.6);let f=this.gr.uniforms;f.f.value=this.calm?0:this.gfl,f.ab.value=h*2.2,this.comp.render(e)}else this.r.render(this.s,this.cam);if(this.auto&&e>0&&e<.1&&document.visibilityState==="visible"&&(this.ft.push(e),this.ft.length>=100)){let f=this.ft.slice().sort((g,x)=>g-x)[60];this.ft=[],f>1/38&&((this.prk||1)>.8&&this.q>1?(this.prk=.75,this.resize()):this.q>0&&(this.prk=1,this.quality(this.q-1),this.onq&&this.onq(this.q)))}}};var fc=[0,82,337,365,477,1025,0],uv=[0,94,281,297,512,936,0],Nd=[0,0,1,1,2,4,0],Rd=[null,[0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],[-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],[-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],[32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],[-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],[-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14]],fv=[-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43],dv=[0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],hu=[],uu=[];for(let n=0;n<2;n++)for(let t=1;t<7;t++){let e=new Int16Array(128),i=new Int16Array(128);for(let s=0;s<128;s++)if(!(s&136)){let r=s>>4,a=s&7,o=(n?r:7-r)*8+a;e[s]=fc[t]+Rd[t][o],i[s]=uv[t]+(t===1?dv[o]:t===6?fv[o]:Rd[t][o]>>1)}hu[n*8+t]=e,uu[n*8+t]=i}var Ud=[31,33,14,18,-31,-33,-14,-18],Fd=[15,17,-15,-17],Od=[1,-1,16,-16],Bd=[...Fd,...Od],As=1070372,yr=()=>(As^=As<<13,As^=As>>>17,As^=As<<5,As|0),fu=[],du=[];for(let n=0;n<16;n++)fu.push(Int32Array.from({length:128},yr)),du.push(Int32Array.from({length:128},yr));var dc=yr(),pc=yr(),xr=Array.from({length:16},()=>[yr(),yr()]),zd=".pnbrqk",ye=new Uint8Array(128),pu=[0,0],Te=0,Bi=0,Nn=-1,hi=0,ti=0,_c=0,xc=0,Oa=0,Oi=0,ji=[],lu=0,cu=0,Un=!1,Dn=(n,t)=>{ye[n]=t,hi^=fu[t][n],ti^=du[t][n];let e=t>>3,i=e?-1:1;_c+=i*hu[t][n],xc+=i*uu[t][n],Oa+=Nd[t&7],(t&7)===6&&(pu[e]=n)},is=n=>{let t=ye[n];ye[n]=0,hi^=fu[t][n],ti^=du[t][n];let e=t>>3?-1:1;return _c-=e*hu[t][n],xc-=e*uu[t][n],Oa-=Nd[t&7],t};function pv(n){ye.fill(0),hi=ti=_c=xc=Oa=0,ji=[],Oi=0;let[t,e,i,s]=n.split(" "),r=7,a=0;for(let o of t)if(o==="/")r--,a=0;else if(o>"0"&&o<"9")a+=+o;else{let l=o.toLowerCase();Dn(r*16+a,zd.indexOf(l)+(l===o?8:0)),a++}Te=e==="b"?1:0,Bi=(i.includes("K")?1:0)|(i.includes("Q")?2:0)|(i.includes("k")?4:0)|(i.includes("q")?8:0),Nn=s&&s!=="-"?(s.charCodeAt(1)-49)*16+s.charCodeAt(0)-97:-1,Te&&(hi^=dc,ti^=pc),hi^=xr[Bi][0],ti^=xr[Bi][1]}function Da(n,t){let e=t*8;if(t===0){if(ye[n-15]===1&&!(n-15&136)||ye[n-17]===1&&!(n-17&136))return!0}else if(!(n+15&136)&&ye[n+15]===9||!(n+17&136)&&ye[n+17]===9)return!0;for(let i of Ud){let s=n+i;if(!(s&136)&&ye[s]===e+2)return!0}for(let i=0;i<8;i++){let s=Bd[i],r=n+s,a=0;for(;!(r&136);){let o=ye[r];if(o){if(o>>3===t){let l=o&7;if(l===5||l===(i<4?3:4)||l===6&&!a)return!0}break}r+=s,a++}}return!1}function vc(n){let t=[],e=Te*8,i=Te^1;for(let s=0;s<120;s++){if(s&136){s+=7;continue}let r=ye[s];if(!r||r>>3!==Te)continue;let a=r&7;if(a===1){let o=Te?-16:16,l=Te?1:6,c=Te?6:1,u=s>>4,d=s+o,h=(f,g)=>{u===l?(t.push(s|f<<7|81920|g<<17),n||t.push(s|f<<7|32768|g<<17,s|f<<7|65536|g<<17,s|f<<7|49152|g<<17)):t.push(s|f<<7|g<<17)};ye[d]||((!n||u===l)&&h(d,0),!n&&u===c&&!ye[d+o]&&t.push(s|d+o<<7|8<<17));for(let f of[o-1,o+1])d=s+f,!(d&136)&&(ye[d]&&ye[d]>>3===i?h(d,1):d===Nn&&t.push(s|d<<7|3<<17))}else{let o=a===2?Ud:a===3?Fd:a===4?Od:Bd,l=a>2&&a<6;for(let c of o){let u=s+c;for(;!(u&136);){let d=ye[u];if(d){d>>3===i&&t.push(s|u<<7|1<<17);break}if(n||t.push(s|u<<7),!l)break;u+=c}}if(a===6&&!n){let c=Te*112;s===c+4&&!Da(s,i)&&(Bi&(Te?4:1)&&!ye[c+5]&&!ye[c+6]&&!Da(c+5,i)&&t.push(s|c+6<<7|4<<17),Bi&(Te?8:2)&&!ye[c+3]&&!ye[c+2]&&!ye[c+1]&&!Da(c+3,i)&&t.push(s|c+2<<7|4<<17))}}}return t}var ns=new Uint8Array(128).fill(15);ns[0]=13;ns[7]=14;ns[4]=12;ns[112]=7;ns[119]=11;ns[116]=3;function Ua(n){let t=n&127,e=n>>7&127,i=n>>14&7,s=n>>17;ji.push([n,0,Bi,Nn,hi,ti]);let r=ji[ji.length-1];s&2?r[1]=is(e+(Te?16:-16)):s&1&&(r[1]=is(e));let a=is(t);return Dn(e,i?Te*8+i:a),s&4&&(e>t?Dn(e-1,is(e+1)):Dn(e+1,is(e-2))),hi^=xr[Bi][0],ti^=xr[Bi][1],Bi&=ns[t]&ns[e],hi^=xr[Bi][0],ti^=xr[Bi][1],Nn=s&8?t+e>>1:-1,Te^=1,hi^=dc,ti^=pc,Oi++,Da(pu[Te^1],Te)?(Fa(),!1):!0}function Fa(){let[n,t,e,i,s,r]=ji.pop(),a=n&127,o=n>>7&127,l=n>>17;Te^=1,Oi--;let c=is(o);Dn(a,n>>14&7?Te*8+1:c),l&4&&(o>a?Dn(o+1,is(o-1)):Dn(o-2,is(o+1))),l&2?Dn(o+(Te?16:-16),t):l&1&&Dn(o,t),Bi=e,Nn=i,hi=s,ti=r}function kd(){let n=Math.min(24,Oa),t=(_c*n+xc*(24-n))/24,e=0,i=0,s=new Uint8Array(8),r=new Uint8Array(8);for(let a=0;a<120;a++){if(a&136){a+=7;continue}let o=ye[a];o===1?s[a&7]++:o===9?r[a&7]++:o===3?e++:o===11&&i++}e>1&&(t+=28),i>1&&(t-=28);for(let a=0;a<8;a++)s[a]>1&&(t-=12),r[a]>1&&(t+=12),s[a]&&!s[a-1]&&!s[a+1]&&(t-=11),r[a]&&!r[a-1]&&!r[a+1]&&(t+=11);for(let a=0;a<120;a++){if(a&136){a+=7;continue}let o=ye[a];o===1&&!r[a&7]&&!r[(a&7)-1]&&!r[(a&7)+1]?t+=(a>>4)*6:o===9&&!s[a&7]&&!s[(a&7)-1]&&!s[(a&7)+1]?t-=(7-(a>>4))*6:(o&7)===4&&!(s[a&7]+r[a&7])&&(t+=o>>3?-16:16)}return(Te?-t:t)+12|0}var Rs=1<<18,mc=new Int32Array(Rs),Na=new Int32Array(Rs),Cd=new Int16Array(Rs),Pd=new Int8Array(Rs),Id=new Uint8Array(Rs),gc=[],mu=new Int32Array(16384),mv=(n,t)=>{if(n===t)return 1e9;let e=n&127,i=n>>7&127;if(n>>17&1)return 1e7+(fc[ye[i]&7]||82)*16-fc[ye[e]&7];if(n>>14&7)return 9e6;let s=gc[Oi];return s&&(s[0]===n||s[1]===n)?8e6:mu[e*128+i]},Hd=(n,t)=>{let e=n.map(i=>[mv(i,t),i]);return e.sort((i,s)=>s[0]-i[0]),e.map(i=>i[1])},Vd=()=>{(++lu&2047)===0&&Date.now()>cu&&(Un=!0)};function Gd(n,t){if(Vd(),Un)return 0;let e=kd();if(e>=t||Oi>60)return e;e>n&&(n=e);for(let i of Hd(vc(!0),0)){if(e+(fc[ye[i>>7&127]&7]||82)+200<n&&!(i>>14&7)||!Ua(i))continue;let s=-Gd(-t,-n);if(Fa(),Un)return 0;if(s>=t)return s;s>n&&(n=s)}return n}var gv=()=>{for(let n=ji.length-2;n>=0&&n>=ji.length-40;n-=2)if(ji[n][4]===hi&&ji[n][5]===ti)return!0;return!1};function vr(n,t,e,i){if(Un)return 0;let s=Da(pu[Te],Te^1);if(s&&n++,n<=0)return Gd(t,e);if(Vd(),Oi&&gv())return 0;let r=hi&Rs-1,a=0;if(mc[r]===ti&&(a=Na[r],Pd[r]>=n&&Oi)){let d=Cd[r],h=Id[r];if(Math.abs(d)<28e3&&(h===0||h===1&&d>=e||h===2&&d<=t))return d}if(i&&!s&&n>2&&Oa>3&&kd()>=e){ji.push([0,0,Bi,Nn,hi,ti]),Te^=1,hi^=dc,ti^=pc;let d=Nn;Nn=-1,Oi++;let h=-vr(n-3,-e,-e+1,!1);if(Oi--,Te^=1,hi^=dc,ti^=pc,Nn=d,ji.pop(),Un)return 0;if(h>=e)return h}let o=-32e3,l=0,c=0,u=t;for(let d of Hd(vc(!1),a)){if(!Ua(d))continue;c++;let h=!(d>>17&1)&&!(d>>14&7),f;if(c===1)f=-vr(n-1,-e,-t,!0);else{let g=h&&c>4&&n>2&&!s?1+(c>12?1:0):0;f=-vr(n-1-g,-t-1,-t,!0),f>t&&(g||f<e)&&(f=-vr(n-1,-e,-t,!0))}if(Fa(),Un)return 0;if(f>o&&(o=f,l=d),f>t&&(t=f),t>=e){if(h){let g=gc[Oi]||(gc[Oi]=[0,0]);g[0]!==d&&(g[1]=g[0],g[0]=d),mu[(d&127)*128+(d>>7&127)]+=n*n}break}}return c?(mc[r]=ti,Na[r]=l,Cd[r]=o,Pd[r]=n,Id[r]=o>=e?1:o<=u?2:0,o):s?-3e4+Oi:0}var Ld=n=>String.fromCharCode(97+(n&7))+((n>>4)+1),uc=n=>Ld(n&127)+Ld(n>>7&127)+(n>>14&7?zd[n>>14&7]:"");function Dd(n,t=[]){pv(n);for(let e of t){let i=vc(!1).find(s=>uc(s)===e);if(!i||!Ua(i))return!1}return Oi=0,!0}function gu(n,t,{depth:e=4,ms:i=1e3,noise:s=0,blunder:r=0,rng:a=Math.random}={}){Dd(n,t)||Dd(n),lu=0,Un=!1,cu=Date.now()+i,gc=[],mu.fill(0),mc.fill(0);let o=vc(!1).filter(u=>Ua(u)?(Fa(),!0):!1);if(!o.length)return null;if(r&&a()<r)return{move:uc(o[a()*o.length|0]),score:0};if(s){cu=Date.now()+i*2;let u=null,d=-1e9;for(let h of o){Ua(h);let f=-vr(e-1,-32e3,32e3,!0);if(Fa(),Un)break;let g=Math.sqrt(-2*Math.log(1-a()))*Math.cos(6.283*a());f+=g*s,f>d&&(d=f,u=h)}return{move:uc(u||o[0]),score:d}}let l=o[0],c=0;for(let u=1;u<=e;u++){let d=vr(u,-32e3,32e3,!1);if(Un)break;let h=hi&Rs-1;if(mc[h]===ti&&Na[h]&&o.includes(Na[h])&&(l=Na[h],c=d),Math.abs(d)>29e3)break}return{move:uc(l),score:c,nodes:lu}}var _v=[{own:{depth:1,noise:260,blunder:.42,ms:400}},{own:{depth:1,noise:150,blunder:.2,ms:500}},{own:{depth:1,noise:85,blunder:.08,ms:700}},{own:{depth:2,noise:60,blunder:.05,ms:900}},{elo:1500,ms:500,fb:{depth:3,noise:12,ms:1500}},{elo:1750,ms:600,fb:{depth:4,ms:900}},{elo:2e3,ms:700,fb:{depth:5,ms:1200}},{elo:2350,ms:900,fb:{depth:6,ms:1800}},{elo:2750,ms:1100,fb:{depth:9,ms:2500}},{elo:0,ms:1800,fb:{depth:20,ms:4e3}}],Wd=n=>new Worker(URL.createObjectURL(new Blob([n],{type:"text/javascript"}))),xv=n=>new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=e,document.head.append(i)}),yc=class{constructor(t){this.src=t,this.id=0,this.wait={},this.sf=null,this.sfp=null;try{this.w=Wd(t),this.w.onmessage=e=>{let i=this.wait[e.data.id];delete this.wait[e.data.id],i&&i(e.data.r)},this.w.onerror=()=>{this.w=null;for(let e in this.wait)this.wait[e](void 0),delete this.wait[e]}}catch{this.w=null}}own(t,e,i){return this.w?new Promise(s=>{let r=++this.id;this.wait[r]=a=>s(a===void 0?gu(t,e,{...i,ms:600}):a),this.w.postMessage({id:r,fen:t,moves:e,opt:i})}):new Promise(s=>setTimeout(()=>s(gu(t,e,{...i,ms:Math.min(i.ms,900)})),30))}load(){return this.sfp||(this.sfp=(async()=>{try{window.SFJS||await xv("sf.js");let t=Wd('(()=>{const b=atob("'+window.SFWASM+`"),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);self.fetch=()=>Promise.resolve(new Response(u,{headers:{"content-type":"application/wasm"}}))})();
`+window.SFJS);window.SFWASM=null;let e=null,i=(r,a,o,l)=>new Promise((c,u)=>{let d=setTimeout(()=>{e=null,u(new Error("timeout"))},o);e=h=>{l&&l(h),a.test(h)&&(clearTimeout(d),e=null,c(h))},r.forEach(h=>t.postMessage(h))});t.onmessage=r=>{typeof r.data=="string"&&e&&e(r.data)};let s=new Promise((r,a)=>{t.onerror=()=>a(new Error("worker"))});return await Promise.race([i(["uci"],/^uciok/,2e4),s]),await i(["setoption name Hash value 24","isready"],/^readyok/,8e3),this.sf={w:t,say:i},!0}catch{return this.sf=null,!1}})())}async stock(t,e,{elo:i,ms:s,depth:r}){let a=this.sf,o=0,l=[`setoption name UCI_LimitStrength value ${!!i}`];return i&&l.push(`setoption name UCI_Elo value ${i}`),{move:(await a.say([...l,`position fen ${t}${e.length?" moves "+e.join(" "):""}`,`go movetime ${s}${r?" depth "+r:""}`],/^bestmove/,s+9e3,u=>{let d=/score (cp|mate) (-?\d+)/.exec(u);d&&(o=d[1]==="cp"?+d[2]:Math.sign(+d[2])*(3e4-Math.abs(d[2])))})).split(" ")[1],score:o}}q(t){return this.lock=(this.lock||Promise.resolve()).then(t,t)}best(t,e,i){return this.q(async()=>{let s=_v[t-1];if(s.own)return this.own(e,i,s.own);if(await this.load())try{return await this.stock(e,i,s)}catch{this.sf=null,this.sfp=Promise.resolve(!1)}return this.own(e,i,s.fb)})}hint(t,e){return this.q(async()=>{if(await this.load())try{return await this.stock(t,e,{ms:700})}catch{}return this.own(t,e,{depth:8,ms:1200})})}};var Mc=class{constructor(){this.on=!0,this.mus=!0,this.mv=.55,this.cur=null}init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=this.m=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5;let s=this.g=e.createGain();s.gain.value=.85,s.connect(i).connect(e.destination);let r=e.sampleRate*2,a=this.nb=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let d=0;d<r;d++)o[d]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*2.2,e.sampleRate);for(let d=0;d<2;d++){let h=l.getChannelData(d);for(let f=0;f<h.length;f++)h[f]=(Math.random()*2-1)*(1-f/h.length)**3.2}let c=e.createConvolver();c.buffer=l;let u=this.rv=e.createGain();u.gain.value=.24,u.connect(c).connect(s)}out(t){let e=this.c.createGain();return e.gain.value=t,e.connect(this.g),e.connect(this.rv),e}tone(t,e,i,{type:s="sine",to:r,t:a=0,a:o=.003}={}){if(!this.ok())return;let l=this.c,c=l.currentTime+a,u=l.createOscillator(),d=this.out(0);u.type=s,u.frequency.setValueAtTime(t,c),r&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r),c+e),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(i,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(d),u.start(c),u.stop(c+e+.05),u.onended=()=>d.disconnect()}noise(t,e,{f:i=1e3,to:s,q:r=1,type:a="bandpass",t:o=0,a:l=.004,peak:c=0}={}){if(!this.ok())return;let u=this.c,d=u.currentTime+o,h=u.createBufferSource(),f=u.createBiquadFilter(),g=this.out(0);h.buffer=this.nb,h.loop=!0,f.type=a,f.Q.value=r,f.frequency.setValueAtTime(i,d),s&&f.frequency.exponentialRampToValueAtTime(s,d+t),g.gain.setValueAtTime(1e-4,d),c?g.gain.exponentialRampToValueAtTime(e,d+t*c):g.gain.linearRampToValueAtTime(e,d+l),g.gain.exponentialRampToValueAtTime(1e-4,d+t),h.connect(f).connect(g),h.start(d,Math.random()),h.stop(d+t+.05),h.onended=()=>g.disconnect()}ok(){return this.on&&this.c&&this.c.state==="running"}modal(t,e,i,s=0){t.forEach((r,a)=>this.tone(r*(.985+Math.random()*.03),e/(1+a*.55),i/(1+a*.7),{t:s}))}place(t=1){this.modal([310,742,1390,2230],.16,.26*t),this.noise(.045,.4*t,{f:2400,q:.7}),this.tone(120,.12,.4*t,{to:62})}land(t=1){this.place(t),this.tone(88,.42,.7*t,{to:36}),this.noise(.3,.3*t,{f:260,q:.6,type:"lowpass"})}crash(t=1){this.tone(74,.8,.95*t,{to:27}),this.noise(.5,.75*t,{f:900,to:140,type:"lowpass"}),this.noise(.08,.8*t,{f:3400,q:.5}),this.modal([233,611,1187,1903],.35,.22*t)}shatter(t=1){for(let e=0;e<20;e++){let i=.012*e+Math.random()*.09*(e/6);this.tone(1700+Math.random()*4800,.12+Math.random()*.28,.075*t*(1-e/26),{t:i})}this.noise(.5,.36*t,{f:5200,type:"highpass"});for(let e=0;e<9;e++)this.noise(.03,.13*t,{f:1500+Math.random()*3e3,q:3,t:.18+Math.random()*.75})}whoosh(t=.5){this.noise(t,.26,{f:380,to:1700,q:1.1,peak:.55})}slide(t=.4){this.noise(t,.1,{f:1500,to:950,q:.8,peak:.3})}grind(t=.5){this.noise(t,.34,{f:190,to:300,q:1.3,peak:.6}),this.noise(t,.09,{f:1900,q:2,peak:.5})}shimmer(t=.4){[1318,1568,1975,2637,3136].forEach((e,i)=>this.tone(e,.9,.06*t*2,{t:i*.05}))}charge(t=.5){this.tone(150,t,.17,{type:"sawtooth",to:900,a:t*.8}),this.noise(t,.16,{f:500,to:4200,q:2,peak:.9})}beam(t=.6){for(let e of[440,663,881])this.tone(e,t,.12,{type:"sawtooth",to:e*.72,a:.02});this.noise(t,.2,{f:3800,to:1200,q:1.4})}thunder(t=1){this.noise(.1,1*t,{f:4200,q:.3}),this.noise(1.7,.95*t,{f:700,to:60,type:"lowpass"}),this.tone(58,1.3,.8*t,{to:25});for(let e=0;e<6;e++)this.noise(.09,.35*t,{f:300+Math.random()*900,t:.08+Math.random()*.6})}check(){this.tone(392,.5,.28,{type:"triangle"}),this.tone(415,.6,.24,{type:"triangle",t:.09}),this.tone(98,.6,.5,{to:70})}promote(){[523,659,784,1047,1319,1568,2093].forEach((t,e)=>{this.tone(t,1.1,.15,{t:e*.085,type:"triangle"}),this.tone(t*2,.8,.05,{t:e*.085})})}mate(){this.tone(98,1.6,.55,{to:49,type:"triangle"}),this.tone(147,1.4,.28,{t:.1,type:"triangle"}),this.tone(174.6,1.4,.24,{t:.2,type:"triangle"})}fire(){this.tone(900,.35,.09,{to:180}),this.noise(.7,.42,{f:900,to:200,type:"lowpass",t:.05});for(let t=0;t<8;t++)this.noise(.025,.13,{f:4500,q:2,t:.25+Math.random()*.7})}ui(){this.tone(620,.07,.11,{to:760}),this.noise(.02,.12,{f:3e3})}pick(){this.tone(523,.1,.12,{type:"triangle"}),this.tone(784,.14,.09,{t:.04})}no(){this.tone(180,.13,.16,{type:"triangle",to:140})}tick(){this.tone(1200,.04,.12)}nat(){try{let t=JSON.parse(parent.ParkNative.info()).platform;return t==="android"||t==="ios"}catch{}return!!window.ChessNative}async play(t,e=!0){if(this.name===t&&this.cur&&!this.cur.ended){this.kick();return}this.name=t;let i=this.cur;if(this.cur=null,i&&this.fade(i,0,900,()=>{i.pause(),i._u&&URL.revokeObjectURL(i._u),i.src=""}),!t)return;let s=new Audio;s.loop=e,s.preload="auto",s.volume=0,this.cur=s;let r="music/"+t+".mp3",a=window.MUSB;try{if(a){let o=a[t]||a.var13,l=atob(o),c=new Uint8Array(l.length);for(let u=0;u<c.length;u++)c[u]=l.charCodeAt(u);s.src=s._u=URL.createObjectURL(new Blob([c],{type:"audio/mpeg"}))}else if(this.nat()){let o=await(await fetch(r)).blob();if(this.cur!==s)return;s.src=s._u=URL.createObjectURL(o.type?o:new Blob([o],{type:"audio/mpeg"}))}else s.src=r}catch{s.src=r}this.kick()}kick(){let t=this.cur;!t||!t.src||!this.mus||document.hidden||this.hid||t.play().then(()=>this.fade(t,this.mv*(this.duck||1),1200)).catch(()=>{})}fade(t,e,i,s){clearInterval(t._f);let r=t.volume,a=performance.now();t._f=setInterval(()=>{let o=Math.min(1,(performance.now()-a)/i);t.volume=Math.min(1,Math.max(0,r+(e-r)*o)),o>=1&&(clearInterval(t._f),s&&s())},40)}setMus(t){this.mus=t,this.cur&&(t?this.kick():(clearInterval(this.cur._f),this.cur.pause()))}setVol(t){this.mv=t,this.cur&&(clearInterval(this.cur._f),this.cur.volume=t)}hide(){this.hid=!0,this.cur&&this.cur.pause(),this.c&&this.c.state==="running"&&this.c.suspend()}show(){this.hid=!1,this.c&&this.c.resume(),this.kick()}};var Ze=n=>document.querySelector(n),vv=(()=>{try{return parent!==window&&!!parent.document.querySelector(".bigg")||/nikud/.test(location.hash)}catch{return!1}})(),ss=n=>vv?n:n.replace(/[\u0591-\u05bd\u05bf-\u05c7]/g,""),ht=Object.fromEntries(Object.entries({name:"\u05E7\u05B0\u05E8\u05B7\u05D1 \u05D4\u05B7\u05DE\u05B0\u05BC\u05DC\u05B8\u05DB\u05B4\u05D9\u05DD",by:"\u05E4\u05BC\u05D5\u05BC\u05EA\u05B7\u05BC\u05D7 \u05E2\u05B7\u05DC \u05D9\u05B0\u05D3\u05B5\u05D9 \u05E2\u05DE\u05D9\u05E8 \u05D0\u05D9\u05D1\u05D2\u05D9",sub:"\u05E9\u05B7\u05C1\u05D7\u05B0\u05DE\u05B8\u05D8 \u05D1\u05B0\u05BC\u05D0\u05B7\u05E8\u05B0\u05D1\u05B8\u05BC\u05E2\u05B8\u05D4 \u05E2\u05D5\u05B9\u05DC\u05B8\u05DE\u05D5\u05B9\u05EA",neu:"\u05DE\u05B4\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7 \u05D7\u05B8\u05D3\u05B8\u05E9\u05C1",cont:"\u05DC\u05B0\u05D4\u05B7\u05DE\u05B0\u05E9\u05B4\u05C1\u05D9\u05DA\u05B0",set:"\u05D4\u05B7\u05D2\u05B0\u05D3\u05B8\u05BC\u05E8\u05D5\u05B9\u05EA",about:"\u05D0\u05D5\u05B9\u05D3\u05D5\u05B9\u05EA",who:"\u05DE\u05D5\u05BC\u05DC \u05DE\u05B4\u05D9?",cpu:"\u05DE\u05B7\u05D7\u05B0\u05E9\u05B5\u05C1\u05D1",two:"\u05D7\u05B8\u05D1\u05B5\u05E8 \u05DC\u05B0\u05D9\u05B8\u05D3\u05B4\u05D9",lvl:"\u05E8\u05B8\u05DE\u05B8\u05D4",side:"\u05D4\u05B7\u05E6\u05B6\u05BC\u05D1\u05B7\u05E2 \u05E9\u05B6\u05C1\u05DC\u05B4\u05BC\u05D9",w:"\u05DC\u05B8\u05D1\u05B8\u05DF",b:"\u05E9\u05B8\u05C1\u05D7\u05B9\u05E8",r:"\u05D4\u05B7\u05D2\u05B0\u05E8\u05B8\u05DC\u05B8\u05D4",world:"\u05E2\u05D5\u05B9\u05DC\u05B8\u05DD",clock:"\u05E9\u05B8\u05C1\u05E2\u05D5\u05B9\u05DF",none:"\u05D1\u05B0\u05BC\u05DC\u05B4\u05D9",start:"\u05DE\u05B7\u05EA\u05B0\u05D7\u05B4\u05D9\u05DC\u05B4\u05D9\u05DD!",undo:"\u05E6\u05B7\u05E2\u05B7\u05D3 \u05D0\u05B8\u05D7\u05D5\u05B9\u05E8\u05B8\u05D4",hint:"\u05E8\u05B6\u05DE\u05B6\u05D6",top:"\u05DE\u05B4\u05DC\u05B0\u05DE\u05B7\u05E2\u05B0\u05DC\u05B8\u05D4",tilt:"\u05EA\u05B0\u05BC\u05DC\u05B7\u05EA \u05DE\u05B5\u05DE\u05B7\u05D3",menu:"\u05EA\u05B7\u05BC\u05E4\u05B0\u05E8\u05B4\u05D9\u05D8",me:"\u05D0\u05B2\u05E0\u05B4\u05D9",ck:"\u05E9\u05B7\u05C1\u05D7!",mt:"\u05DE\u05B8\u05D8!",pause:"\u05D4\u05B7\u05E4\u05B0\u05E1\u05B8\u05E7\u05B8\u05D4",back:"\u05DC\u05B7\u05D7\u05B2\u05D6\u05B9\u05E8 \u05DC\u05B7\u05DE\u05B4\u05BC\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7",home:"\u05DC\u05B7\u05EA\u05B7\u05BC\u05E4\u05B0\u05E8\u05B4\u05D9\u05D8 \u05D4\u05B8\u05E8\u05B8\u05D0\u05E9\u05B4\u05C1\u05D9",resign:"\u05DC\u05B0\u05D4\u05B4\u05DB\u05B8\u05BC\u05E0\u05B7\u05E2",moves:"\u05D4\u05B7\u05DE\u05B7\u05BC\u05D4\u05B2\u05DC\u05B8\u05DB\u05B4\u05D9\u05DD",saved:"\u05D4\u05B7\u05DE\u05B4\u05BC\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7 \u05E0\u05B4\u05E9\u05B0\u05C1\u05DE\u05B8\u05E8, \u05D0\u05B6\u05E4\u05B0\u05E9\u05B8\u05C1\u05E8 \u05DC\u05B0\u05D4\u05B7\u05DE\u05B0\u05E9\u05B4\u05C1\u05D9\u05DA\u05B0 \u05D0\u05B7\u05D7\u05B7\u05E8 \u05DB\u05B8\u05BC\u05DA\u05B0.",promo:"\u05D4\u05B6\u05D7\u05B7\u05D9\u05B8\u05BC\u05DC \u05D4\u05B4\u05D2\u05B4\u05BC\u05D9\u05E2\u05B7 \u05DC\u05B7\u05E1\u05BC\u05D5\u05B9\u05E3! \u05DC\u05B0\u05DE\u05B8\u05D4 \u05DC\u05B7\u05D4\u05B2\u05E4\u05B9\u05DA\u05B0 \u05D0\u05D5\u05B9\u05EA\u05D5\u05B9?",q:"\u05DE\u05B7\u05DC\u05B0\u05DB\u05B8\u05BC\u05D4",ro:"\u05E6\u05B0\u05E8\u05B4\u05D9\u05D7\u05B7",bi:"\u05E8\u05B8\u05E5",kn:"\u05E4\u05B8\u05BC\u05E8\u05B8\u05E9\u05C1",win:"\u05E0\u05B4\u05E6\u05B8\u05BC\u05D7\u05D5\u05B9\u05DF!",lose:"\u05D4\u05B7\u05E4\u05B7\u05BC\u05E2\u05B7\u05DD \u05D4\u05B7\u05DE\u05B7\u05BC\u05D7\u05B0\u05E9\u05B5\u05C1\u05D1 \u05E0\u05B4\u05E6\u05B5\u05BC\u05D7\u05B7",draw:"\u05EA\u05B5\u05BC\u05D9\u05E7\u05D5\u05BC",wW:"\u05D4\u05B7\u05DC\u05B8\u05BC\u05D1\u05B8\u05DF \u05E0\u05B4\u05E6\u05B5\u05BC\u05D7\u05B7!",bW:"\u05D4\u05B7\u05E9\u05B8\u05BC\u05C1\u05D7\u05B9\u05E8 \u05E0\u05B4\u05E6\u05B5\u05BC\u05D7\u05B7!",rMate:"\u05D4\u05B7\u05DE\u05B6\u05BC\u05DC\u05B6\u05DA\u05B0 \u05E0\u05B8\u05E4\u05B7\u05DC: \u05DE\u05B8\u05D8.",rTime:"\u05E0\u05B4\u05D2\u05B0\u05DE\u05B7\u05E8 \u05D4\u05B7\u05D6\u05B0\u05BC\u05DE\u05B7\u05DF.",rRes:"\u05DB\u05B0\u05BC\u05E0\u05B4\u05D9\u05E2\u05B8\u05D4.",rStale:"\u05E4\u05B8\u05BC\u05D8: \u05D0\u05B5\u05D9\u05DF \u05DE\u05B7\u05D4\u05B2\u05DC\u05B8\u05DA\u05B0 \u05D7\u05BB\u05E7\u05B4\u05BC\u05D9, \u05D5\u05B0\u05D0\u05B5\u05D9\u05DF \u05E9\u05B7\u05C1\u05D7.",rRep:"\u05D0\u05D5\u05B9\u05EA\u05B8\u05D4\u05BC \u05E2\u05B6\u05DE\u05B0\u05D3\u05B8\u05BC\u05D4 \u05D7\u05B8\u05D6\u05B0\u05E8\u05B8\u05D4 \u05E9\u05B8\u05C1\u05DC\u05D5\u05B9\u05E9\u05C1 \u05E4\u05B0\u05BC\u05E2\u05B8\u05DE\u05B4\u05D9\u05DD.",rMat:"\u05DC\u05B9\u05D0 \u05E0\u05B4\u05E9\u05B0\u05C1\u05D0\u05B2\u05E8\u05D5\u05BC \u05DE\u05B7\u05E1\u05B0\u05E4\u05B4\u05BC\u05D9\u05E7 \u05DB\u05B5\u05BC\u05DC\u05B4\u05D9\u05DD \u05DC\u05B0\u05DE\u05B8\u05D8.",r50:"\u05D7\u05B2\u05DE\u05B4\u05E9\u05B4\u05BC\u05C1\u05D9\u05DD \u05DE\u05B7\u05D4\u05B2\u05DC\u05B8\u05DB\u05B4\u05D9\u05DD \u05D1\u05B0\u05BC\u05DC\u05B4\u05D9 \u05D4\u05B7\u05DB\u05B8\u05BC\u05D0\u05B8\u05D4.",again:"\u05E9\u05C1\u05D5\u05BC\u05D1",next:"\u05DC\u05B8\u05E8\u05B8\u05DE\u05B8\u05D4 \u05D4\u05B7\u05D1\u05B8\u05BC\u05D0\u05B8\u05D4",see:"\u05DC\u05B4\u05E8\u05B0\u05D0\u05D5\u05B9\u05EA \u05D0\u05B6\u05EA \u05D4\u05B7\u05DC\u05BC\u05D5\u05BC\u05D7\u05B7",nM:"\u05DE\u05B7\u05D4\u05B2\u05DC\u05B8\u05DB\u05B4\u05D9\u05DD",nT:"\u05D6\u05B0\u05DE\u05B7\u05DF",nH:"\u05E8\u05B0\u05DE\u05B8\u05D6\u05B4\u05D9\u05DD",mus:"\u05DE\u05D5\u05BC\u05D6\u05B4\u05D9\u05E7\u05B8\u05D4",vol:"\u05E2\u05B8\u05E6\u05B0\u05DE\u05B8\u05D4",sfx:"\u05E6\u05B0\u05DC\u05B4\u05D9\u05DC\u05B4\u05D9\u05DD",cine:"\u05DE\u05B7\u05E6\u05B0\u05DC\u05B5\u05DE\u05B8\u05D4 \u05E7\u05D5\u05B9\u05DC\u05B0\u05E0\u05D5\u05B9\u05E2\u05B4\u05D9\u05EA",cineS:"\u05DE\u05B4\u05EA\u05B0\u05E7\u05B8\u05E8\u05B6\u05D1\u05B6\u05EA \u05D1\u05B7\u05BC\u05D4\u05B7\u05DB\u05B8\u05BC\u05D0\u05D5\u05B9\u05EA",calm:"\u05EA\u05B0\u05BC\u05E0\u05D5\u05BC\u05E2\u05B8\u05D4 \u05E8\u05B0\u05D2\u05D5\u05BC\u05E2\u05B8\u05D4",calmS:"\u05D1\u05B0\u05BC\u05DC\u05B4\u05D9 \u05E8\u05B0\u05E2\u05B4\u05D9\u05D3\u05D5\u05B9\u05EA \u05D5\u05B0\u05D4\u05B7\u05D1\u05B0\u05D6\u05B8\u05E7\u05B4\u05D9\u05DD",spd:"\u05E7\u05B6\u05E6\u05B6\u05D1 \u05D4\u05B8\u05D0\u05B2\u05E0\u05B4\u05D9\u05DE\u05B7\u05E6\u05B0\u05D9\u05B8\u05D4",s0:"\u05DE\u05B8\u05D4\u05B4\u05D9\u05E8",s1:"\u05E8\u05B8\u05D2\u05B4\u05D9\u05DC",s2:"\u05D7\u05B2\u05D2\u05B4\u05D9\u05D2\u05B4\u05D9",gfx:"\u05D0\u05B5\u05D9\u05DB\u05D5\u05BC\u05EA \u05EA\u05B0\u05BC\u05DE\u05D5\u05BC\u05E0\u05B8\u05D4",g0:"\u05D0\u05D5\u05B9\u05D8\u05D5\u05B9\u05DE\u05B8\u05D8\u05B4\u05D9",g1:"\u05D7\u05B8\u05E1\u05B0\u05DB\u05D5\u05B9\u05E0\u05B4\u05D9",g3:"\u05DE\u05B0\u05DC\u05B5\u05D0\u05B8\u05D4",vib:"\u05E8\u05B6\u05D8\u05B6\u05D8",close:"\u05E1\u05B0\u05D2\u05B4\u05D9\u05E8\u05B8\u05D4",sure:"\u05DC\u05B0\u05D4\u05B7\u05EA\u05B0\u05D7\u05B4\u05D9\u05DC \u05DE\u05B4\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7 \u05D7\u05B8\u05D3\u05B8\u05E9\u05C1? \u05D4\u05B7\u05DE\u05B4\u05BC\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7 \u05D4\u05B7\u05E9\u05B8\u05BC\u05C1\u05DE\u05D5\u05BC\u05E8 \u05D9\u05B4\u05DE\u05B8\u05BC\u05D7\u05B5\u05E7.",wt:"\u05D4\u05B7\u05DE\u05B4\u05BC\u05E7\u05B0\u05D3\u05B8\u05BC\u05E9\u05C1",wi:"\u05E7\u05B7\u05E8\u05B0\u05D7\u05D5\u05B9\u05DF",wv:"\u05D4\u05B7\u05E8 \u05D2\u05B7\u05BC\u05E2\u05B7\u05E9\u05C1",ws:"\u05D7\u05B8\u05DC\u05B8\u05DC",beat:"\u05E0\u05D5\u05BC\u05E6\u05B0\u05BC\u05D7\u05B8\u05D4",best:"\u05D4\u05B8\u05E8\u05B8\u05DE\u05B8\u05D4 \u05D4\u05B2\u05DB\u05B4\u05D9 \u05D2\u05B0\u05BC\u05D1\u05D5\u05B9\u05D4\u05B8\u05D4 \u05E9\u05B6\u05C1\u05E0\u05B4\u05BC\u05E6\u05B7\u05BC\u05D7\u05B0\u05EA\u05B6\u05BC\u05DD: {n}"}).map(([n,t])=>[n,ss(t)])),Sr=["\u05D2\u05BC\u05D5\u05B9\u05D6\u05B8\u05DC","\u05DE\u05B7\u05EA\u05B0\u05D7\u05B4\u05D9\u05DC","\u05D7\u05D5\u05B9\u05D1\u05B5\u05D1","\u05E9\u05B7\u05C2\u05D7\u05B0\u05E7\u05B8\u05DF","\u05DE\u05B4\u05EA\u05B0\u05E7\u05B7\u05D3\u05B5\u05BC\u05DD","\u05DE\u05BB\u05DE\u05B0\u05D7\u05B6\u05D4","\u05D0\u05B7\u05DC\u05BC\u05D5\u05BC\u05E3","\u05D0\u05B8\u05DE\u05B8\u05BC\u05DF","\u05E8\u05B7\u05D1 \u05D0\u05B8\u05DE\u05B8\u05BC\u05DF","\u05D1\u05B4\u05BC\u05DC\u05B0\u05EA\u05B4\u05BC\u05D9 \u05DE\u05B0\u05E0\u05BB\u05E6\u05B8\u05BC\u05D7"].map(ss),yv=["\u05D1\u05B4\u05BC\u05E9\u05B0\u05C1\u05D1\u05B4\u05D9\u05DC \u05DE\u05B4\u05D9 \u05E9\u05B6\u05C1\u05E8\u05B7\u05E7 \u05DC\u05D5\u05B9\u05DE\u05B5\u05D3 \u05D0\u05B5\u05D9\u05DA\u05B0 \u05D4\u05B7\u05DB\u05B5\u05BC\u05DC\u05B4\u05D9\u05DD \u05D6\u05B8\u05D6\u05B4\u05D9\u05DD","\u05E2\u05D5\u05B9\u05E9\u05B6\u05C2\u05D4 \u05D4\u05B7\u05E8\u05B0\u05D1\u05B5\u05BC\u05D4 \u05D8\u05B8\u05E2\u05D5\u05BC\u05D9\u05D5\u05B9\u05EA","\u05EA\u05BC\u05D5\u05B9\u05E4\u05B5\u05E1 \u05DB\u05B5\u05BC\u05DC\u05B4\u05D9\u05DD \u05E9\u05B6\u05C1\u05E9\u05B8\u05BC\u05C1\u05DB\u05B0\u05D7\u05D5\u05BC \u05DC\u05B0\u05D4\u05B7\u05D2\u05B5\u05BC\u05DF \u05E2\u05B2\u05DC\u05B5\u05D9\u05D4\u05B6\u05DD","\u05D7\u05D5\u05B9\u05E9\u05B5\u05C1\u05D1 \u05DB\u05B7\u05BC\u05DE\u05B8\u05BC\u05D4 \u05E6\u05B0\u05E2\u05B8\u05D3\u05B4\u05D9\u05DD \u05E7\u05B8\u05D3\u05B4\u05D9\u05DE\u05B8\u05D4","\u05E9\u05B7\u05C2\u05D7\u05B0\u05E7\u05B7\u05DF \u05DE\u05D5\u05B9\u05E2\u05B2\u05D3\u05D5\u05B9\u05DF \u05DE\u05B7\u05EA\u05B0\u05D7\u05B4\u05D9\u05DC","\u05E9\u05B7\u05C2\u05D7\u05B0\u05E7\u05B7\u05DF \u05DE\u05D5\u05B9\u05E2\u05B2\u05D3\u05D5\u05B9\u05DF \u05D7\u05B8\u05D6\u05B8\u05E7","\u05E9\u05B7\u05C2\u05D7\u05B0\u05E7\u05B7\u05DF \u05EA\u05B7\u05BC\u05D7\u05B2\u05E8\u05D5\u05BC\u05D9\u05D5\u05B9\u05EA","\u05DB\u05B4\u05BC\u05DE\u05B0\u05E2\u05B7\u05D8 \u05DC\u05B9\u05D0 \u05D8\u05D5\u05B9\u05E2\u05B6\u05D4","\u05E7\u05B8\u05E9\u05B6\u05C1\u05D4 \u05DE\u05B0\u05D0\u05D5\u05B9\u05D3, \u05D2\u05B7\u05BC\u05DD \u05DC\u05B0\u05E9\u05B7\u05C2\u05D7\u05B0\u05E7\u05B8\u05E0\u05B4\u05D9\u05DD \u05DE\u05B0\u05E0\u05BB\u05E1\u05B4\u05BC\u05D9\u05DD","\u05E1\u05B0\u05D8\u05D5\u05B9\u05E7\u05B0\u05E4\u05B4\u05D9\u05E9\u05C1 \u05D1\u05B0\u05BC\u05DB\u05B9\u05D7\u05B7 \u05DE\u05B8\u05DC\u05B5\u05D0"].map(ss),qd={temple:ht.wt,ice:ht.wi,volcano:ht.wv,space:ht.ws},_u={temple:["var13","var1"],ice:["northur"],volcano:["rulers"],space:["wonder"]},Mv={undo:'<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',hint:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>',top:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16"/>',tilt:'<path d="M12 3l9 5-9 5-9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',star:'<path d="M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z"/>'},Mr=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${Mv[n]}</svg>`,Xd="chess3d.v1",bt=Object.assign({lv:2,mode:"cpu",side:"w",world:"temple",clock:"0",beat:{},mus:!0,vol:.55,sfx:!0,cine:!0,calm:matchMedia("(prefers-reduced-motion:reduce)").matches,spd:1,gfx:0,vib:!0,aq:null,game:null},(()=>{try{return JSON.parse(localStorage.getItem(Xd))||{}}catch{return{}}})()),rs=()=>{try{localStorage.setItem(Xd,JSON.stringify(bt))}catch{}};function $d(){Ze(".ld").innerHTML="<b>"+ss("\u05D4\u05B7\u05DE\u05B4\u05BC\u05E9\u05B0\u05C2\u05D7\u05B8\u05E7 \u05DC\u05B9\u05D0 \u05E0\u05B4\u05E4\u05B0\u05EA\u05B7\u05BC\u05D7")+'</b><p style="margin-top:14px">'+ss("\u05D4\u05B7\u05DE\u05B7\u05BC\u05DB\u05B0\u05E9\u05B4\u05C1\u05D9\u05E8 \u05DC\u05B9\u05D0 \u05EA\u05BC\u05D5\u05B9\u05DE\u05B5\u05DA\u05B0 \u05D1\u05B4\u05BC\u05EA\u05B0\u05E6\u05D5\u05BC\u05D2\u05B8\u05D4 \u05EA\u05B0\u05BC\u05DC\u05B7\u05EA \u05DE\u05B0\u05DE\u05B7\u05D3\u05B4\u05BC\u05D9\u05EA. \u05DB\u05B0\u05BC\u05D3\u05B7\u05D0\u05D9 \u05DC\u05B0\u05E2\u05B7\u05D3\u05B0\u05DB\u05B5\u05BC\u05DF \u05D0\u05B6\u05EA")+" Android System WebView.</p>"}var ge=new Mc,ut=(()=>{try{return new hc(Ze("#c"),ge)}catch(n){throw $d(),n}})(),Tc=new yc(`(()=>{var B=[0,82,337,365,477,1025,0],A1=[0,94,281,297,512,936,0],i1=[0,0,1,1,2,4,0],t1=[null,[0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],[-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],[-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],[32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],[-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],[-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14]],g1=[-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43],y1=[0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],J=[],W=[];for(let t=0;t<2;t++)for(let e=1;e<7;e++){let f=new Int16Array(128),i=new Int16Array(128);for(let n=0;n<128;n++)if(!(n&136)){let s=n>>4,r=n&7,o=(t?s:7-s)*8+r;f[n]=B[e]+t1[e][o],i[n]=A1[e]+(e===1?y1[o]:e===6?g1[o]:t1[e][o]>>1)}J[t*8+e]=f,W[t*8+e]=i}var s1=[31,33,14,18,-31,-33,-14,-18],c1=[15,17,-15,-17],u1=[1,-1,16,-16],l1=[...c1,...u1],I=1070372,S=()=>(I^=I<<13,I^=I>>>17,I^=I<<5,I|0),X=[],Y=[];for(let t=0;t<16;t++)X.push(Int32Array.from({length:128},S)),Y.push(Int32Array.from({length:128},S));var N=S(),P=S(),T=Array.from({length:16},()=>[S(),S()]),a1=".pnbrqk",l=new Uint8Array(128),_=[0,0],a=0,m=0,M=-1,A=0,w=0,F=0,O=0,G=0,y=0,d=[],j=0,z=0,b=!1,v=(t,e)=>{l[t]=e,A^=X[e][t],w^=Y[e][t];let f=e>>3,i=f?-1:1;F+=i*J[e][t],O+=i*W[e][t],G+=i1[e&7],(e&7)===6&&(_[f]=t)},q=t=>{let e=l[t];l[t]=0,A^=X[e][t],w^=Y[e][t];let f=e>>3?-1:1;return F-=f*J[e][t],O-=f*W[e][t],G-=i1[e&7],e};function m1(t){l.fill(0),A=w=F=O=G=0,d=[],y=0;let[e,f,i,n]=t.split(" "),s=7,r=0;for(let o of e)if(o==="/")s--,r=0;else if(o>"0"&&o<"9")r+=+o;else{let h=o.toLowerCase();v(s*16+r,a1.indexOf(h)+(h===o?8:0)),r++}a=f==="b"?1:0,m=(i.includes("K")?1:0)|(i.includes("Q")?2:0)|(i.includes("k")?4:0)|(i.includes("q")?8:0),M=n&&n!=="-"?(n.charCodeAt(1)-49)*16+n.charCodeAt(0)-97:-1,a&&(A^=N,w^=P),A^=T[m][0],w^=T[m][1]}function U(t,e){let f=e*8;if(e===0){if(l[t-15]===1&&!(t-15&136)||l[t-17]===1&&!(t-17&136))return!0}else if(!(t+15&136)&&l[t+15]===9||!(t+17&136)&&l[t+17]===9)return!0;for(let i of s1){let n=t+i;if(!(n&136)&&l[n]===f+2)return!0}for(let i=0;i<8;i++){let n=l1[i],s=t+n,r=0;for(;!(s&136);){let o=l[s];if(o){if(o>>3===e){let h=o&7;if(h===5||h===(i<4?3:4)||h===6&&!r)return!0}break}s+=n,r++}}return!1}function R(t){let e=[],f=a*8,i=a^1;for(let n=0;n<120;n++){if(n&136){n+=7;continue}let s=l[n];if(!s||s>>3!==a)continue;let r=s&7;if(r===1){let o=a?-16:16,h=a?1:6,u=a?6:1,x=n>>4,c=n+o,k=(p,g)=>{x===h?(e.push(n|p<<7|81920|g<<17),t||e.push(n|p<<7|32768|g<<17,n|p<<7|65536|g<<17,n|p<<7|49152|g<<17)):e.push(n|p<<7|g<<17)};l[c]||((!t||x===h)&&k(c,0),!t&&x===u&&!l[c+o]&&e.push(n|c+o<<7|8<<17));for(let p of[o-1,o+1])c=n+p,!(c&136)&&(l[c]&&l[c]>>3===i?k(c,1):c===M&&e.push(n|c<<7|3<<17))}else{let o=r===2?s1:r===3?c1:r===4?u1:l1,h=r>2&&r<6;for(let u of o){let x=n+u;for(;!(x&136);){let c=l[x];if(c){c>>3===i&&e.push(n|x<<7|1<<17);break}if(t||e.push(n|x<<7),!h)break;x+=u}}if(r===6&&!t){let u=a*112;n===u+4&&!U(n,i)&&(m&(a?4:1)&&!l[u+5]&&!l[u+6]&&!U(u+5,i)&&e.push(n|u+6<<7|4<<17),m&(a?8:2)&&!l[u+3]&&!l[u+2]&&!l[u+1]&&!U(u+3,i)&&e.push(n|u+2<<7|4<<17))}}}return e}var D=new Uint8Array(128).fill(15);D[0]=13;D[7]=14;D[4]=12;D[112]=7;D[119]=11;D[116]=3;function E(t){let e=t&127,f=t>>7&127,i=t>>14&7,n=t>>17;d.push([t,0,m,M,A,w]);let s=d[d.length-1];n&2?s[1]=q(f+(a?16:-16)):n&1&&(s[1]=q(f));let r=q(e);return v(f,i?a*8+i:r),n&4&&(f>e?v(f-1,q(f+1)):v(f+1,q(f-2))),A^=T[m][0],w^=T[m][1],m&=D[e]&D[f],A^=T[m][0],w^=T[m][1],M=n&8?e+f>>1:-1,a^=1,A^=N,w^=P,y++,U(_[a^1],a)?(K(),!1):!0}function K(){let[t,e,f,i,n,s]=d.pop(),r=t&127,o=t>>7&127,h=t>>17;a^=1,y--;let u=q(o);v(r,t>>14&7?a*8+1:u),h&4&&(o>r?v(o+1,q(o-1)):v(o-2,q(o+1))),h&2?v(o+(a?16:-16),e):h&1&&v(o,e),m=f,M=i,A=n,w=s}function h1(){let t=Math.min(24,G),e=(F*t+O*(24-t))/24,f=0,i=0,n=new Uint8Array(8),s=new Uint8Array(8);for(let r=0;r<120;r++){if(r&136){r+=7;continue}let o=l[r];o===1?n[r&7]++:o===9?s[r&7]++:o===3?f++:o===11&&i++}f>1&&(e+=28),i>1&&(e-=28);for(let r=0;r<8;r++)n[r]>1&&(e-=12),s[r]>1&&(e+=12),n[r]&&!n[r-1]&&!n[r+1]&&(e-=11),s[r]&&!s[r-1]&&!s[r+1]&&(e+=11);for(let r=0;r<120;r++){if(r&136){r+=7;continue}let o=l[r];o===1&&!s[r&7]&&!s[(r&7)-1]&&!s[(r&7)+1]?e+=(r>>4)*6:o===9&&!n[r&7]&&!n[(r&7)-1]&&!n[(r&7)+1]?e-=(7-(r>>4))*6:(o&7)===4&&!(n[r&7]+s[r&7])&&(e+=o>>3?-16:16)}return(a?-e:e)+12|0}var C=1<<18,Q=new Int32Array(C),Z=new Int32Array(C),e1=new Int16Array(C),n1=new Int8Array(C),r1=new Uint8Array(C),V=[],$=new Int32Array(16384),d1=(t,e)=>{if(t===e)return 1e9;let f=t&127,i=t>>7&127;if(t>>17&1)return 1e7+(B[l[i]&7]||82)*16-B[l[f]&7];if(t>>14&7)return 9e6;let n=V[y];return n&&(n[0]===t||n[1]===t)?8e6:$[f*128+i]},p1=(t,e)=>{let f=t.map(i=>[d1(i,e),i]);return f.sort((i,n)=>n[0]-i[0]),f.map(i=>i[1])},x1=()=>{(++j&2047)===0&&Date.now()>z&&(b=!0)};function k1(t,e){if(x1(),b)return 0;let f=h1();if(f>=e||y>60)return f;f>t&&(t=f);for(let i of p1(R(!0),0)){if(f+(B[l[i>>7&127]&7]||82)+200<t&&!(i>>14&7)||!E(i))continue;let n=-k1(-e,-t);if(K(),b)return 0;if(n>=e)return n;n>t&&(t=n)}return t}var v1=()=>{for(let t=d.length-2;t>=0&&t>=d.length-40;t-=2)if(d[t][4]===A&&d[t][5]===w)return!0;return!1};function L(t,e,f,i){if(b)return 0;let n=U(_[a],a^1);if(n&&t++,t<=0)return k1(e,f);if(x1(),y&&v1())return 0;let s=A&C-1,r=0;if(Q[s]===w&&(r=Z[s],n1[s]>=t&&y)){let c=e1[s],k=r1[s];if(Math.abs(c)<28e3&&(k===0||k===1&&c>=f||k===2&&c<=e))return c}if(i&&!n&&t>2&&G>3&&h1()>=f){d.push([0,0,m,M,A,w]),a^=1,A^=N,w^=P;let c=M;M=-1,y++;let k=-L(t-3,-f,-f+1,!1);if(y--,a^=1,A^=N,w^=P,M=c,d.pop(),b)return 0;if(k>=f)return k}let o=-32e3,h=0,u=0,x=e;for(let c of p1(R(!1),r)){if(!E(c))continue;u++;let k=!(c>>17&1)&&!(c>>14&7),p;if(u===1)p=-L(t-1,-f,-e,!0);else{let g=k&&u>4&&t>2&&!n?1+(u>12?1:0):0;p=-L(t-1-g,-e-1,-e,!0),p>e&&(g||p<f)&&(p=-L(t-1,-f,-e,!0))}if(K(),b)return 0;if(p>o&&(o=p,h=c),p>e&&(e=p),e>=f){if(k){let g=V[y]||(V[y]=[0,0]);g[0]!==c&&(g[1]=g[0],g[0]=c),$[(c&127)*128+(c>>7&127)]+=t*t}break}}return u?(Q[s]=w,Z[s]=h,e1[s]=o,n1[s]=t,r1[s]=o>=f?1:o<=x?2:0,o):n?-3e4+y:0}var f1=t=>String.fromCharCode(97+(t&7))+((t>>4)+1),H=t=>f1(t&127)+f1(t>>7&127)+(t>>14&7?a1[t>>14&7]:"");function o1(t,e=[]){m1(t);for(let f of e){let i=R(!1).find(n=>H(n)===f);if(!i||!E(i))return!1}return y=0,!0}function w1(t,e,{depth:f=4,ms:i=1e3,noise:n=0,blunder:s=0,rng:r=Math.random}={}){o1(t,e)||o1(t),j=0,b=!1,z=Date.now()+i,V=[],$.fill(0),Q.fill(0);let o=R(!1).filter(x=>E(x)?(K(),!0):!1);if(!o.length)return null;if(s&&r()<s)return{move:H(o[r()*o.length|0]),score:0};if(n){z=Date.now()+i*2;let x=null,c=-1e9;for(let k of o){E(k);let p=-L(f-1,-32e3,32e3,!0);if(K(),b)break;let g=Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283*r());p+=g*n,p>c&&(c=p,x=k)}return{move:H(x||o[0]),score:c}}let h=o[0],u=0;for(let x=1;x<=f;x++){let c=L(x,-32e3,32e3,!1);if(b)break;let k=A&C-1;if(Q[k]===w&&Z[k]&&o.includes(Z[k])&&(h=Z[k],u=c),Math.abs(c)>29e3)break}return{move:H(h),score:u,nodes:j}}self.onmessage=t=>{let{id:e,fen:f,moves:i,opt:n}=t.data,s=null;try{s=w1(f,i,n)}catch{}self.postMessage({id:e,r:s})};})();
`),z=null,wi=null,mn="load",Ei=0,Sc=n=>{if(bt.vib)try{navigator.vibrate&&navigator.vibrate(n)}catch{}};function xu(){ge.on=bt.sfx,ge.mv=bt.vol,ut.cine=bt.cine&&!bt.calm,ut.calm=bt.calm,ut.scale=[.55,1,1.45][bt.spd]}function Yd(n){Ze("#flash").innerHTML=`<span>${n}</span>`}function br(n,t={}){dn(!0);let e=document.createElement("div");return e.className="veil "+(t.mid?"mid":""),e.innerHTML=`<div class="sh ${t.c||""}" role="dialog" aria-modal="true">${n}</div>`,e.onclick=i=>{i.target===e&&!t.stay&&dn()},Ze("#ui").append(e),wi={v:e,o:t},e}function dn(n){if(!wi)return;let t=wi;wi=null,t.v.remove(),!n&&t.o.onclose&&t.o.onclose()}var Ac=n=>`<header><h2>${n}</h2><button class="x" data-a="close" aria-label="${ht.close}">${Mr("x")}</button></header>`,za=(n,t,e)=>`<div class="seg" data-k="${n}">${t.map(([i,s,r])=>`<button data-v="${i}" aria-pressed="${String(e)===String(i)}">${r?`<img src="${r}" alt="">`:""}${s}</button>`).join("")}</div>`;document.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;ge.init(),ge.ui();let e=t.dataset.a;e&&Va[e]&&Va[e](t);let i=t.closest("[data-k]");i&&t.dataset.v!=null&&Sv(i,t)});function Sv(n,t){let e=n.dataset.k,i=t.dataset.v;n.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",s===t)),e==="lv"?(bt.lv=+i,Zd()):e==="spd"?(bt.spd=+i,xu()):e==="gfx"?(bt.gfx=+i,bv()):bt[e]=i,e==="mode"&&(Ze("#cpuo").hidden=i!=="cpu"),e==="world"&&(ut.setWorld(i),ge.play(mn==="menu"?"aria":_u[i][0])),rs()}function Zd(){let n=Ze("#lvh");n&&(n.innerHTML=`<b>${bt.lv}. ${Sr[bt.lv-1]}</b><span>${yv[bt.lv-1]}</span>`,document.querySelectorAll(".lv button").forEach((t,e)=>{t.classList.toggle("on",e<bt.lv),t.setAttribute("aria-pressed",e===bt.lv-1)}))}function bv(){ut.auto=!bt.gfx,ut.prk=1,ut.quality(bt.gfx===1?1:bt.gfx===3?3:bt.aq??3)}function Kd(){Ei++,mn="menu",dn(!0),Ze("#hud").hidden=!0,Ze("#ui").innerHTML="",ut.marks({}),ut.ci.to=0,ut.ci.spin=0,ut.fire=0,ut.top=!1,ut.go.ph=1.45,ut.menuSpin=1,ut.mt=0,ut.mb=0,ut.zoom=1,ut.go.y=.95,ut.pads={t:20,b:20},ut.fit(),(ut.pcs.size!==32||z)&&ut.sync(new Hn().board()),z=null,ge.play("aria");let n=bt.game,t=document.createElement("div");t.className="menu",t.innerHTML=`<div class="ttl"><h1>${ht.name}</h1><p>${ht.sub}</p></div><div class="mb">${n?`<button class="big go" data-a="cont">${ht.cont}<small>${n.mode==="cpu"?Sr[n.lv-1]:ht.two}</small></button>`:""}<button class="big ${n?"":"go"}" data-a="neu">${ht.neu}</button><div class="mr"><button class="big gh" data-a="set">${ht.set}</button><button class="big gh" data-a="about">${ht.about}</button></div><p style="color:#f6ecda;text-align:center;font-size:16px;margin-top:4px">${ht.by}</p></div>`,Ze("#ui").append(t)}function wv(){let n=ut.mkThumbs(),t=Math.max(0,...Object.keys(bt.beat).map(Number));br(`${Ac(ht.neu)}<div class="bd"><h3>${ht.who}</h3>${za("mode",[["cpu",ht.cpu],["two",ht.two]],bt.mode)}<div id="cpuo" ${bt.mode!=="cpu"?"hidden":""}><h3>${ht.lvl}</h3><div class="lvh" id="lvh"></div><div class="lv" data-k="lv">${Sr.map((e,i)=>`<button data-v="${i+1}" aria-label="${i+1}, ${e}${bt.beat[i+1]?", "+ht.beat:""}">${bt.beat[i+1]?Mr("star"):""}<i style="height:${14+i*5}px"></i>${i+1}</button>`).join("")}</div>${t?`<p style="color:var(--dim);font-size:15px;margin-top:6px">${ht.best.replace("{n}",Sr[t-1])}</p>`:""}<h3>${ht.side}</h3>${za("side",[["w",ht.w,n.wk],["b",ht.b,n.bk],["r",ht.r]],bt.side)}</div><h3>${ht.world}</h3><div class="wl" data-k="world">${Object.keys(qd).map(e=>`<button data-v="${e}" aria-pressed="${bt.world===e}"><img src="w-${e}.webp" alt="">${qd[e]}</button>`).join("")}</div><h3>${ht.clock}</h3>${za("clock",[["0",ht.none],["3","3"],["5","5"],["10","10"],["30","30"]],bt.clock)}</div><div class="ft"><button class="big go" data-a="start">${ht.start}</button></div>`),Zd()}var Ba=(n,t,e)=>`<div class="row"><span>${t}${e?`<small>${e}</small>`:""}</span><button class="sw" role="switch" aria-checked="${!!bt[n]}" aria-label="${t}" data-a="sw" data-s="${n}"></button></div>`;function Ev(){let n=wi&&wi.o.pause;br(`${Ac(ht.set)}<div class="bd">${Ba("mus",ht.mus)}<div class="row"><span>${ht.vol}</span><input type="range" min="0" max="100" value="${bt.vol*100}" aria-label="${ht.vol}"></div>${Ba("sfx",ht.sfx)}${Ba("vib",ht.vib)}${Ba("cine",ht.cine,ht.cineS)}${Ba("calm",ht.calm,ht.calmS)}<h3>${ht.spd}</h3>${za("spd",[[0,ht.s0],[1,ht.s1],[2,ht.s2]],bt.spd)}<h3>${ht.gfx}</h3>${za("gfx",[[0,ht.g0],[1,ht.g1],[3,ht.g3]],bt.gfx)}</div>`,{onclose:()=>{n&&Mu()}}).querySelector("input").oninput=t=>{bt.vol=t.target.value/100,ge.setVol(bt.vol),rs()}}function Tv(){br(`${Ac(ht.about)}<div class="bd cr"><p style="font-weight:700;font-size:19px">${ht.by}</p><p>${ss("\u05DB\u05B8\u05BC\u05DC \u05D4\u05B7\u05DE\u05BC\u05D5\u05BC\u05D6\u05B4\u05D9\u05E7\u05B8\u05D4 \u05D4\u05B4\u05D9\u05D0 \u05D4\u05B7\u05E7\u05B0\u05DC\u05B8\u05D8\u05D5\u05B9\u05EA \u05D0\u05B2\u05DE\u05B4\u05EA\u05B4\u05BC\u05D9\u05BC\u05D5\u05B9\u05EA \u05E9\u05B6\u05C1\u05D4\u05B7\u05D9\u05BC\u05D5\u05B9\u05E6\u05B0\u05E8\u05B4\u05D9\u05DD \u05E9\u05B4\u05C1\u05D7\u05B0\u05E8\u05B0\u05E8\u05D5\u05BC \u05DC\u05B4\u05E0\u05B0\u05D7\u05B2\u05DC\u05B7\u05EA \u05D4\u05B7\u05DB\u05B0\u05BC\u05DC\u05B8\u05DC")} (<bdi>CC0 1.0</bdi>):</p><ul>${[["Goldberg Variations: Aria, 1, 13, 25","J.S. Bach, Kimiko Ishizaka (Open Goldberg)"],["Northur, Fanfare X","Alexander Nakarada (FreePD)"],["Rulers of Our Lands","Rafael Krux (FreePD)"],["Infinite Wonder","Kevin MacLeod (FreePD)"]].map(([n,t])=>`<li><bdi>${n}</bdi><br><small><bdi>${t}</bdi></small></li>`).join("")}</ul><h3>${ss("\u05EA\u05BC\u05D5\u05B9\u05DB\u05B0\u05E0\u05B8\u05D4 \u05D7\u05B8\u05E4\u05B0\u05E9\u05B4\u05C1\u05D9\u05EA")}</h3><ul><li><bdi>Stockfish.js 19</bdi>, <bdi>GPL-3.0</bdi><br><small><bdi>github.com/nmrugg/stockfish.js</bdi></small></li><li><bdi>three.js</bdi>, <bdi>MIT</bdi></li><li><bdi>chess.js</bdi>, <bdi>BSD-2</bdi></li><li>${ss("\u05D2\u05BC\u05D5\u05B9\u05E4\u05B8\u05E0\u05B4\u05D9\u05DD")}: <bdi>Bellefair, Heebo (OFL)</bdi></li></ul></div>`)}var Rc=n=>z.mode==="two"||n===z.me,Jd=n=>n.from+n.to+(n.promotion||"");function bc(n,t){let e=++Ei;mn="game",dn(!0),Ze("#ui").innerHTML="",z={...n,c:new Hn,t:e,busy:!0,sel:null,last:[],clk:n.clk||null,t0:Date.now()};for(let i of n.mv){let s=z.c.move({from:i.slice(0,2),to:i.slice(2,4),promotion:i[4]});z.last=[s.from,s.to]}return ut.menuSpin=0,ut.fire=0,ut.ci.to=0,ut.ci.spin=0,ut.go.y=0,ut.top=!1,ut.tw.clear(),ut.slow=1,ut.world!==z.world&&ut.setWorld(z.world),ut.mkThumbs(),Ze("#hud").hidden=!1,Cs(),Qd(),ut.side(z.view==="b"),ut.clear(),ut.sync(z.c.board()),z.mi=0,ge.play(_u[z.world][0]),t?(ut.marks({}),ut.intro().then(()=>{Ei===e&&wc()})):wc(),e}function Qd(){let n=innerWidth>innerHeight;ut.pads=n?{t:14,b:14}:{t:(Ze(".bar.t")?.getBoundingClientRect().bottom||70)+8,b:innerHeight-(Ze(".bar.b")?.getBoundingClientRect().top||innerHeight-130)+6},ut.fit()}function Av(){let n=bt.side==="r"?Math.random()<.5?"w":"b":bt.side,t={mode:bt.mode,lv:bt.lv,me:bt.mode==="two"?"w":n,view:bt.mode==="two"?"w":n,world:bt.world,mv:[],hints:0,sec:0,clk:+bt.clock?[+bt.clock*6e4,+bt.clock*6e4]:null};bt.game=null,rs(),bc(t,!0)}function Ga(){!z||z.over||(bt.game={mode:z.mode,lv:z.lv,me:z.me,view:z.view,world:z.world,mv:z.mv,hints:z.hints,sec:z.sec+((Date.now()-z.t0)/1e3|0),clk:z.clk},rs())}var jd=n=>{let t=Math.max(0,Math.ceil(n/1e3));return(t/60|0)+":"+String(t%60).padStart(2,"0")};function Cs(){let n=ut.thumbs,t=z.c,e=z.view==="w"?"b":"w",i={p:1,n:3,b:3,r:5,q:9},s={w:{},b:{}};t.board().flat().forEach(c=>c&&(s[c.color][c.type]=(s[c.color][c.type]||0)+1));let r=0;for(let c in i)r+=i[c]*((s.w[c]||0)-(s.b[c]||0));let a={p:8,n:2,b:2,r:2,q:1},o=c=>{let u=c==="w"?"b":"w",d=[];for(let g of"qrbnp")for(let x=s[u][g]||0;x<a[g];x++)d.push(`<img src="${n[u+g]}" alt="">`);let h=c==="w"?r:-r,f=z.mode==="two"?c==="w"?ht.w:ht.b:c===z.me?ht.me:Sr[z.lv-1];return`<div class="pl ${t.turn()===c&&!z.over?"act":""}"><img src="${n[c+"k"]}" alt=""><div><b>${f}${z.think&&c!==z.me?'<span class="th"><i></i><i></i><i></i></span>':""}</b><span class="cap">${d.join("")}${h>0?`<em>+${h}</em>`:""}</span></div>${z.clk?`<span class="clk" data-c="${c}">${jd(z.clk[c==="w"?0:1])}</span>`:""}</div>`},l=Rc(t.turn())&&!z.busy&&!z.over;Ze("#hud").innerHTML=`<div class="bar t">${o(e)}</div><div class="bar b">${o(z.view)}</div><div class="tb"><button data-a="undo" ${z.mv.length&&l||z.over&&z.mv.length?"":"disabled"}>${Mr("undo")}${ht.undo}</button><button data-a="hint" ${l?"":"disabled"}>${Mr("hint")}${ht.hint}</button><button data-a="top">${Mr(ut.top?"tilt":"top")}${ut.top?ht.tilt:ht.top}</button><button data-a="pause">${Mr("menu")}${ht.menu}</button></div>`}function Ha(n={}){let t=z.c,e=t.inCheck()?vu(t.turn()):null;ut.marks({last:z.last,check:e,...n})}var vu=n=>z.c.findPiece?z.c.findPiece({type:"k",color:n})[0]:null;async function wc(){let n=z.t,t=z.c;if(z.sel=null,t.isGameOver())return yu();if(z.busy=!Rc(t.turn()),z.tick=performance.now(),z.think=z.busy,Cs(),Ha(),Ga(),z.mode==="two"&&bt.flip2,!z.busy)return;let e=performance.now(),i=await Tc.best(z.lv,new Hn().fen(),z.mv);if(Ei!==n||z.over)return;let s=650-(performance.now()-e);for(s>0&&await new Promise(o=>setTimeout(o,s));wi&&wi.o.pause&&Ei===n;)await new Promise(o=>setTimeout(o,200));if(Ei!==n||z.over)return;let r=t.moves({verbose:!0}),a=r.find(o=>Jd(o)===i?.move)||r[Math.random()*r.length|0];z.think=!1,Cc(a)}async function Cc(n,t){let e=z.t;z.busy=!0,z.sel=null,z.hintM=null;let i=z.c.move({from:n.from,to:n.to,promotion:n.promotion});z.mv.push(Jd(i)),z.last=[i.from,i.to],z.clk&&tp(!0),ut.marks({last:z.last}),Cs(),Ga();let s=ut.pcs.get(i.from);if(s){if(t&&s.m.position.copy(je(i.from)),i.isKingsideCastle()||i.isQueensideCastle()){let r=i.to[1],a=i.isKingsideCastle();await ut.castle(s,i.to,(a?"h":"a")+r,(a?"f":"d")+r)}else i.captured?(Sc(35),await ut.capture(s,i.to,i.isEnPassant()?i.to[0]+i.from[1]:i.to)):await ut.slide(s,i.to);if(Ei!==e)return;i.promotion&&await ut.promote(s,i.promotion)}Ei===e&&(z.c.isCheckmate()||ut.sync(z.c.board()),!(z.c.inCheck()&&!z.c.isGameOver()&&(Yd(ht.ck),Sc([40,60,40]),Ha(),await ut.check(vu(z.c.turn())),Ei!==e))&&wc())}async function yu(n,t){let e=z.t,i=z.c;if(z.over)return;z.over=!0,z.busy=!0,z.think=!1,bt.game=null;let s=t||null,r=n;n||(i.isCheckmate()?(s=i.turn()==="w"?"b":"w",r=ht.rMate):r=i.isStalemate()?ht.rStale:i.isInsufficientMaterial()?ht.rMat:i.isThreefoldRepetition()?ht.rRep:ht.r50);let a=s&&(z.mode==="two"||s===z.me);z.sec+=(Date.now()-z.t0)/1e3|0,a&&z.mode==="cpu"&&(bt.beat[z.lv]=(bt.beat[z.lv]||0)+1),rs(),Cs(),!(!n&&s&&(Yd(ht.mt),Sc([80,60,160]),ge.play(null),await ut.mate(vu(i.turn()),z.last[1]),Ei!==e))&&(s&&a?(ut.celebrate(s),ge.play("win",!1)):s&&(ut.ci.to=0,ut.ci.spin=0,ge.play("lose",!1)),setTimeout(()=>{if(Ei!==e)return;let o=z.sec/60|0;br(`<div class="bd" style="padding-top:22px"><h2>${z.mode==="two"?s==="w"?ht.wW:s?ht.bW:ht.draw:s?a?ht.win:ht.lose:ht.draw}</h2><p>${r}</p><div class="st"><span><b>${Math.ceil(z.mv.length/2)}</b>${ht.nM}</span><span><b>${o}:${String(z.sec%60).padStart(2,"0")}</b>${ht.nT}</span>${z.mode==="cpu"?`<span><b>${z.hints}</b>${ht.nH}</span>`:""}</div><div class="mb">${a&&z.mode==="cpu"&&z.lv<10?`<button class="big go" data-a="next">${ht.next}: ${Sr[z.lv]}</button>`:""}<button class="big ${a&&z.mode==="cpu"&&z.lv<10?"":"go"}" data-a="again">${ht.again}</button><button class="big" data-a="see">${ht.see}</button><button class="big" data-a="home">${ht.home}</button></div></div>`,{c:"end",stay:!0})},s?a?4600:1500:700))}function Mu(){let n=z.c.history(),t=[];for(let i=0;i<n.length;i+=2)t.push(`<span>${i/2+1}.</span><b>${n[i]}</b><b>${n[i+1]||""}</b>`);br(`${Ac(ht.pause)}<div class="bd"><div class="mb" style="max-width:none">${z.over?`<button class="big go" data-a="again">${ht.again}</button>`:`<button class="big go" data-a="close">${ht.back}</button>`}<button class="big" style="background:var(--ivory2)" data-a="set">${ht.set}</button>${z.over?"":`<button class="big" style="background:var(--ivory2)" data-a="resign">${ht.resign}</button>`}<button class="big" style="background:var(--ivory2)" data-a="home">${ht.home}</button></div>${n.length?`<h3>${ht.moves}</h3><div class="mv">${t.join("")}</div>`:""}${z.over?"":`<p style="color:var(--dim);margin-top:12px">${ht.saved}</p>`}</div>`,{pause:!0,onclose:()=>{z&&(z.tick=performance.now())}});let e=Ze(".mv");e&&(e.scrollTop=1e6)}function tp(n){if(!z||!z.clk||z.over||mn!=="game")return;let t=performance.now(),e=z.c.turn(),i=n?e==="w"?1:0:e==="w"?0:1;if(!wi?.o.pause&&!document.hidden&&(n||!z.busy||z.think)&&z.tick&&z.mv.length&&(z.clk[i]-=Math.min(1500,t-z.tick)),z.tick=t,document.querySelectorAll(".clk").forEach(s=>{let r=s.dataset.c==="w"?0:1,a=z.clk[r];s.textContent=jd(a),s.classList.toggle("low",a<2e4)}),!n&&z.clk[i]<=0){z.clk[i]=0,z.think=!1;let s=i?"w":"b",r=z.c.board().flat().filter(a=>a&&a.color===s).length===1;yu(ht.rTime,r?null:s)}else!n&&z.clk[i]<1e4&&Rc(e)&&Math.ceil(z.clk[i]/1e3)!==z.ls&&(z.ls=Math.ceil(z.clk[i]/1e3),ge.tick())}setInterval(()=>tp(),250);var Va={close:()=>dn(),neu:()=>wv(),set:Ev,about:Tv,start(){Av()},cont(){let n=bt.game;n&&bc({...n,mv:[...n.mv]},!1)},sw(n){let t=n.dataset.s;bt[t]=!bt[t],n.setAttribute("aria-checked",bt[t]),xu(),t==="mus"&&ge.setMus(bt.mus),rs()},pause:Mu,home(){Ga(),Kd()},again(){let n=z;dn(!0),bc({mode:n.mode,lv:n.lv,me:n.me,view:n.view,world:n.world,mv:[],hints:0,sec:0,clk:+bt.clock?[+bt.clock*6e4,+bt.clock*6e4]:null},!0)},next(){bt.lv=Math.min(10,z.lv+1),rs(),z.lv=bt.lv,Va.again()},see(){dn(),ut.fire=0},resign(){dn(!0),yu(ht.rRes,z.mode==="two"?z.c.turn()==="w"?"b":"w":z.me==="w"?"b":"w")},top(){ut.top=!ut.top,ut.side(z.view==="b"),Cs()},undo(){if(!z.mv.length)return;let n=z.mode==="two"?1:z.c.turn()===z.me?2:1;z.over&&z.mode==="cpu"&&(z.c.turn(),z.me);let t=++Ei;z.t=t;for(let s=0;s<n&&z.mv.length;s++)z.c.undo(),z.mv.pop();let e=z.c.history({verbose:!0}),i=e[e.length-1];z.last=i?[i.from,i.to]:[],z.over&&(z.over=!1,z.t0=Date.now(),z.clk&&(z.clk=z.clk.map(s=>Math.max(s,3e4))),ge.play(_u[z.world][0]),ut.fire=0),ut.tw.clear(),ut.ci.to=0,ut.ci.spin=0,ge.whoosh(.3),ut.sync(z.c.board()),wc()},async hint(){if(z.busy)return;let n=z.t,t=z.mv.length;z.busy=!0,Cs();let e=await Tc.hint(new Hn().fen(),z.mv);Ei!==n||z.over||t!==z.mv.length||(z.busy=!1,z.hints++,Cs(),e&&e.move&&(ge.shimmer(.5),z.hintM=[e.move.slice(0,2),e.move.slice(2,4)],Ha({hint:z.hintM})))},pro(n){let t=wi.o.f;dn(!0),t(n.dataset.p)}};function Rv(n,t){let e=z.c.turn(),i=ut.thumbs;br(`<div class="bd" style="padding-top:18px"><h3 style="font-size:19px;margin-top:0">${ht.promo}</h3><div class="pr">${[["q",ht.q],["r",ht.ro],["b",ht.bi],["n",ht.kn]].map(([s,r])=>`<button data-a="pro" data-p="${s}"><img src="${i[e+s]}" alt="">${r}</button>`).join("")}</div></div>`,{mid:!0,f:s=>Cc(n.find(r=>r.promotion===s),t),onclose:()=>{ut.sync(z.c.board()),Ec(null)}})}function Ec(n){if(z.sel=n,!n){Ha(z.hintM?{hint:z.hintM}:{});return}let t=z.c.moves({square:n,verbose:!0});z.mvs=t,Ha({sel:n,legal:t.filter(e=>!e.captured).map(e=>e.to),caps:t.filter(e=>e.captured).map(e=>e.to)})}function ep(n,t){let e=z.mvs.filter(i=>i.to===n);return e.length?(e[0].promotion?Rv(e,t):Cc(e[0],t),!0):!1}var pn=new Map,Ce=null,ka=0,Ps=Ze("#c");Ps.addEventListener("pointerdown",n=>{ge.init(),ge.kick();try{Ps.setPointerCapture(n.pointerId)}catch{}if(pn.set(n.pointerId,[n.clientX,n.clientY]),pn.size===2){let[s,r]=[...pn.values()];ka=Math.hypot(s[0]-r[0],s[1]-r[1]),Ce?.drag&&ip(null),Ce=null;return}if(Ce={x:n.clientX,y:n.clientY,m:!1},mn!=="game"||!z||z.busy||wi)return;let t=z.sel?new Set(z.mvs.map(s=>s.to)):null,e=ut.pick(n.clientX,n.clientY,t,new Set(z.c.moves({verbose:!0}).map(s=>s.from)));Ce.s=e;let i=e&&z.c.get(e);if(z.sel&&t.has(e)){Ce.go=e;return}i&&i.color===z.c.turn()&&Rc(i.color)&&(Ce.was=z.sel===e,Ce.own=e,Ce.was||(ge.pick(),Sc(8),Ec(e)))});Ps.addEventListener("pointermove",n=>{if(!pn.has(n.pointerId))return;let t=pn.get(n.pointerId);if(pn.set(n.pointerId,[n.clientX,n.clientY]),pn.size===2){let[e,i]=[...pn.values()],s=Math.hypot(e[0]-i[0],e[1]-i[1]);ka&&ut.zoomBy(ka/s),ka=s;return}if(Ce&&(!Ce.m&&Math.hypot(n.clientX-Ce.x,n.clientY-Ce.y)>10&&(Ce.m=!0),!!Ce.m))if(Ce.own&&!z.busy){let e=ut.pcs.get(Ce.own);if(!e)return;Ce.drag=e;let i=ut.ground(n.clientX,n.clientY-(n.pointerType==="touch"?34:0),.55);e.m.position.set(Math.max(-4.6,Math.min(4.6,i.x)),.55,Math.max(-4.6,Math.min(4.6,i.z))),ut.dirty(),Ce.at=i}else!Ce.go&&!ut.top&&mn==="game"?ut.orbit(n.clientX-t[0],n.clientY-t[1]):mn==="menu"&&(ut.mb=(ut.mb||0)-(n.clientX-t[0])*.006)});function ip(n){let t=Ce.drag,e=!1;if(n&&Math.abs(n.x)<4&&Math.abs(n.z)<4){let i=String.fromCharCode(97+Math.floor(n.x+4))+(8-Math.floor(n.z+4));z.mvs?.some(s=>s.to===i)&&(t.m.position.copy(je(t.sq)),e=ep(i,!0))}e||(t.m.position.copy(je(t.sq)),ut.dirty(),ge.no())}var np=n=>{if(pn.delete(n.pointerId),pn.size<2&&(ka=0),!Ce)return;let t=Ce;t.drag&&!z.busy?ip(n.type==="pointerup"?t.at:null):n.type==="pointerup"&&!t.m&&z&&mn==="game"&&!z.busy&&!wi&&(t.go?ep(t.go):t.own?t.was&&Ec(null):z.sel&&Ec(null)),Ce=null};Ps.addEventListener("pointerup",np);Ps.addEventListener("pointercancel",np);Ps.addEventListener("wheel",n=>{ut.zoomBy(n.deltaY>0?1.07:.93)},{passive:!0});Ps.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("resize",()=>{ut.resize(),mn==="game"&&(Qd(),ut.side(z.view==="b"))});addEventListener("keydown",n=>{n.key==="Escape"&&window.onBack()});document.addEventListener("visibilitychange",()=>document.hidden?(Ga(),ge.hide()):(ge.show(),z&&(z.tick=performance.now())));window.onHide=()=>{Ga(),ge.hide()};window.onShow=()=>ge.show();window.onBack=()=>{if(wi){if(wi.o.stay){Va.home();return}dn();return}if(mn==="game"){Mu();return}return"exit"};function sp(n){requestAnimationFrame(sp),!document.hidden&&ut.frame(n)}(async()=>{let n=Ze("#load u"),t=e=>new Promise(i=>{n.style.width=e+"%",setTimeout(i,30)});try{await t(15);let e=atob(window.PCS),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);window.PCS=null,ut.load(i.buffer),await Promise.race([Promise.all([document.fonts.load("700 20px Heebo","\u05D0a1"),document.fonts.load("20px Bf","\u05D0")]),new Promise(s=>setTimeout(s,2500))]),await t(45),xu(),ge.mus=bt.mus,ut.auto=!bt.gfx,ut.onq=s=>{bt.aq=s,rs()},ut.world=bt.world,ut.quality(bt.gfx===1?1:bt.gfx===3?3:bt.aq??3),await t(80),Kd(),ut.orb={...ut.go},ut.frame(performance.now()),await t(100),requestAnimationFrame(sp),Ze("#load").classList.add("out"),setTimeout(()=>Tc.load(),1500)}catch(e){console.error(e),$d()}})();/test/.test(location.hash)&&Object.assign(window,{__V:ut,__S:bt,__G:()=>z,__A:Va,__ai:Tc,__play:Cc,__setup:bc,__snd:ge,__C:Hn});})();
