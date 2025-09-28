(()=>{var e={};e.id=709,e.ids=[709],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},9121:e=>{"use strict";e.exports=require("next/dist/server/app-render/action-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3873:e=>{"use strict";e.exports=require("path")},9551:e=>{"use strict";e.exports=require("url")},6953:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>i.a,__next_app__:()=>u,pages:()=>c,routeModule:()=>p,tree:()=>d});var a=r(260),s=r(8203),o=r(5155),i=r.n(o),l=r(7292),n={};for(let e in l)0>["default","tree","pages","GlobalError","__next_app__","routeModule"].indexOf(e)&&(n[e]=()=>l[e]);r.d(t,n);let d=["",{children:["registrar",{children:["requests",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,5854)),"/home/blank/Downloads/Nagaraya/PSU_DocumentTracking/client/src/app/registrar/requests/page.tsx"]}]},{}]},{metadata:{icon:[async e=>(await Promise.resolve().then(r.bind(r,440))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}]},{layout:[()=>Promise.resolve().then(r.bind(r,1354)),"/home/blank/Downloads/Nagaraya/PSU_DocumentTracking/client/src/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,9937,23)),"next/dist/client/components/not-found-error"],forbidden:[()=>Promise.resolve().then(r.t.bind(r,9116,23)),"next/dist/client/components/forbidden-error"],unauthorized:[()=>Promise.resolve().then(r.t.bind(r,1485,23)),"next/dist/client/components/unauthorized-error"],metadata:{icon:[async e=>(await Promise.resolve().then(r.bind(r,440))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}],c=["/home/blank/Downloads/Nagaraya/PSU_DocumentTracking/client/src/app/registrar/requests/page.tsx"],u={require:r,loadChunk:()=>Promise.resolve()},p=new a.AppPageRouteModule({definition:{kind:s.RouteKind.APP_PAGE,page:"/registrar/requests/page",pathname:"/registrar/requests",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},2515:(e,t,r)=>{Promise.resolve().then(r.bind(r,5854))},8171:(e,t,r)=>{Promise.resolve().then(r.bind(r,8446))},5668:(e,t,r)=>{"use strict";r.d(t,{A:()=>a});let a=(0,r(1680).A)("arrow-left",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},8446:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>y});var a=r(5512),s=r(8009),o=r(7756),i=r(5668),l=r(6873);let n=({searchTerm:e,setSearchTerm:t,onBackClick:r})=>(0,a.jsxs)("div",{className:"w-full flex justify-between items-center mb-2",children:[(0,a.jsxs)("div",{className:"flex gap-x-2 items-center",children:[(0,a.jsx)("button",{className:"p-2 hover:bg-blue-200 hover:rounded-full",onClick:r,children:(0,a.jsx)(i.A,{size:20})}),(0,a.jsx)("p",{className:"text-xl font-semibold",children:"REQUEST"})]}),(0,a.jsx)("div",{className:"flex items-center gap-x-2",children:(0,a.jsxs)("div",{className:"flex items-center border-2 border-gray-200 rounded",children:[(0,a.jsx)(l.A,{className:"w-5 h-5 text-gray-500 m-2"}),(0,a.jsx)("input",{className:"w-full py-2 px-4 rounded bg-white",placeholder:"Search...",value:e,onChange:e=>t(e.target.value)})]})})]});var d=r(9334),c=r(1680);let u=(0,c.A)("badge-check",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var p=r(4219);let m=(0,c.A)("trash-2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]),x=({isOpen:e,onClose:t,onEdit:r,reqeustInfo:o})=>{let[i,l]=(0,s.useState)({studentName:"",email:""});return((0,s.useEffect)(()=>{o&&l({studentName:o.studentName||"",email:o.email||""})},[o]),e)?(0,a.jsx)("div",{className:"fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20",children:(0,a.jsxs)("div",{className:"relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl pb-8",children:[(0,a.jsx)("div",{className:"col-span-2 bg-blue-800 p-5 rounded-t-xl flex justify-between items-center",children:(0,a.jsx)("h1",{className:"text-xl font-semibold text-white",children:"Update Request Information"})}),(0,a.jsx)("form",{onSubmit:e=>{e.preventDefault(),o?.id&&r(o.id,i),t()},className:"pt-5 px-5",children:(0,a.jsxs)("div",{className:"flex flex-col w-full",children:[(0,a.jsxs)("div",{className:"w-full",children:[(0,a.jsx)("label",{htmlFor:"studentName",className:"text-lg font-medium text-gray-700",children:"Student Name"}),(0,a.jsx)("input",{type:"text",name:"studentName",placeholder:"Student name",onChange:e=>{let{name:t,value:r}=e.target;l(e=>({...e,[t]:r}))},value:i.studentName,className:"w-full text-lg p-2 border-gray-500 border-2 rounded",autoComplete:"off",required:!0})]}),(0,a.jsxs)("div",{className:"flex gap-x-3 justify-center mt-10",children:[(0,a.jsx)("button",{type:"button",className:"py-2 px-4 text-lg bg-red-500 text-white hover:bg-red-600 rounded-lg",onClick:t,children:"CANCEL"}),(0,a.jsx)("button",{type:"submit",className:"py-2 px-4 text-lg bg-blue-500 text-white hover:bg-blue-600 rounded-lg",children:"SAVE"})]})]})})]})}):null};var h=r(2403),g=r(8864);let f=(0,c.A)("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),b=({isOpen:e,onClose:t,onDelete:r,requestDetails:s})=>{if(!e||!s)return null;let o=async()=>{await r(s.id),t()};return(0,a.jsx)("div",{className:"fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20",children:(0,a.jsxs)("div",{className:"relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl",children:[(0,a.jsx)("div",{className:"col-span-2 bg-blue-800 p-5 rounded-t-xl",children:(0,a.jsx)("h1",{className:"text-xl font-semibold text-white",children:"Delete Request"})}),(0,a.jsxs)("div",{className:"px-10 pb-10 pt-5",children:[(0,a.jsxs)("div",{className:"flex flex-col p-5",children:[(0,a.jsx)(f,{className:"mx-auto text-red-500 mb-4",size:40}),(0,a.jsxs)("p",{className:"text-lg text-center",children:["Are you sure you want to delete this request?",(0,a.jsx)("span",{className:"font-semibold text-sidebarIcon block",children:s.studentName}),(0,a.jsx)("span",{className:"font-semibold text-sidebarIcon block",children:s.requestType}),(0,a.jsx)("span",{className:"font-semibold text-sidebarIcon block",children:s.trackingId})]})]}),(0,a.jsxs)("div",{className:"flex gap-3 justify-center mt-5",children:[(0,a.jsx)("button",{onClick:t,type:"button",className:"px-4 py-2 text-lg bg-gray-400 text-white rounded hover:bg-gray-500",children:"No, Keep it."}),(0,a.jsx)("button",{className:"px-4 py-2 text-lg text-white rounded bg-red-500 hover:bg-red-700",onClick:o,children:"Yes, Delete!"})]})]})]})})},y=()=>{(0,g.A)("/login");let e=(0,d.useRouter)(),[t,r]=(0,s.useState)(""),[i,l]=(0,s.useState)("ALL"),[c,f]=(0,s.useState)(),[y,v]=(0,s.useState)(!1),[N,j]=(0,s.useState)(!1),{data:w,isLoading:k,isError:E}=(0,o._2)({search:t},{pollingInterval:5e3,skipPollingIfUnfocused:!0}),A=e=>{f(e),v(!0)},D=e=>{f(e),j(!0)},[S]=(0,o.m3)(),q=async(e,t)=>{try{await S({id:e,updatedRequestInfo:t}).unwrap(),h.Ay.success("Request Updated!")}catch(e){console.error(e),h.Ay.error("Failed to update request")}},[C]=(0,o.nS)(),P=async e=>{try{await C({id:e}).unwrap(),h.Ay.success("Request deleted successfully!")}catch(e){console.log("eeror",e),h.Ay.error("Failed to delete request!")}};if(k)return(0,a.jsx)("div",{className:"py-4",children:"Loading..."});if(E)return(0,a.jsx)("div",{className:"text-center text-red-500 py-4",children:"Failed to fetch requests."});let _=w?.filter(e=>"RELEASED"===i?e.latestLog?.status==="RELEASED":"ONGOING"!==i||e.latestLog?.status!=="RELEASED");return(0,a.jsxs)("div",{className:"w-full p-5",children:[(0,a.jsx)(h.l$,{position:"top-right",reverseOrder:!1}),(0,a.jsxs)("div",{className:"w-full h-[75vh] bg-white rounded-md p-3 overflow-auto",children:[(0,a.jsx)(n,{searchTerm:t,setSearchTerm:r,onBackClick:()=>e.push("/registrar")}),(0,a.jsxs)("div",{className:"flex gap-3 mt-3 mb-3",children:[(0,a.jsx)("button",{onClick:()=>l("ALL"),className:`px-4 py-2 rounded-md border ${"ALL"===i?"bg-blue-600 text-white":"bg-gray-100 hover:bg-gray-200"}`,children:"All"}),(0,a.jsx)("button",{onClick:()=>l("RELEASED"),className:`px-4 py-2 rounded-md border ${"RELEASED"===i?"bg-blue-600 text-white":"bg-gray-100 hover:bg-gray-200"}`,children:"Released"}),(0,a.jsx)("button",{onClick:()=>l("ONGOING"),className:`px-4 py-2 rounded-md border ${"ONGOING"===i?"bg-blue-600 text-white":"bg-gray-100 hover:bg-gray-200"}`,children:"Ongoing"})]}),(0,a.jsxs)("table",{className:"table-auto w-full border-collapse border border-gray-300",children:[(0,a.jsx)("thead",{className:"bg-gray-100",children:(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{className:"border border-gray-300 p-2 text-left",children:"Tracking ID"}),(0,a.jsx)("th",{className:"border border-gray-300 p-2 text-left",children:"Student Name"}),(0,a.jsx)("th",{className:"border border-gray-300 p-2 text-left",children:"Request Type"}),(0,a.jsx)("th",{className:"border border-gray-300 p-2 text-left",children:"Date created"}),(0,a.jsx)("th",{className:"border border-gray-300 p-2 text-left",children:"Status"}),(0,a.jsx)("th",{})]})}),(0,a.jsx)("tbody",{children:_&&_.length>0?_.map(e=>(0,a.jsxs)("tr",{className:"hover:bg-gray-50",children:[(0,a.jsx)("td",{className:"border border-gray-300 p-2",children:e.trackingId}),(0,a.jsx)("td",{className:"border border-gray-300 p-2",children:e.studentName}),(0,a.jsx)("td",{className:"border border-gray-300 p-2",children:e.requestType}),(0,a.jsx)("td",{className:"border border-gray-300 p-2",children:new Date(e.createdAt).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}),(0,a.jsx)("td",{className:"border border-gray-300 p-2 text-blue-600",children:e.latestLog?.status}),(0,a.jsx)("td",{className:"border border-gray-300 p-2",children:(0,a.jsx)("div",{className:"flex justify-center items-center gap-x-3",children:e.latestLog?.status==="RELEASED"?(0,a.jsx)(u,{className:"w-6 h-6 text-blue-500"}):(0,a.jsxs)("div",{className:"flex gap-x-2",children:[(0,a.jsx)(p.A,{className:"w-6 h-6 text-green-500 hover:text-green-700 cursor-pointer",onClick:()=>A(e)}),(0,a.jsx)(m,{className:"w-6 h-6 text-red-500 hover:text-red-700 cursor-pointer",onClick:()=>D(e)})]})})})]},e.id)):(0,a.jsx)("tr",{children:(0,a.jsx)("td",{colSpan:6,className:"border border-gray-300 p-4 text-center text-gray-500",children:"No requests found."})})})]})]}),(0,a.jsx)(x,{isOpen:y,onClose:()=>v(!1),onEdit:q,reqeustInfo:c}),(0,a.jsx)(b,{isOpen:N,onClose:()=>j(!1),requestDetails:c,onDelete:P})]})}},5854:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>a});let a=(0,r(6760).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/home/blank/Downloads/Nagaraya/PSU_DocumentTracking/client/src/app/registrar/requests/page.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/home/blank/Downloads/Nagaraya/PSU_DocumentTracking/client/src/app/registrar/requests/page.tsx","default")},2403:(e,t,r)=>{"use strict";r.d(t,{l$:()=>ed,Ay:()=>ec,oR:()=>O});var a,s=r(8009);let o={data:""},i=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||o,l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,n=/\/\*[^]*?\*\/|  +/g,d=/\n+/g,c=(e,t)=>{let r="",a="",s="";for(let o in e){let i=e[o];"@"==o[0]?"i"==o[1]?r=o+" "+i+";":a+="f"==o[1]?c(i,o):o+"{"+c(i,"k"==o[1]?"":t)+"}":"object"==typeof i?a+=c(i,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=i&&(o=/^--/.test(o)?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=c.p?c.p(o,i):o+":"+i+";")}return r+(t&&s?t+"{"+s+"}":s)+a},u={},p=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+p(e[r]);return t}return e},m=(e,t,r,a,s)=>{let o=p(e),i=u[o]||(u[o]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(o));if(!u[i]){let t=o!==e?e:(e=>{let t,r,a=[{}];for(;t=l.exec(e.replace(n,""));)t[4]?a.shift():t[3]?(r=t[3].replace(d," ").trim(),a.unshift(a[0][r]=a[0][r]||{})):a[0][t[1]]=t[2].replace(d," ").trim();return a[0]})(e);u[i]=c(s?{["@keyframes "+i]:t}:t,r?"":"."+i)}let m=r&&u.g?u.g:null;return r&&(u.g=u[i]),((e,t,r,a)=>{a?t.data=t.data.replace(a,e):-1===t.data.indexOf(e)&&(t.data=r?e+t.data:t.data+e)})(u[i],t,a,m),i},x=(e,t,r)=>e.reduce((e,a,s)=>{let o=t[s];if(o&&o.call){let e=o(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":c(e,""):!1===e?"":e}return e+a+(null==o?"":o)},"");function h(e){let t=this||{},r=e.call?e(t.p):e;return m(r.unshift?r.raw?x(r,[].slice.call(arguments,1),t.p):r.reduce((e,r)=>Object.assign(e,r&&r.call?r(t.p):r),{}):r,i(t.target),t.g,t.o,t.k)}h.bind({g:1});let g,f,b,y=h.bind({k:1});function v(e,t){let r=this||{};return function(){let a=arguments;function s(o,i){let l=Object.assign({},o),n=l.className||s.className;r.p=Object.assign({theme:f&&f()},l),r.o=/ *go\d+/.test(n),l.className=h.apply(r,a)+(n?" "+n:""),t&&(l.ref=i);let d=e;return e[0]&&(d=l.as||e,delete l.as),b&&d[0]&&b(l),g(d,l)}return t?t(s):s}}var N=e=>"function"==typeof e,j=(e,t)=>N(e)?e(t):e,w=(()=>{let e=0;return()=>(++e).toString()})(),k=(()=>{let e;return()=>e})(),E=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,20)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return E(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:a}=t;return{...e,toasts:e.toasts.map(e=>e.id===a||void 0===a?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let s=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+s}))}}},A=[],D={toasts:[],pausedAt:void 0},S=e=>{D=E(D,e),A.forEach(e=>{e(D)})},q={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},C=(e={})=>{let[t,r]=(0,s.useState)(D),a=(0,s.useRef)(D);(0,s.useEffect)(()=>(a.current!==D&&r(D),A.push(r),()=>{let e=A.indexOf(r);e>-1&&A.splice(e,1)}),[]);let o=t.toasts.map(t=>{var r,a,s;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(a=e[t.type])?void 0:a.duration)||(null==e?void 0:e.duration)||q[t.type],style:{...e.style,...null==(s=e[t.type])?void 0:s.style,...t.style}}});return{...t,toasts:o}},P=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||w()}),_=e=>(t,r)=>{let a=P(t,e,r);return S({type:2,toast:a}),a.id},O=(e,t)=>_("blank")(e,t);O.error=_("error"),O.success=_("success"),O.loading=_("loading"),O.custom=_("custom"),O.dismiss=e=>{S({type:3,toastId:e})},O.remove=e=>S({type:4,toastId:e}),O.promise=(e,t,r)=>{let a=O.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let s=t.success?j(t.success,e):void 0;return s?O.success(s,{id:a,...r,...null==r?void 0:r.success}):O.dismiss(a),e}).catch(e=>{let s=t.error?j(t.error,e):void 0;s?O.error(s,{id:a,...r,...null==r?void 0:r.error}):O.dismiss(a)}),e};var $=(e,t)=>{S({type:1,toast:{id:e,height:t}})},I=()=>{S({type:5,time:Date.now()})},L=new Map,R=1e3,z=(e,t=R)=>{if(L.has(e))return;let r=setTimeout(()=>{L.delete(e),S({type:4,toastId:e})},t);L.set(e,r)},T=e=>{let{toasts:t,pausedAt:r}=C(e);(0,s.useEffect)(()=>{if(r)return;let e=Date.now(),a=t.map(t=>{if(t.duration===1/0)return;let r=(t.duration||0)+t.pauseDuration-(e-t.createdAt);if(r<0){t.visible&&O.dismiss(t.id);return}return setTimeout(()=>O.dismiss(t.id),r)});return()=>{a.forEach(e=>e&&clearTimeout(e))}},[t,r]);let a=(0,s.useCallback)(()=>{r&&S({type:6,time:Date.now()})},[r]),o=(0,s.useCallback)((e,r)=>{let{reverseOrder:a=!1,gutter:s=8,defaultPosition:o}=r||{},i=t.filter(t=>(t.position||o)===(e.position||o)&&t.height),l=i.findIndex(t=>t.id===e.id),n=i.filter((e,t)=>t<l&&e.visible).length;return i.filter(e=>e.visible).slice(...a?[n+1]:[0,n]).reduce((e,t)=>e+(t.height||0)+s,0)},[t]);return(0,s.useEffect)(()=>{t.forEach(e=>{if(e.dismissed)z(e.id,e.removeDelay);else{let t=L.get(e.id);t&&(clearTimeout(t),L.delete(e.id))}})},[t]),{toasts:t,handlers:{updateHeight:$,startPause:I,endPause:a,calculateOffset:o}}},M=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,G=y`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,U=y`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,F=v("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${M} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${G} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${U} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,H=y`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,V=v("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${H} 1s linear infinite;
`,B=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,K=y`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,Y=v("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${B} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${K} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Z=v("div")`
  position: absolute;
`,Q=v("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,X=y`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,J=v("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${X} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,W=({toast:e})=>{let{icon:t,type:r,iconTheme:a}=e;return void 0!==t?"string"==typeof t?s.createElement(J,null,t):t:"blank"===r?null:s.createElement(Q,null,s.createElement(V,{...a}),"loading"!==r&&s.createElement(Z,null,"error"===r?s.createElement(F,{...a}):s.createElement(Y,{...a})))},ee=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,et=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,er=v("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,ea=v("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,es=(e,t)=>{let r=e.includes("top")?1:-1,[a,s]=k()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ee(r),et(r)];return{animation:t?`${y(a)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${y(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},eo=s.memo(({toast:e,position:t,style:r,children:a})=>{let o=e.height?es(e.position||t||"top-center",e.visible):{opacity:0},i=s.createElement(W,{toast:e}),l=s.createElement(ea,{...e.ariaProps},j(e.message,e));return s.createElement(er,{className:e.className,style:{...o,...r,...e.style}},"function"==typeof a?a({icon:i,message:l}):s.createElement(s.Fragment,null,i,l))});a=s.createElement,c.p=void 0,g=a,f=void 0,b=void 0;var ei=({id:e,className:t,style:r,onHeightUpdate:a,children:o})=>{let i=s.useCallback(t=>{if(t){let r=()=>{a(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,a]);return s.createElement("div",{ref:i,className:t,style:r},o)},el=(e,t)=>{let r=e.includes("top"),a=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:k()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...r?{top:0}:{bottom:0},...a}},en=h`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ed=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:a,children:o,containerStyle:i,containerClassName:l})=>{let{toasts:n,handlers:d}=T(r);return s.createElement("div",{id:"_rht_toaster",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...i},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},n.map(r=>{let i=r.position||t,l=el(i,d.calculateOffset(r,{reverseOrder:e,gutter:a,defaultPosition:t}));return s.createElement(ei,{id:r.id,key:r.id,onHeightUpdate:d.updateHeight,className:r.visible?en:"",style:l},"custom"===r.type?j(r.message,r):o?o(r):s.createElement(eo,{toast:r,position:i}))}))},ec=O}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[638,820,77,888],()=>r(6953));module.exports=a})();