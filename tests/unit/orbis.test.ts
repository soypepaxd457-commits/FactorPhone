import test from "node:test";
import assert from "node:assert/strict";
import { interpret } from "../../src/lib/catalog/orbis.ts";

const ask = (text:string) => interpret(text,null,["Samsung","Apple"]);
test("Orbis reconoce destinos en español y evita acciones comerciales", () => {
  for (const input of ["Quiero ir al catálogo","Quiero ver celulares","¿Dónde están los celulares?","Llévame al catálogo"]) {
    assert.equal(ask(input).guide,"catalog");
    assert.equal(ask(input).text,"Por aquí, toca este botón");
  }
  assert.equal(ask("Quiero comparar teléfonos").guide,"compare");
  assert.equal(ask("¿Dónde están las ofertas?").guide,"offers");
  assert.equal(ask("Quiero buscar un Samsung").link,"/celulares?q=Samsung");
  assert.equal(ask("Cancela").cancel,true);
  assert.equal(ask("Cerrar ayuda").close,true);
  assert.equal(ask("Comprar un Samsung").guide,undefined);
});
test("Orbis distingue datos ausentes de datos del catálogo", () => {
  const device = {
    name:"Modelo",brand:"Marca",image:null,mode:"draft" as const,source:null,antutuSource:null,
    ref:{path:"/demo/celulares/marca/modelo",sku:"DEMO-X"},values:{processor:"Procesador X",ram:"8 GB"}
  };
  const onDevice = (text:string) => interpret(text,device,[]);
  assert.match(onDevice("¿Sirve para jugar?").text,/Procesador X.*no incluye pruebas de FPS/);
  assert.match(onDevice("Batería").text,/no incluye una capacidad/);
  assert.match(onDevice("Alternativa más económica").text,/Sin un precio confirmado/);
  assert.doesNotMatch(onDevice("Especificaciones").text,/AnTuTu/);
});

