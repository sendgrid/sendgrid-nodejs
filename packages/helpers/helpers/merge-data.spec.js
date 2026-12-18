'use strict';

/**
 * Dependencies
 */
const mergeData = require('./merge-data');

/**
 * Tests
 */
describe('mergeData', function() {

  //Test objects
  const obj1 = {
    a: 1,
    b: 2,
    arr: ['a', 'b'],
  };
  const obj2 = {
    c: 3,
    d: 4,
    e: {f: 6},
    arr: ['c'],
  };

  //Merge
  const merged = mergeData(obj1, obj2);

  //Tests
  it('should merge the two objects', function() {
    expect(merged).to.have.property('a');
    expect(merged).to.have.property('b');
    expect(merged).to.have.property('c');
    expect(merged).to.have.property('d');
    expect(merged).to.have.property('e');
    expect(merged.e).to.have.property('f');
  });
  it('should throw on invalid input', function() {
    expect(function() {
      mergeData(null, obj2);
    }).to.throw(Error);
    expect(function() {
      mergeData(obj1, 4);
    }).to.throw(Error);
  });
  it('should overwrite with falsy values', function() {
    const result = mergeData(
      {enable: true, count: 5, name: 'base', note: 'base'},
      {enable: false, count: 0, name: '', note: null}
    );
    expect(result.enable).to.equal(false);
    expect(result.count).to.equal(0);
    expect(result.name).to.equal('');
    expect(result.note).to.equal(null);
  });
  it('should keep base values for undefined data values', function() {
    const result = mergeData(
      {method: 'GET', url: '/v3/mail/send'},
      {method: undefined, url: undefined, extra: undefined}
    );
    expect(result.method).to.equal('GET');
    expect(result.url).to.equal('/v3/mail/send');
    expect(result).not.to.have.property('extra');
  });
  it('should overwrite arrays', function() {
    expect(merged).to.have.property('arr');
    expect(merged.arr).to.be.an.instanceof(Array);
    expect(merged.arr).to.have.lengthOf(1);
    expect(merged.arr[0]).to.equal('c');
  });
});
