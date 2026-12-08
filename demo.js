// DEMOSTRACIÓN: datos de ejemplo guardados solo en este navegador.
const DEMO_KEY="limon-demo-panel";
// insumo: [nombre, unidad, existencia, mínimo]
const INSUMOS_BASE={mango:["Mango","u",60,20],pepino:["Pepino","u",25,10],manzana:["Manzana","u",18,12],mandarina:["Mandarina","u",50,20],
licha:["Licha","lb",8,3],guayaba:["Guayaba","u",20,8],sandia:["Sandía","u",4,3],elote:["Elote desgranado","porción",30,10],
papa:["Papas","lb",15,5],carne:["Carne","lb",6,3],queso:["Queso","porción",40,10],tostitos:["Tostitos verdes","bolsa",12,6],
sopa:["Sopa instantánea","u",10,5],chile:["Chile y salsas","porción",120,30],bebida:["Base de bebida","porción",25,10],
envase:["Envase","u",100,30],vaso:["Vaso","u",80,30]};
// receta de ejemplo por producto
const RECETAS={"Mango en flor":{mango:2,chile:1,vaso:1},"Pepino con mango":{pepino:1,mango:1,chile:1,envase:1},
"Manzana cubierta":{manzana:2,mango:.5,chile:1,envase:1},"Mango en tajadas":{mango:3,envase:1},"Vaso de mango preparado":{mango:3,chile:2,vaso:1},
"Licha y mandarina":{licha:1,mandarina:3,envase:1},"Guayaba y mandarina":{guayaba:3,mandarina:3,envase:1},"Sandía preparada":{sandia:1,mango:2,pepino:2,chile:3},
"Sopa botanera":{sopa:1,elote:1,queso:1,envase:1},"Esquites grandes":{elote:2,queso:1,vaso:1},"Esquites pequeños":{elote:1,queso:1,vaso:1},
"Tostielote S":{tostitos:1,elote:1,queso:1},"Patatas con carne y queso":{papa:1,carne:.5,queso:2},"Bebida azul con gomitas":{bebida:1,vaso:1}};
function nuevoEstado(){
 const hoy=Date.now(), o=(id,nombre,tel,estado,items)=>({id,nombre,tel,dir:"Dirección de ejemplo",estado,fecha:hoy,
  items:items.map(([n,q])=>({n,q,p:(MENU.find(m=>m.n===n)||{}).p||0}))});
 const st={stock:{},merma:[],menu:{},next:104,pedidos:[
  o(101,"Cliente Ejemplo A","0000-0001","Entregado",[["Vaso de mango preparado",2],["Sopa botanera",1]]),
  o(102,"Cliente Ejemplo B","0000-0002","En preparación",[["Patatas con carne y queso",1],["Mango en flor",2]]),
  o(103,"Cliente Ejemplo C","0000-0003","Nuevo",[["Manzana cubierta",1],["Esquites grandes",2]])]};
 for(const k in INSUMOS_BASE) st.stock[k]=INSUMOS_BASE[k][2];
 return st;
}
function leer(){try{const s=JSON.parse(localStorage.getItem(DEMO_KEY));if(s&&s.pedidos)return s}catch(e){}return nuevoEstado()}
function guardar(s){try{localStorage.setItem(DEMO_KEY,JSON.stringify(s))}catch(e){}}
