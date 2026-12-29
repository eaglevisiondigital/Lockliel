import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

// The lifecycle tests exercise the shared helper. Also check the JSX bindings so a
// client can't silently revert to resetting event.currentTarget after an await.
const clients = {
  notes: ['submit'],
  'founder-review': ['submit'],
  leaders: ['approve', 'assign'],
  groups: ['createGroup'],
  content: ['addAsset', 'verifyDuration'],
  'share-library': ['create'],
  products: ['upload'],
  finance: ['submitGift', 'grant'],
};

function inspect(source) {
  const forms = new Set();
  const handlers = new Set();
  function visit(node) {
    if (ts.isJsxOpeningElement(node) && node.tagName.getText(source) === 'form') {
      const submit = node.attributes.properties.find(attr =>
        ts.isJsxAttribute(attr) && attr.name.text === 'onSubmit');
      const expression = submit?.initializer?.expression;
      if (expression) {
        const direct = ts.isArrowFunction(expression) ? expression.body : expression;
        const target = ts.isCallExpression(direct) ? direct.expression : direct;
        if (ts.isIdentifier(target)) forms.add(target.text);
      }
    }
    if (ts.isFunctionDeclaration(node) && node.name && node.body) {
      const last = node.body.statements.at(-1);
      const call = last && ts.isReturnStatement(last) && last.expression;
      if (call && ts.isCallExpression(call) && call.expression.getText(source) === 'submitAdminForm' &&
          call.arguments[0]?.getText(source) === node.parameters[0]?.name.getText(source) &&
          !node.modifiers?.some(mod => mod.kind === ts.SyntaxKind.AsyncKeyword)) {
        handlers.add(node.name.text);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return {forms, handlers};
}

for (const [client, names] of Object.entries(clients)) {
  const path = 'app/my-lockliel/admin/' + client + '-admin-client.tsx';
  const source = ts.createSourceFile(path, await readFile(path, 'utf8'), ts.ScriptTarget.Latest);
  const {forms, handlers} = inspect(source);
  for (const name of names) {
    test(client + ' form forwards its event synchronously through ' + name, () => {
      assert.ok(forms.has(name), 'Expected a form bound to the handler');
      assert.ok(handlers.has(name), 'Expected an immediate return of submitAdminForm');
    });
  }
}
