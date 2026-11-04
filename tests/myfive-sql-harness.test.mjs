import test from 'node:test';
import assert from 'node:assert/strict';
import {aggregateSelect,aggregateMutation,databaseLocaleQuery} from './fixtures/myfive-expansion/sql-shape.mjs';
test('SELECT aggregate rejects DML CTE rather than nesting it',()=>{assert.throws(()=>aggregateSelect('with changed as (update x set a=1 returning id) select * from changed'));assert.match(aggregateSelect('select id from x'),/from \(select id from x\) r$/);});
test('mutation aggregate has a top-level WITH',()=>{for(const stmt of ['update x set a=1 returning id','delete from x returning id','insert into x(a) values(1) returning id']){const query=aggregateMutation(stmt);assert.ok(query.startsWith(`with changed as (${stmt}) select`));assert.ok(!query.includes('from (with'));}});
test('mutation aggregate rejects missing RETURNING and SELECT',()=>{assert.throws(()=>aggregateMutation('update x set a=1'));assert.throws(()=>aggregateMutation('select id from x'));});

test('locale metadata uses PG17 database catalog, not removed settings',()=>{assert.match(databaseLocaleQuery,/from pg_catalog\.pg_database where datname=current_database\(\)/);assert.match(databaseLocaleQuery,/datcollate/);assert.match(databaseLocaleQuery,/datctype/);assert.ok(!databaseLocaleQuery.includes('current_setting'));});

import {PassThrough} from 'node:stream';
import {parseRecoveryCommand,waitForRecoveryCommand} from './fixtures/myfive-expansion/recovery-control.mjs';
test('recovery accepts only explicit fixed-module hash or stop',()=>{assert.equal(parseRecoveryCommand('stop'),null);assert.equal(parseRecoveryCommand('recover '+'a'.repeat(64)),'a'.repeat(64));for(const value of ['recover /tmp/file','retry','recover '+ 'A'.repeat(64),'recover '+'a'.repeat(64)+' extra'])assert.throws(()=>parseRecoveryCommand(value));});
test('recovery EOF closes without invocation',async()=>{const input=new PassThrough();const result=waitForRecoveryCommand(input,100);input.end();assert.equal(await result,null);});
test('recovery timeout closes without invocation',async()=>{const input=new PassThrough();assert.equal(await waitForRecoveryCommand(input,5),null);input.destroy();});
test('recovery consumes one line only',async()=>{const input=new PassThrough();const result=waitForRecoveryCommand(input,100);input.write('stop\nrecover '+'a'.repeat(64)+'\n');assert.equal(await result,'stop');input.end();});
