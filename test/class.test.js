import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Class, createClass, extendClass } from '../src/core/class.js';

test('three inheritance levels and inherited constructors work in strict mode', () => {
  const Animal = createClass('Animal', {
    constructor(age) {
      this.age = age;
    },
    speak() {
      return 'age ' + this.age;
    },
  });
  const Dog = createClass('Dog', {
    base: Animal,
    constructor() {
      this.callBase(12);
    },
    speak() {
      return this.callBase() + ' dog';
    },
  });
  const Satsuma = createClass('Satsuma', {
    base: Dog,
    speak() {
      return this.callBase() + ' satsuma';
    },
  });
  const dog = new Satsuma();
  assert.ok(dog instanceof Animal && dog instanceof Dog && dog instanceof Class);
  assert.equal(dog.speak(), 'age 12 dog satsuma');
  assert.equal(dog.getType(), 'Satsuma');
  assert.equal(dog.getClass(), Satsuma);
  assert.equal(Satsuma.name, 'Satsuma');
});

test('named base calls retain the declaring method context', () => {
  const Base = createClass({
    label() {
      return 'base';
    },
  });
  const Child = createClass({
    base: Base,
    label() {
      return this.base('label') + ' child';
    },
  });
  const Grandchild = createClass({ base: Child });
  assert.equal(new Grandchild().label(), 'base child');
});

test('mixins and base overrides use their own method contexts', () => {
  const Walk = createClass({
    walk(name = 'walkable') {
      return 'the ' + name + ' walk';
    },
  });
  const Tail = createClass({
    tail(length) {
      return 'tail ' + length;
    },
  });
  const Animal = createClass({
    mixins: [Walk],
    walk() {
      return this.callMixin() + ' animal';
    },
  });
  const Dog = createClass({
    base: Animal,
    mixins: [Walk, Tail],
    walk() {
      return this.callBase() + ' dog';
    },
    dogWalk() {
      return this.mixin('walk', 'dummy');
    },
    tail() {
      return this.callMixin(12) + ' dog';
    },
  });
  const dog = new Dog();
  assert.equal(dog.walk(), 'the walkable walk animal dog');
  assert.equal(dog.dogWalk(), 'the dummy walk');
  assert.equal(dog.tail(), 'tail 12 dog');
});

test('mixin constructors initialize once through default constructors', () => {
  const calls = [];
  const Mixin = createClass({
    constructor() {
      calls.push('mixin');
    },
  });
  const Base = createClass({
    constructor(value) {
      calls.push(value);
    },
  });
  const Child = createClass({ base: Base, mixins: [Mixin] });
  new Child('base');
  assert.deepEqual(calls, ['base', 'mixin']);
});

test('nested calls and exceptions restore the active class context', () => {
  const Base = createClass({
    outer() {
      return 'base';
    },
    fail() {
      throw new Error('expected');
    },
  });
  const Child = createClass({
    base: Base,
    outer() {
      try {
        this.fail();
      } catch {
        /* continue after a nested failure */
      }
      return this.callBase();
    },
  });
  const child = new Child();
  assert.equal(child.outer(), 'base');
  assert.throws(() => child.callBase(), /inside a class method/);
});

test('extendClass supports overrides, metadata and nonfunction members', () => {
  const Base = createClass({
    value() {
      return 3;
    },
  });
  const Child = createClass({ base: Base });
  extendClass(Child, {
    value() {
      return this.callBase() + 4;
    },
    enabled: true,
  });
  assert.equal(new Child().value(), 7);
  assert.equal(new Child().enabled, true);
  assert.equal(Child.prototype.value.__KityMethodClass, Child);
  assert.equal(Child.prototype.value.__KityMethodName, 'value');
});

test('renderer constructor replacement and legacy editor subclasses remain supported', () => {
  const Parent = createClass('Parent', {
    constructor(value) {
      this.value = value;
    },
  });
  const Render = createClass('Render', { base: Parent });
  Render.__KityConstructor = function (value) {
    Parent.call(this, value);
  };
  const Editor = createClass('Editor', {
    base: Render,
    constructor(value) {
      this.callBase(value);
    },
  });
  assert.equal(new Editor('x').value, 'x');
});

test('class definitions remain reusable without evaluating generated code', () => {
  const definition = { constructor() {}, flag: true };
  const Custom = createClass('Label with spaces', definition);
  assert.equal(Custom.name, 'Label with spaces');
  assert.equal(typeof definition.constructor, 'function');
  assert.equal(
    new Custom().pipe(function (self) {
      assert.equal(self, this);
    }).flag,
    true,
  );
});

test('direct constructor hooks keep their own base and mixin contexts', () => {
  const Mixin = createClass({
    constructor() {
      this.mixed = true;
    },
  });
  const Parent = createClass({
    mixins: [Mixin],
    constructor(value) {
      this.callBase();
      this.callMixin();
      this.value = value;
    },
  });
  const Render = createClass({ base: Parent });
  Render.__KityConstructor = function (value) {
    Parent.__KityConstructor.call(this, value);
  };
  const Formula = createClass({ base: Render });
  Formula.__KityConstructor = function (value) {
    Render.__KityConstructor.call(this, value);
  };
  const formula = new Formula('x');
  assert.equal(formula.value, 'x');
  assert.equal(formula.mixed, true);
});
