import test from 'node:test';
import assert from 'node:assert/strict';
import {aggregateSelect,aggregateMutation,databaseLocaleQuery} from './fixtures/myfive-expansion/sql-shape.mjs';
test('SELECT aggregate rejects DML CTE rather than nesting it',()=>{assert.throws(()=>aggregateSelect('with changed as (update x set a=1 returning id) select * from changed'));assert.match(aggregateSelect('select id from x'),/from \(select id from x\) r$/);});
test('mutation aggregate has a top-level WITH',()=>{for(const stmt of ['update x set a=1 returning id','delete from x returning id','insert into x(a) values(1) returning id']){const query=aggregateMutation(stmt);assert.ok(query.startsWith(`with changed as (${stmt}) select`));assert.ok(!query.includes('from (with'));}});
test('mutation aggregate rejects missing RETURNING and SELECT',()=>{assert.throws(()=>aggregateMutation('update x set a=1'));assert.throws(()=>aggregateMutation('select id from x'));});

test('locale metadata uses PG17 database catalog, not removed settings',()=>{assert.match(databaseLocaleQuery,/from pg_catalog\.pg_database where datname=current_database\(\)/);assert.match(databaseLocaleQuery,/datcollate/);assert.match(databaseLocaleQuery,/datctype/);assert.ok(!databaseLocaleQuery.includes('current_setting'));});
