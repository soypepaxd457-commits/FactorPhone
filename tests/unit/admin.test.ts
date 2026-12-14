import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { database, setup, issue, authorized, login } from "../../src/lib/admin/account.ts";
import { entries, update, applyCatalog } from "../../src/lib/admin/catalog.ts";
import type { CatalogProduct } from "../../src/lib/catalog/view-model.ts";

test("Cuenta única, sesión, accesos de IA, revisión y persistencia de inventario", async () => {
  const dir = mkdtempSync(join(tmpdir(),"admin-unit-"));
  process.env.FP_ADMIN_DIR = dir;
  const db = database();
  try {
    const password = randomUUID();
    const email = "test@example.test";
    await setup(db,email,password);
    await assert.rejects(setup(db,email,password));
    assert.equal(await login(db,email,"incorrecta"),null);
    const session = await login(db,email,password);
    assert.ok(session && authorized(db,session,"admin"));
    const key = issue(db,"agent");
    assert.equal(authorized(db,key,"admin"),false);
    assert.ok(authorized(db,key,"agent"));
    issue(db,"agent");
    assert.equal(authorized(db,key,"agent"),false);
    const products: CatalogProduct[] = [{
      slug:"demo", mode:"draft", name:"Test", range:"MID", biography:"", brand:{name:"Demo",slug:"demo"}, image:null,
      variants:[{sku:"DEMO-X",condition:null,stockOnHand:null,priceMinor:null,color:null,specification:{
        processor:null,physicalRamGb:null,storageGb:null,details:{},verifiedAt:null,sourceUrl:null,
      }}],
    }];
    assert.throws(()=>update(db,products,"agent","DEMO-X",0,{hidden:true}));
    assert.throws(()=>update(db,products,"admin","DEMO-X",0,{stock:-1}));
    assert.throws(()=>update(db,products,"agent","DEMO-X",0,{price:"-99"}));
    const saved = update(db,products,"agent","DEMO-X",0,{price:"120.99",stock:0,ram:8});
    assert.throws(()=>update(db,products,"admin","DEMO-X",0,{stock:2}));
    const variant = applyCatalog(structuredClone(products))[0].variants[0];
    assert.equal(variant.priceMinor,12099);
    assert.equal(variant.stockOnHand,0);
    assert.equal(variant.specification?.physicalRamGb,8);
    update(db,products,"admin","DEMO-X",saved.revision,{hidden:true});
    assert.equal(applyCatalog(products).length,0);
    assert.equal(entries(db,products).length,1);
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM changes").get()?.n,2);
    db.exec("UPDATE access SET expires=0");
    assert.equal(authorized(db,session,"admin"),false);
  } finally {
    db.close();
    delete process.env.FP_ADMIN_DIR;
    rmSync(dir,{recursive:true});
  }
});
