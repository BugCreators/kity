/** Kity's inheritance protocol, with explicit method context for ESM strict mode. */
const contexts = new WeakMap();

function invoke(instance, owner, name, method, args) {
  const previous = contexts.get(instance);
  contexts.set(instance, { owner, name });
  try {
    return method.apply(instance, args);
  } finally {
    if (previous) contexts.set(instance, previous);
    else contexts.delete(instance);
  }
}

function context(instance) {
  const active = contexts.get(instance);
  if (!active) throw new Error('Kity base/mixin calls must run inside a class method');
  return active;
}

function tag(method, owner, name) {
  Object.assign(method, { __KityMethodClass: owner, __KityMethodName: name });
  return method;
}

function wrap(method, owner, name) {
  const wrapped = function (...args) {
    return invoke(this, owner, name, method, args);
  };
  tag(method, owner, name);
  return tag(wrapped, owner, name);
}

export function Class() {}
Class.__KityClassName = 'Class';
Class.prototype.base = function (name, ...args) {
  const { owner } = context(this);
  return owner.__KityBaseClass.prototype[name].apply(this, args);
};
Class.prototype.callBase = function (...args) {
  const { owner, name } = context(this);
  return owner.__KityBaseClass.prototype[name].apply(this, args);
};
Class.prototype.mixin = function (name, ...args) {
  const { owner } = context(this);
  const mixins = owner.__KityMixins;
  return mixins ? mixins[name].apply(this, args) : this;
};
Class.prototype.callMixin = function (...args) {
  const { owner, name } = context(this);
  const mixins = owner.__KityMixins;
  if (!mixins) return this;
  if (name === 'constructor') {
    for (const constructor of mixins.constructor) constructor.call(this);
    return this;
  }
  return mixins[name].apply(this, args);
};
Class.prototype.pipe = function (fn) {
  if (typeof fn === 'function') fn.call(this, this);
  return this;
};
Class.prototype.getType = function () {
  return this.__KityClassName;
};
Class.prototype.getClass = function () {
  return this.constructor;
};

export function extendClass(Target, extension) {
  if (extension.__KityClassName) extension = extension.prototype;
  for (const name of Object.keys(extension)) {
    if (name === 'constructor' || name.startsWith('__Kity')) continue;
    const member = extension[name];
    Target.prototype[name] = typeof member === 'function' ? wrap(member, Target, name) : member;
  }
  return Target;
}

export function createClass(classname, definition) {
  if (arguments.length === 1) {
    definition = classname;
    classname = 'AnonymousClass';
  }
  const Base = definition.base || Class;
  const constructor = Object.prototype.hasOwnProperty.call(definition, 'constructor')
    ? definition.constructor
    : function (...args) {
        this.callBase(...args);
        this.callMixin(...args);
      };
  const KityClass = function (...args) {
    // Render/editor extensions may replace this public constructor hook.
    KityClass.__KityConstructor.apply(this, args);
    this.__KityClassName = classname;
  };
  Object.defineProperty(KityClass, 'name', { value: classname, configurable: true });
  KityClass.prototype = Object.create(Base.prototype);
  // Keep enumerable members for consumers composing classes as mixins.
  for (const name of Object.keys(Base.prototype)) {
    if (!name.startsWith('__Kity')) KityClass.prototype[name] = Base.prototype[name];
  }
  KityClass.prototype.constructor = KityClass;
  let activeConstructor = wrap(constructor, KityClass, 'constructor');
  Object.defineProperty(KityClass, '__KityConstructor', {
    enumerable: true,
    configurable: true,
    get() {
      return activeConstructor;
    },
    set(method) {
      activeConstructor = wrap(method, KityClass, 'constructor');
    },
  });
  Object.assign(KityClass, {
    __KityClassName: classname,
    __KityBaseClass: Base,
    __KityMethodName: 'constructor',
    __KityMethodClass: KityClass,
  });
  Object.assign(constructor, {
    __KityClassName: classname,
    __KityBaseClass: Base,
    __KityMethodName: 'constructor',
    __KityMethodClass: KityClass,
  });
  if (Array.isArray(definition.mixins)) {
    const mixins = (KityClass.__KityMixins = { constructor: [] });
    for (const Mixin of definition.mixins) {
      for (const name of Object.keys(Mixin.prototype)) {
        if (name.startsWith('__Kity')) continue;
        if (name === 'constructor') mixins.constructor.push(Mixin);
        else KityClass.prototype[name] = mixins[name] = Mixin.prototype[name];
      }
    }
  }
  const members = { ...definition };
  delete members.base;
  delete members.mixins;
  delete members.constructor;
  return extendClass(KityClass, members);
}

export default { Class, createClass, extendClass };
