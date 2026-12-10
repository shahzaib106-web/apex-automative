import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enquirySchema, productSchema } from '../src/lib/validation.ts';
import { initialProducts } from '../src/data/catalog.ts';
const quote = { type: 'quote', fields: { name: 'Test Buyer', company: 'Test Company', email: 'buyer@example.com', phone: '1234567', product: 'suspension-pipes', quantity: '4', specifications: 'Confirm material and dimensions' } };
test('quote validates and converts positive integer quantity', () => {
    const r = enquirySchema.parse(quote);
    assert.equal(r.type, 'quote');
    if (r.type === 'quote')
        assert.equal(r.fields.quantity, 4);
});
test('invalid quote quantities rejected', () => {
    for (const quantity of ['0', '-1', '1.5', 'abc', ''])
        assert.equal(enquirySchema.safeParse({ ...quote, fields: { ...quote.fields, quantity } }).success, false);
});
test('invalid contact email rejected', () => assert.equal(enquirySchema.safeParse({ type: 'contact', fields: { name: 'Buyer', email: 'invalid', subject: 'Enquiry', message: 'Hello' } }).success, false));
test('fitment rejects implausible model year', () => assert.equal(enquirySchema.safeParse({ type: 'fitment', fields: { make: 'Test', model: 'Model', year: 1000, email: 'buyer@example.com' } }).success, false));
test('fitment requires reply email', () => assert.equal(enquirySchema.safeParse({ type: 'fitment', fields: { make: 'Test', model: 'Model', year: 2020 } }).success, false));
test('seed catalog is valid', () => {
    for (const p of initialProducts)
        assert.equal(productSchema.safeParse(p).success, true);
});
test('external image references rejected', () => assert.equal(productSchema.safeParse({ ...initialProducts[0], image: 'https://example.com/photo.jpg' }).success, false));
