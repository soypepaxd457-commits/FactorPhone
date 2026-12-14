import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {database} from "../../src/lib/admin/account.ts";
import {adjustStock,applyCatalog,createDraft,entries,revertChange,update} from "../../src/lib/admin/catalog.ts";

test("Alta oculta, copia sin precio ni stock, movimientos auditados y restauración", () => {
  const dir = mkdtempSync(join(tmpdir(),"fp-draft-admin-"));
  process.env.FP_ADMIN_DIR = dir;
  const db = database();
  try {
    assert.throws(()=>createDraft(db,[],{name:"",brand:"Factor",range:"MID"}));
    const {sku} = createDraft(db,[],{name:"Modelo de prueba",brand:"Factor",range:"MID"});
    let entry = entries(db,[])[0];
    assert.equal(entry.sku,sku);
    assert.equal(entry.data.hidden,true);
    assert.equal(applyCatalog([]).length,0);
    assert.throws(()=>revertChange(db,[],sku,entry.revision));
    assert.throws(()=>adjustStock(db,[],sku,entry.revision,1));
    entry = update(db,[],"admin",sku,entry.revision,{hidden:false,stock:5,price:"100",processor:"Prueba"});
    assert.equal(applyCatalog([])[0].variants[0].priceMinor,10000);
    const adjustment = adjustStock(db,[],sku,entry.revision,-2);
    assert.equal(adjustment.data.stock,3);
    assert.throws(()=>adjustStock(db,[],sku,entry.revision,2));
    assert.throws(()=>adjustStock(db,[],sku,adjustment.revision,-4));
    assert.throws(()=>revertChange(db,[],sku,entry.revision));
    entry = revertChange(db,[],sku,adjustment.revision);
    assert.equal(entry.data.stock,5);
    const details = update(db,[],"admin",sku,entry.revision,{details:{bateria:"Dato de prueba"}});
    assert.deepEqual(revertChange(db,[],sku,details.revision).data.details,{});
    const copy = createDraft(db,[],{copy:sku,name:"Otra variante de prueba",brand:null,range:null});
    const duplicate = entries(db,[]).find(item=>item.sku===copy.sku)!;
    assert.equal(duplicate.data.hidden,true);
    assert.equal(duplicate.data.price,"");
    assert.equal(duplicate.data.stock,null);
    assert.equal(duplicate.data.processor,"Prueba");
    assert.equal(duplicate.image,"");
    assert.equal(applyCatalog([]).length,1);
  } finally {
    db.close();
    delete process.env.FP_ADMIN_DIR;
    rmSync(dir,{recursive:true});
  }
});
