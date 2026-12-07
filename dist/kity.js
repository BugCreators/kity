/*! Kity 2.0.4 | Copyright (c) 2014, FEX @ Baidu Inc.
All rights reserved.

Redistribution and use of this software in source and binary forms, with or
without modification, are permitted provided that the following conditions
are met:

Redistributions of source code must retain the above copyright notice, this
list of conditions and the following disclaimer.

Redistributions in binary form must reproduce the above copyright notice,
this list of conditions and the following disclaimer in the documentation
and/or other materials provided with the distribution.

Neither the name of Baidu Inc. nor the names of its contributors may be used
to endorse or promote products derived from this software without specific
prior written permission of Baidu Inc.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.*
 * Kity Animate Easing modified from jQuery Easing
 * Author: techird
 * Changes:
 *     1. make easing functions standalone
 *     2. remove the 'x' parameter

 ============================================================
 * jQuery Easing v1.3 - http://gsgd.co.uk/sandbox/jquery/easing/
 *
 * Open source under the BSD License.
 *
 * Copyright © 2008 George McGinley Smith
 * All rights reserved.
 * https://raw.github.com/danro/jquery-easing/master/LICENSE
 * ========================================================

 *
 * TERMS OF USE - EASING EQUATIONS
 *
 * Open source under the BSD License.
 *
 * Copyright © 2001 Robert Penner
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without modification,
 * are permitted provided that the following conditions are met:
 *
 * Redistributions of source code must retain the above copyright notice, this list of
 * conditions and the following disclaimer.
 * Redistributions in binary form must reproduce the above copyright notice, this list
 * of conditions and the following disclaimer in the documentation and/or other materials
 * provided with the distribution.
 *
 * Neither the name of the author nor the names of contributors may be used to endorse
 * or promote products derived from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
 * EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE
 *  COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
 *  EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE
 *  GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED
 * AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 *  NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
 * OF THE POSSIBILITY OF SUCH DAMAGE.
 *
  */
var Kity = (function(exports) {
	Object.defineProperties(exports, {
		__esModule: { value: true },
		[Symbol.toStringTag]: { value: "Module" }
	});
	// src/core/utils.js
	var utils = {
		each: function each(obj, iterator, context) {
			if (obj === null) return;
			if (obj.length === +obj.length) {
				for (let i = 0, l = obj.length; i < l; i++) if (iterator.call(context, obj[i], i, obj) === false) return false;
			} else for (const key in obj) if (obj.hasOwnProperty(key)) {
				if (iterator.call(context, obj[key], key, obj) === false) return false;
			}
		},
		extend(t, ...sources) {
			const last = sources[sources.length - 1];
			const notCover = this.isBoolean(last) ? sources.pop() : false;
			for (const x of sources) for (const k in x) if (!notCover || !t.hasOwnProperty(k)) t[k] = x[k];
			return t;
		},
		deepExtend(t, ...sources) {
			const last = sources[sources.length - 1];
			const notCover = this.isBoolean(last) ? sources.pop() : false;
			for (const x of sources) for (const k in x) if (!notCover || !t.hasOwnProperty(k)) {
				if (this.isObject(t[k]) && this.isObject(x[k])) this.deepExtend(t[k], x[k], notCover);
				else t[k] = x[k];
			}
			return t;
		},
		clone: function clone(obj) {
			const cloned = {};
			for (const m in obj) if (obj.hasOwnProperty(m)) cloned[m] = obj[m];
			return cloned;
		},
		copy: function copy(obj) {
			if (typeof obj !== "object") return obj;
			if (typeof obj === "function") return null;
			return JSON.parse(JSON.stringify(obj));
		},
		queryPath(path, obj) {
			const arr = path.split(".");
			let i = 0;
			let tmp = obj;
			const l = arr.length;
			while (i < l) if (arr[i] in tmp) {
				tmp = tmp[arr[i]];
				i++;
				if (i >= l || tmp === void 0) return tmp;
			} else return;
		},
		getValue(value, defaultValue) {
			return value !== void 0 ? value : defaultValue;
		},
		flatten: function flatten(arr) {
			let result = [];
			const length = arr.length;
			let i = 0;
			for (; i < length; i++) if (arr[i] instanceof Array) result = result.concat(utils.flatten(arr[i]));
			else result.push(arr[i]);
			return result;
		},
		paralle: function paralle(v1, v2, op) {
			let Class;
			let index;
			let name;
			let value;
			if (v1 instanceof Array) {
				value = [];
				for (index = 0; index < v1.length; index++) value.push(utils.paralle(v1[index], v2[index], op));
				return value;
			}
			if (v1 instanceof Object) {
				Class = v1.getClass && v1.getClass();
				if (Class && Class.parse) {
					v1 = v1.valueOf();
					v2 = v2.valueOf();
					value = utils.paralle(v1, v2, op);
					value = Class.parse(value);
				} else {
					value = {};
					for (name in v1) if (v1.hasOwnProperty(name) && v2.hasOwnProperty(name)) value[name] = utils.paralle(v1[name], v2[name], op);
				}
				return value;
			}
			if (false === isNaN(parseFloat(v1))) return op(v1, v2);
			return value;
		},
		parallelize: function parallelize(op) {
			return function(v1, v2) {
				return utils.paralle(v1, v2, op);
			};
		}
	};
	utils.each([
		"String",
		"Function",
		"Array",
		"Number",
		"RegExp",
		"Object",
		"Boolean"
	], (v) => {
		utils["is" + v] = function typeCheck(obj) {
			return Object.prototype.toString.apply(obj) == "[object " + v + "]";
		};
	});
	// src/core/class.js
	var contexts = new WeakMap();
	function invoke(instance, owner, name, method, args) {
		const previous = contexts.get(instance);
		contexts.set(instance, {
			owner,
			name
		});
		try {
			return method.apply(instance, args);
		} finally {
			if (previous) contexts.set(instance, previous);
			else contexts.delete(instance);
		}
	}
	function context(instance) {
		const active = contexts.get(instance);
		if (!active) throw new Error("Kity base/mixin calls must run inside a class method");
		return active;
	}
	function tag(method, owner, name) {
		Object.assign(method, {
			__KityMethodClass: owner,
			__KityMethodName: name
		});
		return method;
	}
	function wrap(method, owner, name) {
		const wrapped = function(...args) {
			return invoke(this, owner, name, method, args);
		};
		tag(method, owner, name);
		return tag(wrapped, owner, name);
	}
	function Class() {}
	Class.__KityClassName = "Class";
	Class.prototype.base = function(name, ...args) {
		const { owner } = context(this);
		return owner.__KityBaseClass.prototype[name].apply(this, args);
	};
	Class.prototype.callBase = function(...args) {
		const { owner, name } = context(this);
		return owner.__KityBaseClass.prototype[name].apply(this, args);
	};
	Class.prototype.mixin = function(name, ...args) {
		const { owner } = context(this);
		const mixins = owner.__KityMixins;
		return mixins ? mixins[name].apply(this, args) : this;
	};
	Class.prototype.callMixin = function(...args) {
		const { owner, name } = context(this);
		const mixins = owner.__KityMixins;
		if (!mixins) return this;
		if (name === "constructor") {
			for (const constructor of mixins.constructor) constructor.call(this);
			return this;
		}
		return mixins[name].apply(this, args);
	};
	Class.prototype.pipe = function(fn) {
		if (typeof fn === "function") fn.call(this, this);
		return this;
	};
	Class.prototype.getType = function() {
		return this.__KityClassName;
	};
	Class.prototype.getClass = function() {
		return this.constructor;
	};
	function extendClass$1(Target, extension) {
		if (extension.__KityClassName) extension = extension.prototype;
		for (const name of Object.keys(extension)) {
			if (name === "constructor" || name.startsWith("__Kity")) continue;
			const member = extension[name];
			Target.prototype[name] = typeof member === "function" ? wrap(member, Target, name) : member;
		}
		return Target;
	}
	function createClass$1(classname, definition) {
		if (arguments.length === 1) {
			definition = classname;
			classname = "AnonymousClass";
		}
		const Base = definition.base || Class;
		const constructor = Object.prototype.hasOwnProperty.call(definition, "constructor") ? definition.constructor : function(...args) {
			this.callBase(...args);
			this.callMixin(...args);
		};
		const KityClass = function(...args) {
			KityClass.__KityConstructor.apply(this, args);
			this.__KityClassName = classname;
		};
		Object.defineProperty(KityClass, "name", {
			value: classname,
			configurable: true
		});
		KityClass.prototype = Object.create(Base.prototype);
		for (const name of Object.keys(Base.prototype)) if (!name.startsWith("__Kity")) KityClass.prototype[name] = Base.prototype[name];
		KityClass.prototype.constructor = KityClass;
		let activeConstructor = wrap(constructor, KityClass, "constructor");
		Object.defineProperty(KityClass, "__KityConstructor", {
			enumerable: true,
			configurable: true,
			get() {
				return activeConstructor;
			},
			set(method) {
				activeConstructor = wrap(method, KityClass, "constructor");
			}
		});
		Object.assign(KityClass, {
			__KityClassName: classname,
			__KityBaseClass: Base,
			__KityMethodName: "constructor",
			__KityMethodClass: KityClass
		});
		Object.assign(constructor, {
			__KityClassName: classname,
			__KityBaseClass: Base,
			__KityMethodName: "constructor",
			__KityMethodClass: KityClass
		});
		if (Array.isArray(definition.mixins)) {
			const mixins = KityClass.__KityMixins = { constructor: [] };
			for (const Mixin of definition.mixins) for (const name of Object.keys(Mixin.prototype)) {
				if (name.startsWith("__Kity")) continue;
				if (name === "constructor") mixins.constructor.push(Mixin);
				else KityClass.prototype[name] = mixins[name] = Mixin.prototype[name];
			}
		}
		const members = { ...definition };
		delete members.base;
		delete members.mixins;
		delete members.constructor;
		return extendClass$1(KityClass, members);
	}
	// src/core/browser.js
	var browser = (function() {
		const agent = navigator.userAgent.toLowerCase();
		const opera = window.opera;
		const browser = {
			platform: (function(navigator) {
				return {
					win32: "Win",
					macintel: "Mac"
				}[navigator.platform.toLowerCase()] || "Lux";
			})(navigator),
			lb: (function(agent) {
				if (~agent.indexOf("lbbrowser")) return ~agent.indexOf("msie") ? "ie" : "chrome";
				return false;
			})(agent),
			sg: /se[\s\S]+metasr/.test(agent),
			bd: !!~agent.indexOf("bidubrowser"),
			edge: !!~agent.indexOf("edge"),
			chrome: false,
			opera: !!opera && opera.version,
			webkit: agent.indexOf(" applewebkit/") > -1,
			mac: agent.indexOf("macintosh") > -1
		};
		browser.ie = !browser.lb && /(msie\s|trident.*rv:)([\w.]+)/.test(agent);
		browser.gecko = navigator.product == "Gecko" && !browser.webkit && !browser.opera && !browser.ie;
		let version = 0;
		if (browser.ie) {
			version = (agent.match(/(msie\s|trident.*rv:)([\w.]+)/)[2] || 0) * 1;
			browser.ie11Compat = document.documentMode == 11;
			browser.ie9Compat = document.documentMode == 9;
		}
		if (browser.gecko) {
			let geckoRelease = agent.match(/rv:([\d.]+)/);
			if (geckoRelease) {
				geckoRelease = geckoRelease[1].split(".");
				version = geckoRelease[0] * 1e4 + (geckoRelease[1] || 0) * 100 + (geckoRelease[2] || 0) * 1;
			}
		}
		if (/chrome\/(\d+\.\d)/i.test(agent) && !browser.bd && !browser.opera && !browser.lb && !browser.sg && !browser.edge) browser.chrome = +RegExp["$1"];
		if (/(\d+\.\d)?(?:\.\d)?\s+safari\/?(\d+\.\d+)?/i.test(agent) && !/chrome/i.test(agent)) browser.safari = +(RegExp["$1"] || RegExp["$2"]);
		if (browser.opera) version = parseFloat(opera.version());
		if (browser.webkit) version = parseFloat(agent.match(/ applewebkit\/(\d+)/)[1]);
		if (browser.bd) version = parseFloat(agent.match(/bidubrowser\/(\d+)/)[1]);
		if (browser.opera) version = parseFloat(agent.match(/opr\/(\d+)/)[1]);
		if (browser.edge) version = parseFloat(agent.match(/edge\/(\d+)/)[1]);
		browser.version = version;
		browser.isCompatible = !browser.mobile && (browser.ie && version >= 6 || browser.gecko && version >= 10801 || browser.opera && version >= 9.5 || browser.air && version >= 1 || browser.webkit && version >= 522 || false);
		return browser;
	})();
	// src/graphic/box.js
	var Box$1 = createClass$1("Box", {
		constructor(x, y, width, height) {
			const box = arguments[0];
			if (box && typeof box === "object") {
				x = box.x;
				y = box.y;
				width = box.width;
				height = box.height;
			}
			if (width < 0) x -= width = -width;
			if (height < 0) y -= height = -height;
			this.x = x || 0;
			this.y = y || 0;
			this.width = width || 0;
			this.height = height || 0;
			this.left = this.x;
			this.right = this.x + this.width;
			this.top = this.y;
			this.bottom = this.y + this.height;
			this.cx = this.x + this.width / 2;
			this.cy = this.y + this.height / 2;
		},
		getRangeX() {
			return [this.left, this.right];
		},
		getRangeY() {
			return [this.top, this.bottom];
		},
		merge(another) {
			if (this.isEmpty()) return new Box$1(another.x, another.y, another.width, another.height);
			const left = Math.min(this.left, another.left), right = Math.max(this.right, another.right), top = Math.min(this.top, another.top), bottom = Math.max(this.bottom, another.bottom);
			return new Box$1(left, top, right - left, bottom - top);
		},
		intersect(another) {
			if (!(another instanceof Box$1)) another = new Box$1(another);
			const left = Math.max(this.left, another.left), right = Math.min(this.right, another.right), top = Math.max(this.top, another.top), bottom = Math.min(this.bottom, another.bottom);
			if (left > right || top > bottom) return new Box$1();
			return new Box$1(left, top, right - left, bottom - top);
		},
		expand(top, right, bottom, left) {
			if (arguments.length < 1) return new Box$1(this);
			if (arguments.length < 2) right = top;
			if (arguments.length < 3) bottom = top;
			if (arguments.length < 4) left = right;
			return new Box$1(this.left - left, this.top - top, this.width + right + left, this.height + top + bottom);
		},
		valueOf() {
			return [
				this.x,
				this.y,
				this.width,
				this.height
			];
		},
		toString() {
			return this.valueOf().join(" ");
		},
		isEmpty() {
			return !this.width || !this.height;
		}
	});
	Box$1.parse = function(any) {
		if (typeof any == "string") return Box$1.parse(any.split(/[\s,]+/).map(parseFloat));
		if (any instanceof Array) return new Box$1(any[0], any[1], any[2], any[3]);
		if ("x" in any) return new Box$1(any);
		return null;
	};
	// src/graphic/container.js
	function itemRemove() {
		this.container.removeItem(this);
		return this;
	}
	var container_default = createClass$1("Container", {
		getItems() {
			return this.items || (this.items = []);
		},
		getItem(index) {
			return this.getItems()[index];
		},
		getFirstItem() {
			return this.getItem(0);
		},
		getLastItem() {
			return this.getItem(this.getItems().length - 1);
		},
		indexOf(item) {
			return this.getItems().indexOf(item);
		},
		eachItem(fn) {
			const items = this.getItems();
			const length = items.length;
			let i = 0;
			for (; i < length; i++) fn.call(this, i, items[i]);
			return this;
		},
		addItem(item, pos, noEvent) {
			const items = this.getItems(), length = items.length;
			if (~items.indexOf(item)) return this;
			if (!(pos >= 0 && pos < length)) pos = length;
			items.splice(pos, 0, item);
			if (typeof item === "object") {
				item.container = this;
				item.remove = itemRemove;
			}
			this.handleAdd(item, pos);
			if (!noEvent) this.onContainerChanged("add", [item]);
			return this;
		},
		addItems(items) {
			for (let i = 0, l = items.length; i < l; i++) this.addItem(items[i], -1, true);
			this.onContainerChanged("add", items);
			return this;
		},
		setItems(items) {
			return this.clear().addItems(items);
		},
		appendItem(item) {
			return this.addItem(item);
		},
		prependItem(item) {
			return this.addItem(item, 0);
		},
		removeItem(pos, noEvent) {
			if (typeof pos !== "number") return this.removeItem(this.indexOf(pos));
			const items = this.getItems(), item = items[pos];
			if (item === void 0) return this;
			items.splice(pos, 1);
			if (item.container) delete item.container;
			if (item.remove) delete item.remove;
			this.handleRemove(item, pos);
			if (!noEvent) this.onContainerChanged("remove", [item]);
			return this;
		},
		clear() {
			const removed = [];
			let item;
			while (item = this.getFirstItem()) {
				removed.push(item);
				this.removeItem(0, true);
			}
			this.onContainerChanged("remove", removed);
			return this;
		},
		onContainerChanged(_type, _items) {},
		handleAdd(_item, _index) {},
		handleRemove(_item, _index) {}
	});
	// src/graphic/pointcontainer.js
	var pointcontainer_default = createClass$1("PointContainer", {
		base: container_default,
		constructor() {
			this.callBase();
		},
		addPoint(...args) {
			return this.addItem(...args);
		},
		prependPoint(...args) {
			return this.prependItem(...args);
		},
		appendPoint(...args) {
			return this.appendItem(...args);
		},
		removePoint(...args) {
			return this.removeItem(...args);
		},
		addPoints(...args) {
			return this.addItems(...args);
		},
		setPoints(...args) {
			return this.setItems(...args);
		},
		getPoint(...args) {
			return this.getItem(...args);
		},
		getPoints(...args) {
			return this.getItems(...args);
		},
		getFirstPoint(...args) {
			return this.getFirstItem(...args);
		},
		getLastPoint(...args) {
			return this.getLastItem(...args);
		}
	});
	// src/graphic/svg.js
	var doc = document;
	var id = 0;
	var svg = {
		createNode(name) {
			const node = doc.createElementNS(svg.ns, name);
			node.id = "kity_" + name + "_" + id++;
			return node;
		},
		defaults: {
			stroke: "none",
			fill: "none"
		},
		xlink: "http://www.w3.org/1999/xlink",
		ns: "http://www.w3.org/2000/svg"
	};
	// src/graphic/point.js
	var Point$1 = createClass$1("Point", {
		constructor(x, y) {
			this.x = x || 0;
			this.y = y || 0;
		},
		offset(dx, dy) {
			if (arguments.length == 1) {
				dy = dx.y;
				dx = dx.x;
			}
			return new Point$1(this.x + dx, this.y + dy);
		},
		valueOf() {
			return [this.x, this.y];
		},
		toString() {
			return this.valueOf().join(" ");
		},
		spof() {
			return new Point$1((this.x | 0) + .5, (this.y | 0) + .5);
		},
		round() {
			return new Point$1(this.x | 0, this.y | 0);
		},
		isOrigin() {
			return this.x === 0 && this.y === 0;
		}
	});
	Point$1.fromPolar = function(radius, angle, unit) {
		if (unit != "rad") angle = angle / 180 * Math.PI;
		return new Point$1(radius * Math.cos(angle), radius * Math.sin(angle));
	};
	Point$1.parse = function(unknown) {
		if (!unknown) return new Point$1();
		if (unknown instanceof Point$1) return unknown;
		if (typeof unknown == "string") return Point$1.parse(unknown.split(/\s*[\s,]\s*/));
		if ("0" in unknown && "1" in unknown) return new Point$1(unknown[0], unknown[1]);
	};
	// src/graphic/matrix.js
	var mPattern = /matrix\s*\((.+)\)/i;
	function mergeMatrixData(m2, m1) {
		return {
			a: m1.a * m2.a + m1.c * m2.b,
			b: m1.b * m2.a + m1.d * m2.b,
			c: m1.a * m2.c + m1.c * m2.d,
			d: m1.b * m2.c + m1.d * m2.d,
			e: m1.a * m2.e + m1.c * m2.f + m1.e,
			f: m1.b * m2.e + m1.d * m2.f + m1.f
		};
	}
	function d2r(deg) {
		return deg * Math.PI / 180;
	}
	var Matrix$1 = createClass$1("Matrix", {
		constructor(...args) {
			if (args.length) this.setMatrix(...args);
			else this.setMatrix(1, 0, 0, 1, 0, 0);
		},
		translate(x, y) {
			this.m = mergeMatrixData(this.m, {
				a: 1,
				c: 0,
				e: x,
				b: 0,
				d: 1,
				f: y
			});
			return this;
		},
		rotate(deg) {
			const rad = d2r(deg);
			const sin = Math.sin(rad), cos = Math.cos(rad);
			this.m = mergeMatrixData(this.m, {
				a: cos,
				c: -sin,
				e: 0,
				b: sin,
				d: cos,
				f: 0
			});
			return this;
		},
		scale(sx, sy) {
			if (sy === void 0) sy = sx;
			this.m = mergeMatrixData(this.m, {
				a: sx,
				c: 0,
				e: 0,
				b: 0,
				d: sy,
				f: 0
			});
			return this;
		},
		skew(degX, degY) {
			if (degY === void 0) degY = degX;
			const tx = Math.tan(d2r(degX)), ty = Math.tan(d2r(degY));
			this.m = mergeMatrixData(this.m, {
				a: 1,
				c: tx,
				e: 0,
				b: ty,
				d: 1,
				f: 0
			});
			return this;
		},
		inverse() {
			const { a, b, c, d, e, f } = this.m;
			const k = a * d - b * c;
			return new Matrix$1(d / k, -b / k, -c / k, a / k, (c * f - e * d) / k, (b * e - a * f) / k);
		},
		setMatrix(a, b, c, d, e, f) {
			if (arguments.length === 1) this.m = utils.clone(a);
			else this.m = {
				a,
				b,
				c,
				d,
				e,
				f
			};
			return this;
		},
		getMatrix() {
			return utils.clone(this.m);
		},
		getTranslate() {
			const m = this.m;
			return {
				x: m.e / m.a,
				y: m.f / m.d
			};
		},
		mergeMatrix(matrix) {
			return new Matrix$1(mergeMatrixData(this.m, matrix.m));
		},
		merge(matrix) {
			return this.mergeMatrix(matrix);
		},
		toString() {
			return this.valueOf().join(" ");
		},
		valueOf() {
			const m = this.m;
			return [
				m.a,
				m.b,
				m.c,
				m.d,
				m.e,
				m.f
			];
		},
		equals(matrix) {
			const m1 = this.m, m2 = matrix.m;
			return m1.a == m2.a && m1.b == m2.b && m1.c == m2.c && m1.d == m2.d && m1.e == m2.e && m1.f == m2.f;
		},
		transformPoint(...point) {
			return Matrix$1.transformPoint(...point, this.m);
		},
		transformBox(box) {
			return Matrix$1.transformBox(box, this.m);
		},
		clone() {
			return new Matrix$1(this.m);
		}
	});
	Matrix$1.parse = function(str) {
		let match;
		const f = parseFloat;
		if (str instanceof Array) return new Matrix$1({
			a: str[0],
			b: str[1],
			c: str[2],
			d: str[3],
			e: str[4],
			f: str[5]
		});
		if (match = mPattern.exec(str)) {
			let values = match[1].split(",");
			if (values.length != 6) values = match[1].split(" ");
			return new Matrix$1({
				a: f(values[0]),
				b: f(values[1]),
				c: f(values[2]),
				d: f(values[3]),
				e: f(values[4]),
				f: f(values[5])
			});
		}
		return new Matrix$1();
	};
	Matrix$1.transformPoint = function(x, y, m) {
		if (arguments.length === 2) {
			m = y;
			y = x.y;
			x = x.x;
		}
		return new Point$1(m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f);
	};
	Matrix$1.transformBox = function(box, matrix) {
		let xMin = Number.MAX_VALUE;
		let xMax = -Number.MAX_VALUE;
		let yMin = Number.MAX_VALUE;
		let yMax = -Number.MAX_VALUE;
		const bps = [
			[box.x, box.y],
			[box.x + box.width, box.y],
			[box.x, box.y + box.height],
			[box.x + box.width, box.y + box.height]
		];
		let bp;
		let rp;
		const rps = [];
		while (bp = bps.pop()) {
			rp = Matrix$1.transformPoint(bp[0], bp[1], matrix);
			rps.push(rp);
			xMin = Math.min(xMin, rp.x);
			xMax = Math.max(xMax, rp.x);
			yMin = Math.min(yMin, rp.y);
			yMax = Math.max(yMax, rp.y);
		}
		box = new Box$1({
			x: xMin,
			y: yMin,
			width: xMax - xMin,
			height: yMax - yMin
		});
		utils.extend(box, { closurePoints: rps });
		return box;
	};
	Matrix$1.getCTM = function(target, refer) {
		let ctm = {
			a: 1,
			b: 0,
			c: 0,
			d: 1,
			e: 0,
			f: 0
		};
		const node = target.shapeNode || target.node;
		refer = refer || "parent";
		function getTransformToElement(target, source) {
			let matrix;
			try {
				matrix = source.getScreenCTM().inverse();
			} catch {
				throw new Error("Can not inverse source element' ctm.");
			}
			return matrix.multiply(target.getScreenCTM());
		}
		switch (refer) {
			case "screen":
				ctm = node.getScreenCTM();
				break;
			case "doc":
			case "paper":
				ctm = node.getCTM();
				break;
			case "view":
			case "top":
				if (target.getPaper()) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(target.getPaper().shapeNode) : getTransformToElement(node, target.getPaper().shapeNode);
				break;
			case "parent":
				if (target.node.parentNode) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(target.node.parentNode) : getTransformToElement(node, target.node.parentNode);
				break;
			default: if (refer.node) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(refer.shapeNode || refer.node) : getTransformToElement(node, refer.shapeNode || refer.node);
		}
		return ctm ? new Matrix$1(ctm.a, ctm.b, ctm.c, ctm.d, ctm.e, ctm.f) : new Matrix$1();
	};
	// src/graphic/shapeevent.js
	var shapeevent_default = createClass$1("ShapeEvent", {
		constructor(event) {
			let target = null;
			if (!utils.isObject(event.target)) {
				this.type = event.type;
				target = event.target;
				if (target.correspondingUseElement) target = target.correspondingUseElement;
				this.originEvent = event;
				this.targetShape = target.shape || target.paper || event.currentTarget && (event.currentTarget.shape || event.currentTarget.paper);
				if (event._kityParam) utils.extend(this, event._kityParam);
			} else utils.extend(this, event);
		},
		preventDefault() {
			const evt = this.originEvent;
			if (!evt) return true;
			if (evt.preventDefault) {
				evt.preventDefault();
				return evt.cancelable;
			} else {
				evt.returnValue = false;
				return true;
			}
		},
		getPosition(refer, touchIndex) {
			if (!this.originEvent) return null;
			const eventClient = this.originEvent.touches ? this.originEvent.touches[touchIndex || 0] : this.originEvent;
			const target = this.targetShape;
			const targetNode = target.shapeNode || target.node;
			const pScreen = new Point$1(eventClient && eventClient.clientX || 0, eventClient && eventClient.clientY || 0);
			const pTarget = Matrix$1.transformPoint(pScreen, targetNode.getScreenCTM().inverse());
			return Matrix$1.getCTM(target, refer || "view").transformPoint(pTarget);
		},
		stopPropagation() {
			const evt = this.originEvent;
			if (!evt) return true;
			if (evt.stopPropagation) evt.stopPropagation();
			else evt.cancelBubble = false;
		}
	});
	// src/graphic/eventhandler.js
	var INNER_HANDLER_CACHE = {};
	var USER_HANDLER_CACHE = {};
	var guid = 0;
	function _addEvent(type, handler, isOnce) {
		isOnce = !!isOnce;
		if (utils.isString(type)) type = type.match(/\S+/g);
		utils.each(type, function(currentType) {
			listen.call(this, this.node, currentType, handler, isOnce);
		}, this);
		return this;
	}
	function _removeEvent(type, handler) {
		var _USER_HANDLER_CACHE$e;
		const eventId = this._EVNET_UID;
		const handlers = (_USER_HANDLER_CACHE$e = USER_HANDLER_CACHE[eventId]) === null || _USER_HANDLER_CACHE$e === void 0 ? void 0 : _USER_HANDLER_CACHE$e[type];
		if (!handlers) return this;
		const remaining = handler === void 0 ? [] : handlers.filter((entry) => entry !== handler && entry.handler !== handler);
		USER_HANDLER_CACHE[eventId][type] = remaining;
		if (!remaining.length) {
			deleteDomEvent(this.node, type, INNER_HANDLER_CACHE[eventId][type]);
			delete USER_HANDLER_CACHE[eventId][type];
			delete INNER_HANDLER_CACHE[eventId][type];
		}
		return this;
	}
	function listen(node, type, handler, isOnce) {
		const eid = this._EVNET_UID, targetObject = this;
		if (!INNER_HANDLER_CACHE[eid]) INNER_HANDLER_CACHE[eid] = {};
		if (!INNER_HANDLER_CACHE[eid][type]) INNER_HANDLER_CACHE[eid][type] = function kityEventHandler(e) {
			e = new shapeevent_default(e || window.event);
			utils.each((USER_HANDLER_CACHE[eid][type] || []).slice(), (entry) => {
				var _USER_HANDLER_CACHE$e2;
				let result;
				if ((_USER_HANDLER_CACHE$e2 = USER_HANDLER_CACHE[eid][type]) === null || _USER_HANDLER_CACHE$e2 === void 0 ? void 0 : _USER_HANDLER_CACHE$e2.includes(entry)) {
					if (entry.once) _removeEvent.call(targetObject, type, entry);
					result = entry.handler.call(targetObject, e);
				}
				return result;
			}, targetObject);
		};
		if (!USER_HANDLER_CACHE[eid]) USER_HANDLER_CACHE[eid] = {};
		if (!USER_HANDLER_CACHE[eid][type]) {
			USER_HANDLER_CACHE[eid][type] = [{
				handler,
				once: isOnce
			}];
			if (!!node && "on" + type in node) bindDomEvent(node, type, INNER_HANDLER_CACHE[eid][type]);
		} else USER_HANDLER_CACHE[eid][type].push({
			handler,
			once: isOnce
		});
	}
	function bindDomEvent(node, type, handler) {
		if (node.addEventListener) node.addEventListener(type, handler, false);
		else node.attachEvent("on" + type, handler);
	}
	function deleteDomEvent(node, type, handler) {
		if (!node) return;
		if (node.removeEventListener) node.removeEventListener(type, handler, false);
		else node.detachEvent(type, handler);
	}
	function sendMessage(messageObj, type, msg) {
		let event = null;
		let handler = null;
		const handlers = INNER_HANDLER_CACHE[messageObj._EVNET_UID];
		if (!handlers) return;
		handler = handlers[type];
		if (!handler) return;
		event = utils.extend({
			type,
			target: messageObj
		}, msg || {});
		handler.call(messageObj, event);
	}
	var eventhandler_default = createClass$1("EventHandler", {
		constructor() {
			this._EVNET_UID = ++guid;
		},
		addEventListener(type, handler) {
			return _addEvent.call(this, type, handler, false);
		},
		addOnceEventListener(type, handler) {
			return _addEvent.call(this, type, handler, true);
		},
		removeEventListener(type, handler) {
			return _removeEvent.call(this, type, handler);
		},
		on(...args) {
			return this.addEventListener(...args);
		},
		once(...args) {
			return this.addOnceEventListener(...args);
		},
		off(...args) {
			return this.removeEventListener(...args);
		},
		fire(...args) {
			return this.trigger(...args);
		},
		trigger(type, params) {
			sendMessage(this, type, params);
			return this;
		}
	});
	// src/graphic/styled.js
	var ClassList = createClass$1("ClassList", {
		constructor(node) {
			this._node = node;
			this._list = node.className.toString().split(" ");
		},
		_update() {
			this._node.className = this._list.join(" ");
		},
		add(name) {
			this._list.push(name);
			this._update();
		},
		remove(name) {
			const index = this._list.indexOf(name);
			if (~index) this._list.splice(index, 1);
			this._update();
		},
		contains(name) {
			return !!~this._list.indexOf(name);
		}
	});
	function getClassList(node) {
		if (!node.classList) node.classList = new ClassList(node);
		return node.classList;
	}
	var styled_default = createClass$1("Styled", {
		addClass(name) {
			getClassList(this.node).add(name);
			return this;
		},
		removeClass(name) {
			getClassList(this.node).remove(name);
			return this;
		},
		hasClass(name) {
			return getClassList(this.node).contains(name);
		},
		setStyle(styles) {
			if (arguments.length == 2) {
				this.node.style[arguments[0]] = arguments[1];
				return this;
			}
			for (const name in styles) if (styles.hasOwnProperty(name)) this.node.style[name] = styles[name];
			return this;
		}
	});
	// src/graphic/shape.js
	var Shape$1 = createClass$1("Shape", {
		mixins: [
			eventhandler_default,
			styled_default,
			createClass$1("Data", {
				constructor() {
					this._data = {};
				},
				setData(name, value) {
					this._data[name] = value;
					return this;
				},
				getData(name) {
					return this._data[name];
				},
				removeData(name) {
					delete this._data[name];
					return this;
				}
			})
		],
		constructor: function Shape(tagName) {
			this.node = svg.createNode(tagName);
			this.node.shape = this;
			this.transform = {
				translate: null,
				rotate: null,
				scale: null,
				matrix: null
			};
			this.callMixin();
		},
		getId() {
			return this.node.id;
		},
		setId(id) {
			this.node.id = id;
			return this;
		},
		getNode() {
			return this.node;
		},
		getBoundaryBox() {
			let box;
			try {
				box = this.node.getBBox();
			} catch {
				box = {
					x: this.node.clientLeft,
					y: this.node.clientTop,
					width: this.node.clientWidth,
					height: this.node.clientHeight
				};
			}
			return new Box$1(box);
		},
		getRenderBox(refer) {
			const box = this.getBoundaryBox();
			return this.getTransform(refer).transformBox(box);
		},
		getWidth() {
			return this.getRenderBox().width;
		},
		getHeight() {
			return this.getRenderBox().height;
		},
		getSize() {
			const box = this.getRenderBox();
			delete box.x;
			delete box.y;
			return box;
		},
		setOpacity(value) {
			this.node.setAttribute("opacity", value);
			return this;
		},
		getOpacity() {
			const opacity = this.node.getAttribute("opacity");
			return opacity ? +opacity : 1;
		},
		setVisible(value) {
			if (value) this.node.removeAttribute("display");
			else this.node.setAttribute("display", "none");
			return this;
		},
		getVisible() {
			this.node.getAttribute("display");
		},
		hasAncestor(node) {
			let parent = this.container;
			while (parent) {
				if (parent === node) return true;
				parent = parent.container;
			}
			return false;
		},
		getTransform(refer) {
			return Matrix$1.getCTM(this, refer);
		},
		clearTransform() {
			this.node.removeAttribute("transform");
			this.transform = {
				translate: null,
				rotate: null,
				scale: null,
				matrix: null
			};
			this.trigger("shapeupdate", { type: "transform" });
			return this;
		},
		_applyTransform() {
			const t = this.transform, result = [];
			if (t.translate) result.push([
				"translate(",
				t.translate,
				")"
			]);
			if (t.rotate) result.push([
				"rotate(",
				t.rotate,
				")"
			]);
			if (t.scale) result.push([
				"scale(",
				t.scale,
				")"
			]);
			if (t.matrix) result.push([
				"matrix(",
				t.matrix,
				")"
			]);
			this.node.setAttribute("transform", utils.flatten(result).join(" "));
			return this;
		},
		setMatrix(m) {
			this.transform.matrix = m;
			return this._applyTransform();
		},
		setTranslate(...translation) {
			this.transform.translate = translation[0] === null ? null : translation;
			return this._applyTransform();
		},
		setRotate(...rotation) {
			this.transform.rotate = rotation[0] === null ? null : rotation;
			return this._applyTransform();
		},
		setScale(...scale) {
			this.transform.scale = scale[0] === null ? null : scale;
			return this._applyTransform();
		},
		translate(dx, dy) {
			const m = this.transform.matrix || new Matrix$1();
			if (dy === void 0) dy = 0;
			this.transform.matrix = m.translate(dx, dy);
			return this._applyTransform();
		},
		rotate(deg) {
			const m = this.transform.matrix || new Matrix$1();
			this.transform.matrix = m.rotate(deg);
			return this._applyTransform();
		},
		scale(sx, sy) {
			const m = this.transform.matrix || new Matrix$1();
			if (sy === void 0) sy = sx;
			this.transform.matrix = m.scale(sx, sy);
			return this._applyTransform();
		},
		skew(sx, sy) {
			const m = this.transform.matrix || new Matrix$1();
			if (sy === void 0) sy = sx;
			this.transform.matrix = m.skew(sx, sy);
			return this._applyTransform();
		},
		stroke(pen, width) {
			if (pen && pen.stroke) pen.stroke(this);
			else if (pen) {
				this.node.setAttribute("stroke", pen.toString());
				if (width) this.node.setAttribute("stroke-width", width);
			} else if (pen === null) this.node.removeAttribute("stroe");
			return this;
		},
		fill(brush) {
			if (brush) this.node.setAttribute("fill", brush.toString());
			if (brush === null) this.node.removeAttribute("fill");
			return this;
		},
		setAttr(a, v) {
			const me = this;
			if (utils.isObject(a)) utils.each(a, (val, key) => {
				me.setAttr(key, val);
			});
			if (v === void 0 || v === null || v === "") this.node.removeAttribute(a);
			else this.node.setAttribute(a, v);
			return this;
		},
		getAttr(a) {
			return this.node.getAttribute(a);
		}
	});
	// src/graphic/vector.js
	var Vector$1 = createClass$1("Vector", {
		base: Point$1,
		constructor(x, y) {
			this.callBase(x, y);
		},
		square() {
			return this.x * this.x + this.y * this.y;
		},
		length() {
			return Math.sqrt(this.square());
		},
		add(q) {
			return new Vector$1(this.x + q.x, this.y + q.y);
		},
		minus(q) {
			return new Vector$1(this.x - q.x, this.y - q.y);
		},
		dot(q) {
			return this.x * q.x + this.y * q.y;
		},
		project(q) {
			return q.multipy(this.dot(q) / q.square());
		},
		normalize(length) {
			if (length === void 0) length = 1;
			return this.multipy(length / this.length());
		},
		multipy(scale) {
			return new Vector$1(this.x * scale, this.y * scale);
		},
		rotate(angle, unit) {
			if (unit == "rad") angle = angle / Math.PI * 180;
			const p = new Matrix$1().rotate(angle).transformPoint(this);
			return new Vector$1(p.x, p.y);
		},
		vertical() {
			return new Vector$1(this.y, -this.x);
		},
		reverse() {
			return this.multipy(-1);
		},
		getAngle() {
			const length = this.length();
			if (length === 0) return 0;
			const rad = Math.acos(this.x / length);
			return (this.y > 0 ? 1 : -1) * 180 * rad / Math.PI;
		}
	});
	Vector$1.fromPoints = function(p1, p2) {
		return new Vector$1(p2.x - p1.x, p2.y - p1.y);
	};
	Vector$1.fromPolar = function(...args) {
		const p = Point$1.fromPolar(...args);
		return new Vector$1(p.x, p.y);
	};
	extendClass$1(Point$1, { asVector() {
		return new Vector$1(this.x, this.y);
	} });
	// src/graphic/geometry.js
	var g$1 = {};
	var pathCommand = /([achlmrqstvz])[\s,]*((-?\d*\.?\d*(?:e[-+]?\d+)?[\s]*,?\s*)+)/gi;
	var pathValues = /(-?\d*\.?\d*(?:e[-+]?\d+)?)\s*,?\s*/gi;
	var paramCounts = {
		a: 7,
		c: 6,
		h: 1,
		l: 2,
		m: 2,
		q: 4,
		s: 4,
		t: 2,
		v: 1,
		z: 0
	};
	function pathClone(path) {
		let i;
		let j;
		let segment;
		let segmentCopy;
		const result = [];
		for (i = 0; i < path.length; i++) {
			segment = path[i];
			result.push(segmentCopy = []);
			for (j = 0; j < segment.length; j++) segmentCopy.push(segment[j]);
		}
		if (path.isUniform) result.isUniform = true;
		if (path.isAbsolute) result.isAbsolute = true;
		if (path.isCurve) result.isCurve = true;
		return result;
	}
	function cacher(f, scope, postprocessor) {
		function repush(array, item) {
			for (let i = 0, ii = array.length; i < ii; i++) if (array[i] === item) return array.push(array.splice(i, 1)[0]);
		}
		function newf(...arg) {
			const args = arg.join("␀"), cache = newf.cache = newf.cache || {}, count = newf.count = newf.count || [];
			if (cache.hasOwnProperty(args)) {
				repush(count, args);
				return postprocessor ? postprocessor(cache[args]) : cache[args];
			}
			if (count.length >= 1e3) delete cache[count.shift()];
			count.push(args);
			cache[args] = f.apply(scope, arg);
			return postprocessor ? postprocessor(cache[args]) : cache[args];
		}
		return newf;
	}
	g$1.pathToString = function(pathSegment) {
		pathSegment = pathSegment || this;
		if (typeof pathSegment == "string") return pathSegment;
		if (pathSegment instanceof Array) {
			pathSegment = utils.flatten(pathSegment);
			return pathSegment.join(",").replace(/,?([achlmqrstvxz]),?/gi, "$1");
		}
	};
	g$1.parsePathString = cacher((pathString) => {
		const data = [];
		pathString.replace(pathCommand, (a, b, c) => {
			const params = [];
			let name = b.toLowerCase();
			c.replace(pathValues, (a, b) => {
				if (b) params.push(+b);
			});
			if (name == "m" && params.length > 2) {
				data.push([b].concat(params.splice(0, 2)));
				name = "l";
				b = b == "m" ? "l" : "L";
			}
			if (name == "r") data.push([b].concat(params));
			else while (params.length >= paramCounts[name]) {
				data.push([b].concat(params.splice(0, paramCounts[name])));
				if (!paramCounts[name]) break;
			}
		});
		data.isUniform = true;
		data.toString = g$1.pathToString;
		return data;
	});
	g$1.pathToAbsolute = cacher((path) => {
		const pathArray = path.isUniform ? path : g$1.parsePathString(g$1.pathToString(path));
		const res = [];
		let x = 0;
		let y = 0;
		let mx = 0;
		let my = 0;
		let start = 0;
		let r;
		let pa;
		let i;
		let j;
		let k;
		let ii;
		let jj;
		let kk;
		if (pathArray[0][0] == "M") {
			x = +pathArray[0][1];
			y = +pathArray[0][2];
			mx = x;
			my = y;
			start++;
			res[0] = [
				"M",
				x,
				y
			];
		}
		for (i = start, ii = pathArray.length; i < ii; i++) {
			res.push(r = []);
			pa = pathArray[i];
			if (pa[0] != pa[0].toUpperCase()) {
				r[0] = pa[0].toUpperCase();
				switch (r[0]) {
					case "A":
						r[1] = pa[1];
						r[2] = pa[2];
						r[3] = pa[3];
						r[4] = pa[4];
						r[5] = pa[5];
						r[6] = +(pa[6] + x);
						r[7] = +(pa[7] + y);
						break;
					case "V":
						r[1] = +pa[1] + y;
						break;
					case "H":
						r[1] = +pa[1] + x;
						break;
					case "M":
						mx = +pa[1] + x;
						my = +pa[2] + y;
						break;
					default: for (j = 1, jj = pa.length; j < jj; j++) r[j] = +pa[j] + (j % 2 ? x : y);
				}
			} else for (k = 0, kk = pa.length; k < kk; k++) r[k] = pa[k];
			switch (r[0]) {
				case "Z":
					x = mx;
					y = my;
					break;
				case "H":
					x = r[1];
					break;
				case "V":
					y = r[1];
					break;
				case "M":
					mx = r[r.length - 2];
					my = r[r.length - 1];
					break;
				default:
					x = r[r.length - 2];
					y = r[r.length - 1];
			}
		}
		res.isUniform = true;
		res.isAbsolute = true;
		res.toString = g$1.pathToString;
		return res;
	});
	function a2c(x1, y1, rx, ry, angle, laf, sf, x2, y2, recursive) {
		const math = Math;
		const PI = math.PI;
		const abs = Math.abs;
		const _120 = PI * 120 / 180;
		const rad = PI / 180 * (+angle || 0);
		let res = [];
		let xy;
		const rotate = function(x, y, rad) {
			return {
				x: x * math.cos(rad) - y * math.sin(rad),
				y: x * math.sin(rad) + y * math.cos(rad)
			};
		};
		let h;
		let x;
		let y;
		let rx2;
		let ry2;
		let k;
		let cx;
		let cy;
		let f1;
		let f2;
		let df;
		let f2old;
		let x2old;
		let y2old;
		let newres;
		let i;
		let ii;
		if (!recursive) {
			xy = rotate(x1, y1, -rad);
			x1 = xy.x;
			y1 = xy.y;
			xy = rotate(x2, y2, -rad);
			x2 = xy.x;
			y2 = xy.y;
			x = (x1 - x2) / 2;
			y = (y1 - y2) / 2;
			h = x * x / (rx * rx) + y * y / (ry * ry);
			if (h > 1) {
				h = math.sqrt(h);
				rx = h * rx;
				ry = h * ry;
			}
			rx2 = rx * rx;
			ry2 = ry * ry;
			k = (laf == sf ? -1 : 1) * math.sqrt(abs((rx2 * ry2 - rx2 * y * y - ry2 * x * x) / (rx2 * y * y + ry2 * x * x)));
			cx = k * rx * y / ry + (x1 + x2) / 2;
			cy = k * -ry * x / rx + (y1 + y2) / 2;
			f1 = math.asin(((y1 - cy) / ry).toFixed(9));
			f2 = math.asin(((y2 - cy) / ry).toFixed(9));
			f1 = x1 < cx ? PI - f1 : f1;
			f2 = x2 < cx ? PI - f2 : f2;
			if (f1 < 0) f1 = PI * 2 + f1;
			if (f2 < 0) f2 = PI * 2 + f2;
			if (sf && f1 > f2) f1 = f1 - PI * 2;
			if (!sf && f2 > f1) f2 = f2 - PI * 2;
		} else {
			f1 = recursive[0];
			f2 = recursive[1];
			cx = recursive[2];
			cy = recursive[3];
		}
		df = f2 - f1;
		if (abs(df) > _120) {
			f2old = f2;
			x2old = x2;
			y2old = y2;
			f2 = f1 + _120 * (sf && f2 > f1 ? 1 : -1);
			x2 = cx + rx * math.cos(f2);
			y2 = cy + ry * math.sin(f2);
			res = a2c(x2, y2, rx, ry, angle, 0, sf, x2old, y2old, [
				f2,
				f2old,
				cx,
				cy
			]);
		}
		df = f2 - f1;
		const c1 = math.cos(f1);
		const s1 = math.sin(f1);
		const c2 = math.cos(f2);
		const s2 = math.sin(f2);
		const t = math.tan(df / 4);
		const hx = 4 / 3 * rx * t;
		const hy = 4 / 3 * ry * t;
		const m1 = [x1, y1];
		const m2 = [x1 + hx * s1, y1 - hy * c1];
		const m3 = [x2 + hx * s2, y2 - hy * c2];
		const m4 = [x2, y2];
		m2[0] = 2 * m1[0] - m2[0];
		m2[1] = 2 * m1[1] - m2[1];
		if (recursive) return [
			m2,
			m3,
			m4
		].concat(res);
		else {
			res = [
				m2,
				m3,
				m4
			].concat(res).join().split(",");
			newres = [];
			for (i = 0, ii = res.length; i < ii; i++) newres[i] = i % 2 ? rotate(res[i - 1], res[i], rad).y : rotate(res[i], res[i + 1], rad).x;
			return newres;
		}
	}
	function q2c(x1, y1, ax, ay, x2, y2) {
		const _13 = 1 / 3, _23 = 2 / 3;
		return [
			_13 * x1 + _23 * ax,
			_13 * y1 + _23 * ay,
			_13 * x2 + _23 * ax,
			_13 * y2 + _23 * ay,
			x2,
			y2
		];
	}
	g$1.pathToCurve = cacher((path) => {
		let i;
		let j;
		let command;
		let param;
		let initPoint;
		let currentPoint;
		let endPoint;
		let shouldClose;
		let lastControlPoint;
		let aussumedControlPoint;
		let controlPoint1;
		let controlPoint2;
		const res = [];
		if (!path.isAbsolute) path = g$1.pathToAbsolute(path);
		for (i = 0; i < path.length; i++) {
			command = path[i][0];
			param = path[i].slice(1);
			if (command == "M") {
				initPoint = lastControlPoint = currentPoint = param;
				res.push(path[i]);
				continue;
			}
			if (command == "Z") {
				shouldClose = true;
				command = "L";
				param = initPoint;
			}
			endPoint = param.slice(param.length - 2);
			if (command == "H") {
				endPoint = [param[0], currentPoint[1]];
				command = "L";
			}
			if (command == "V") {
				endPoint = [currentPoint[0], param[0]];
				command = "L";
			}
			if (command == "S" || command == "T") aussumedControlPoint = [currentPoint[0] + (currentPoint[0] - lastControlPoint[0]), currentPoint[1] + (currentPoint[1] - lastControlPoint[1])];
			switch (command) {
				case "L":
					controlPoint1 = currentPoint;
					controlPoint2 = endPoint;
					break;
				case "C":
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "S":
					controlPoint1 = aussumedControlPoint.slice();
					controlPoint2 = param.slice(0, 2);
					break;
				case "Q":
					lastControlPoint = param.slice(0, 2);
					param = q2c.apply(null, currentPoint.concat(param));
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "T":
					param = q2c.apply(null, currentPoint.concat(aussumedControlPoint).concat(param));
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "A":
					param = a2c.apply(null, currentPoint.concat(param));
					j = 0;
					while (j in param) {
						controlPoint1 = param.slice(j, j + 2);
						controlPoint2 = param.slice(j + 2, j + 4);
						endPoint = param.slice(j + 4, j + 6);
						res.push(["C"].concat(controlPoint1).concat(controlPoint2).concat(endPoint));
						j += 6;
					}
			}
			if (command != "A") res.push(["C"].concat(controlPoint1).concat(controlPoint2).concat(endPoint));
			currentPoint = endPoint;
			if (command != "Q") lastControlPoint = controlPoint2;
			if (shouldClose) {
				res.push(["Z"]);
				shouldClose = false;
			}
		}
		res.isUniform = true;
		res.isAbsolute = true;
		res.isCurve = true;
		res.toString = g$1.pathToString;
		return res;
	});
	function cutBezier(bezierArray, t) {
		function __(t) {
			return function(p, q) {
				return p + t * (q - p);
			};
		}
		const _ = __(t || .5), ba = bezierArray, ax = ba[0], ay = ba[1], bx = ba[2], by = ba[3], cx = ba[4], cy = ba[5], dx = ba[6], dy = ba[7], ex = _(ax, bx), ey = _(ay, by), fx = _(bx, cx), fy = _(by, cy), gx = _(cx, dx), gy = _(cy, dy), hx = _(ex, fx), hy = _(ey, fy), jx = _(fx, gx), jy = _(fy, gy), kx = _(hx, jx), ky = _(hy, jy);
		return [[
			ax,
			ay,
			ex,
			ey,
			hx,
			hy,
			kx,
			ky
		], [
			kx,
			ky,
			jx,
			jy,
			gx,
			gy,
			dx,
			dy
		]];
	}
	g$1.cutBezier = cacher(cutBezier);
	g$1.subBezier = function(bezierArray, t, t0) {
		const b2t = cutBezier(bezierArray, t)[0];
		return t0 ? cutBezier(b2t, t0 / t)[1] : b2t;
	};
	g$1.pointAtBezier = function(bezierArray, t) {
		const b2t = cutBezier(bezierArray, t)[0];
		const p = Point$1.parse(b2t.slice(6)), c = Point$1.parse(b2t.slice(4, 2)), v = Vector$1.fromPoints(c, p);
		if (t === 0) p.tan = g$1.pointAtBezier(bezierArray, .01).tan;
		else p.tan = v.normalize();
		return p;
	};
	g$1.bezierLength = cacher((bezierArray) => {
		function f(x) {
			let m = c0 * Math.pow(x, 4) + c1 * Math.pow(x, 3) + c2 * Math.pow(x, 2) + c3 * x + c4;
			if (m < 0) m = 0;
			return Math.pow(m, .5);
		}
		const arr = bezierArray;
		const cx0 = -3 * arr[0] + 9 * arr[2] - 9 * arr[4] + 3 * arr[6];
		const cx1 = 6 * arr[0] - 12 * arr[2] + 6 * arr[4];
		const cx2 = -3 * arr[0] + 3 * arr[2];
		const cy0 = -3 * arr[1] + 9 * arr[3] - 9 * arr[5] + 3 * arr[7];
		const cy1 = 6 * arr[1] - 12 * arr[3] + 6 * arr[5];
		const cy2 = -3 * arr[1] + 3 * arr[3];
		const c0 = Math.pow(cx0, 2) + Math.pow(cy0, 2);
		const c1 = 2 * (cx0 * cx1 + cy0 * cy1);
		const c2 = 2 * (cx0 * cx2 + cy0 * cy2) + Math.pow(cx1, 2) + Math.pow(cy1, 2);
		const c3 = 2 * (cx1 * cx2 + cy1 * cy2);
		const c4 = Math.pow(cx2, 2) + Math.pow(cy2, 2);
		return (f(0) + f(1) + 4 * (f(.125) + f(.375) + f(.625) + f(.875)) + 2 * (f(.25) + f(.5) + f(.75))) / 24;
	});
	var getBezierPathSegmentRanges = cacher((pathSegment) => {
		let i;
		let ii;
		let segment;
		let position;
		let bezierLength;
		let totalLength;
		const segmentRanges = [];
		totalLength = 0;
		for (i = 0, ii = pathSegment.length; i < ii; i++) {
			segment = pathSegment[i];
			if (segment[0] == "M") {
				position = segment.slice(1);
				segmentRanges.push(null);
				continue;
			}
			if (segment[0] == "Z") {
				segmentRanges.push(null);
				continue;
			}
			bezierLength = g$1.bezierLength(position.concat(segment.slice(1)));
			segmentRanges.push([totalLength, totalLength + bezierLength]);
			totalLength += bezierLength;
			position = segment.slice(4);
		}
		segmentRanges.totalLength = totalLength;
		return segmentRanges;
	});
	g$1.subPath = function(path, t1, t0) {
		let dt;
		t0 = t0 || 0;
		dt = t1 - t0;
		dt = dt - (dt | 0);
		t0 = t0 - (t0 | 0);
		t1 = t0 + dt;
		if (t1 > 1) return g$1.subPath(path, 1, t0).concat(g$1.subPath(path, t1 - 1));
		if (!path.isCurve) path = g$1.pathToCurve(path);
		const segmentRanges = getBezierPathSegmentRanges(path);
		const totalLength = segmentRanges.totalLength;
		const t1Length = totalLength * t1, t0Length = totalLength * (t0 || 0);
		const subPath = [];
		let i;
		let ii;
		let a;
		let b;
		let d;
		let position;
		let bezier;
		let subBezier;
		let stared;
		for (i = 0, ii = path.length; i < ii; i++) {
			if (path[i][0] == "M") {
				position = path[i].slice(1);
				if (stared) subPath.push(path[i].slice());
				continue;
			}
			if (path[i][0] == "Z") continue;
			a = segmentRanges[i][0];
			b = segmentRanges[i][1];
			d = b - a;
			bezier = position.concat(path[i].slice(1));
			if (t0Length > b) {
				position = bezier.slice(bezier.length - 2);
				continue;
			} else if (t0Length >= a) {
				subBezier = g$1.subBezier(bezier, Math.min((t1Length - a) / d, 1), (t0Length - a) / d);
				stared = true;
				position = subBezier.slice(0, 2);
				subPath.push(["M"].concat(subBezier.slice(0, 2)));
				subPath.push(["C"].concat(subBezier.slice(2)));
			} else if (t1Length >= b) subPath.push(path[i].slice());
			else if (t1Length >= a) {
				subBezier = g$1.subBezier(bezier, (t1Length - a) / d);
				subPath.push(["C"].concat(subBezier.slice(2)));
				stared = false;
			} else break;
			position = bezier.slice(bezier.length - 2);
		}
		subPath.isAbsolute = true;
		subPath.isCurve = true;
		subPath.isUniform = true;
		subPath.toString = g$1.pathToString;
		return subPath;
	};
	g$1.pointAtPath = function(path, t) {
		if (!path.isCurve) path = g$1.pathToCurve(path);
		const subPath = g$1.subPath(path, t);
		let lastCurve = subPath[subPath.length - 1][0] == "Z" ? subPath[subPath.length - 2] : subPath[subPath.length - 1];
		lastCurve = lastCurve.slice(1);
		const p = Point$1.parse(lastCurve.slice(4)), c = Point$1.parse(lastCurve.slice(2, 4));
		p.tan = Vector$1.fromPoints(c, p).normalize();
		return p;
	};
	g$1.pathLength = cacher((path) => {
		if (!path.isCurve) path = g$1.pathToCurve(path);
		return getBezierPathSegmentRanges(path).totalLength;
	});
	g$1.pathKeyPoints = cacher((path) => {
		let i;
		let ii;
		if (!path.isCurve) path = g$1.pathToCurve(path);
		const keyPoints = [];
		for (i = 0, ii = path.length; i < ii; i++) {
			if (path[i][0] == "z") continue;
			keyPoints.push(path[i].slice(path[i].length - 2));
		}
		return keyPoints;
	});
	var alignCurve = cacher((path1, path2) => {
		if (!path1.isCurve) path1 = g$1.pathToCurve(path1);
		if (!path2.isCurve) path2 = g$1.pathToCurve(path2);
		const p1 = pathClone(path1);
		const p2 = pathClone(path2);
		p1.i = 0;
		p2.i = 0;
		p1.o = p2;
		p2.o = p1;
		function command(p, i) {
			return p[i || p.i] && p[i || p.i][0];
		}
		function param(p, i) {
			return p[i || p.i] && p[i || p.i].slice(1);
		}
		function point(p, i) {
			const _param = param(p, i);
			return _param && _param.slice(-2);
		}
		function fixZ(p) {
			if (command(p) == "Z") {
				p.splice(p.i, 1);
				return true;
			}
			return false;
		}
		function fixM(p) {
			if (command(p) == "M") {
				p.o.splice(p.o.i, 0, ["M"].concat(point(p.o, p.o.i - 1)));
				p.i++;
				p.o.i++;
				return true;
			}
			return false;
		}
		function fill(p) {
			let lastPoint;
			let i = 1;
			while (!lastPoint) lastPoint = point(p, p.length - i++);
			p.o.i = p.i;
			while (p.length < p.o.length) {
				if (fixZ(p.o)) continue;
				if (fixM(p.o)) continue;
				p.push(["C"].concat(lastPoint).concat(lastPoint).concat(lastPoint));
				p.i++;
				p.o.i++;
			}
		}
		while (p1.i < p1.length && p2.i < p2.length) {
			if (fixZ(p1) || fixZ(p2)) continue;
			if (command(p1) == command(p2)) {
				p1.i++;
				p2.i++;
				continue;
			}
			if (fixM(p1) || fixM(p2)) continue;
			p1.i++;
			p2.i++;
		}
		if (p1.i == p1.length) fill(p1);
		if (p2.i == p2.length) fill(p2);
		delete p1.i;
		delete p1.o;
		delete p2.i;
		delete p2.o;
		return [p1, p2];
	});
	g$1.alignCurve = alignCurve;
	g$1.pathTween = function(path1, path2, t) {
		if (t === 0) return path1;
		if (t === 1) return path2;
		const aligned = alignCurve(path1, path2);
		const result = [];
		let seg;
		let i;
		let j;
		path1 = aligned[0];
		path2 = aligned[1];
		for (i = 0; i < path1.length; i++) {
			result.push(seg = []);
			seg.push(path1[i][0]);
			for (j = 1; j < path1[i].length; j++) seg.push(path1[i][j] + t * (path2[i][j] - path1[i][j]));
		}
		result.isUniform = result.isCurve = result.isAbsolute = true;
		return result;
	};
	g$1.transformPath = cacher((path, matrix) => {
		let i;
		let ii;
		let j;
		let pair;
		if (!path.isCurve) path = g$1.pathToCurve(path);
		const result = [];
		for (i = 0, ii = path.length; i < ii; i++) {
			result.push([path[i][0]]);
			for (j = 1; j < path[i].length; j += 2) {
				pair = path[i].slice(j, j + 2);
				pair = matrix.transformPoint(Point$1.parse(pair));
				result.push(pair);
			}
		}
		return result;
	});
	extendClass$1(Matrix$1, { transformPath(path) {
		return g$1.transformPath(path, this);
	} });
	// src/graphic/path.js
	var PathDrawer = createClass$1("PathDrawer", {
		constructor(path) {
			this.segment = [];
			this.path = path;
			this.__clear = false;
		},
		getPath() {
			return this.path;
		},
		redraw() {
			this._transation = this._transation || [];
			return this.clear();
		},
		done() {
			const transation = this._transation;
			this._transation = null;
			this.push(transation);
			return this;
		},
		clear() {
			if (this._transation) this._transation = [];
			else this.path.setPathData("M 0 0");
			this._clear = true;
			return this;
		},
		push(...segment) {
			let originData;
			if (this._transation) {
				this._transation.push(segment);
				return this;
			}
			if (this._clear) {
				originData = "";
				this._clear = false;
			} else originData = this.path.getPathData();
			originData = originData || "";
			this.path.setPathData(originData + g$1.pathToString(segment));
			return this;
		},
		moveTo(...point) {
			return this.push("M", point);
		},
		moveBy(...point) {
			return this.push("m", point);
		},
		lineTo(...point) {
			return this.push("L", point);
		},
		lineBy(...point) {
			return this.push("l", point);
		},
		arcTo(...arc) {
			return this.push("A", arc);
		},
		arcBy(...arc) {
			return this.push("a", arc);
		},
		carcTo(r, ...arc) {
			return this.push("A", [
				r,
				r,
				0,
				...arc
			]);
		},
		carcBy(r, ...arc) {
			return this.push("a", [
				r,
				r,
				0,
				...arc
			]);
		},
		bezierTo(...points) {
			return this.push("C", points);
		},
		bezierBy(...points) {
			return this.push("c", points);
		},
		close() {
			return this.push("z");
		}
	});
	var path_default = createClass$1("Path", {
		base: Shape$1,
		constructor(data) {
			this.callBase("path");
			if (data) this.setPathData(data);
			this.node.setAttribute("fill", svg.defaults.fill);
			this.node.setAttribute("stroke", svg.defaults.stroke);
		},
		setPathData(data) {
			data = data || "M0,0";
			this.pathdata = g$1.pathToString(data);
			this.node.setAttribute("d", this.pathdata);
			this.trigger("shapeupdate", { type: "pathdata" });
			return this;
		},
		getPathData() {
			return this.pathdata || "";
		},
		getDrawer() {
			return new PathDrawer(this);
		},
		isClosed() {
			const data = this.getPathData();
			return !!~data.indexOf("z") || !!~data.indexOf("Z");
		}
	});
	// src/graphic/bezier.js
	var bezier_default = createClass$1("Bezier", {
		mixins: [pointcontainer_default],
		base: path_default,
		constructor(bezierPoints) {
			this.callBase();
			bezierPoints = bezierPoints || [];
			this.changeable = true;
			this.setBezierPoints(bezierPoints);
		},
		getBezierPoints() {
			return this.getPoints();
		},
		setBezierPoints(bezierPoints) {
			return this.setPoints(bezierPoints);
		},
		onContainerChanged() {
			if (this.changeable) this.update();
		},
		update() {
			let drawer = null;
			const bezierPoints = this.getBezierPoints();
			if (bezierPoints.length < 2) return;
			drawer = this.getDrawer();
			drawer.clear();
			let vertex = bezierPoints[0].getVertex();
			let forward = null;
			let backward = null;
			drawer.moveTo(vertex.x, vertex.y);
			for (let i = 1, len = bezierPoints.length; i < len; i++) {
				vertex = bezierPoints[i].getVertex();
				backward = bezierPoints[i].getBackward();
				forward = bezierPoints[i - 1].getForward();
				drawer.bezierTo(forward.x, forward.y, backward.x, backward.y, vertex.x, vertex.y);
			}
			return this;
		}
	});
	// src/graphic/shapepoint.js
	var shapepoint_default = createClass$1("ShapePoint", {
		base: Point$1,
		constructor(px, py) {
			this.callBase(px, py);
		},
		setX(x) {
			return this.setPoint(x, this.y);
		},
		setY(y) {
			return this.setPoint(this.x, y);
		},
		setPoint(x, y) {
			this.x = x;
			this.y = y;
			this.update();
			return this;
		},
		getPoint() {
			return this;
		},
		update() {
			if (this.container && this.container.update) this.container.update();
			return this;
		}
	});
	// src/graphic/bezierpoint.js
	var BezierPoint$1 = createClass$1("BezierPoint", {
		constructor(x, y, isSmooth) {
			this.vertex = new shapepoint_default(x, y);
			this.forward = new shapepoint_default(x, y);
			this.backward = new shapepoint_default(x, y);
			this.setSmooth(isSmooth === void 0 || isSmooth);
			this.setSymReflaction(true);
		},
		clone() {
			const newPoint = new BezierPoint$1();
			let tmp = null;
			tmp = this.getVertex();
			newPoint.setVertex(tmp.x, tmp.y);
			tmp = this.getForward();
			newPoint.setForward(tmp.x, tmp.y);
			tmp = this.getBackward();
			newPoint.setBackward(tmp.x, tmp.y);
			newPoint.setSymReflaction(this.isSymReflaction);
			newPoint.setSmooth(this.isSmooth());
			return newPoint;
		},
		setVertex(x, y) {
			this.vertex.setPoint(x, y);
			this.update();
			return this;
		},
		moveTo(x, y) {
			const oldForward = this.forward.getPoint(), oldBackward = this.backward.getPoint(), oldVertex = this.vertex.getPoint(), distance = {
				left: x - oldVertex.x,
				top: y - oldVertex.y
			};
			this.forward.setPoint(oldForward.x + distance.left, oldForward.y + distance.top);
			this.backward.setPoint(oldBackward.x + distance.left, oldBackward.y + distance.top);
			this.vertex.setPoint(x, y);
			this.update();
		},
		setForward(x, y) {
			this.forward.setPoint(x, y);
			if (this.smooth) this.updateAnother(this.forward, this.backward);
			this.update();
			this.lastControlPointSet = this.forward;
			return this;
		},
		setBackward(x, y) {
			this.backward.setPoint(x, y);
			if (this.smooth) this.updateAnother(this.backward, this.forward);
			this.update();
			this.lastControlPointSet = this.backward;
			return this;
		},
		setSymReflaction(value) {
			this.symReflaction = value;
			if (this.smooth) this.setSmooth(true);
			return this;
		},
		isSymReflaction() {
			return this.symReflaction;
		},
		updateAnother(p, q) {
			const v = this.getVertex();
			const pv = Vector$1.fromPoints(p.getPoint(), v);
			let vq = Vector$1.fromPoints(v, q.getPoint());
			vq = pv.normalize(this.isSymReflaction() ? pv.length() : vq.length());
			q.setPoint(v.x + vq.x, v.y + vq.y);
			return this;
		},
		setSmooth(isSmooth) {
			let lc;
			this.smooth = !!isSmooth;
			if (this.smooth && (lc = this.lastControlPointSet)) this.updateAnother(lc, lc == this.forward ? this.backward : this.forward);
			return this;
		},
		isSmooth() {
			return this.smooth;
		},
		getVertex() {
			return this.vertex.getPoint();
		},
		getForward() {
			return this.forward.getPoint();
		},
		getBackward() {
			return this.backward.getPoint();
		},
		update() {
			if (!this.container) return this;
			if (this.container.update) this.container.update(this);
		}
	});
	// src/graphic/ellipse.js
	var ellipse_default = createClass$1("Ellipse", {
		base: path_default,
		constructor(rx, ry, cx, cy) {
			this.callBase();
			this.rx = rx || 0;
			this.ry = ry || 0;
			this.cx = cx || 0;
			this.cy = cy || 0;
			this.update();
		},
		update() {
			const rx = this.rx, ry = this.ry, x1 = this.cx + rx, x2 = this.cx - rx, y = this.cy;
			const drawer = this.getDrawer();
			drawer.clear();
			drawer.moveTo(x1, y);
			drawer.arcTo(rx, ry, 0, 1, 1, x2, y);
			drawer.arcTo(rx, ry, 0, 1, 1, x1, y);
			return this;
		},
		getRadius() {
			return {
				x: this.rx,
				y: this.ry
			};
		},
		getRadiusX() {
			return this.rx;
		},
		getRadiusY() {
			return this.ry;
		},
		getCenter() {
			return new Point$1(this.cx, this.cy);
		},
		getCenterX() {
			return this.cx;
		},
		getCenterY() {
			return this.cy;
		},
		setRadius(rx, ry) {
			this.rx = rx;
			this.ry = ry;
			return this.update();
		},
		setRadiusX(rx) {
			this.rx = rx;
			return this.update();
		},
		setRadiusY(ry) {
			this.ry = ry;
			return this.update();
		},
		setCenter(cx, cy) {
			if (arguments.length == 1) {
				const p = Point$1.parse(arguments[0]);
				cx = p.x;
				cy = p.y;
			}
			this.cx = cx;
			this.cy = cy;
			return this.update();
		},
		setCenterX(cx) {
			this.cx = cx;
			return this.update();
		},
		setCenterY(cy) {
			this.cy = cy;
			return this.update();
		}
	});
	// src/graphic/circle.js
	var circle_default = createClass$1("Circle", {
		base: ellipse_default,
		constructor(radius, cx, cy) {
			this.callBase(radius, radius, cx, cy);
		},
		getRadius() {
			return this.getRadiusX();
		},
		setRadius(radius) {
			return this.callBase(radius, radius);
		}
	});
	// src/graphic/shapecontainer.js
	var ShapeContainer$1 = createClass$1("ShapeContainer", {
		base: container_default,
		isShapeContainer: true,
		handleAdd(shape, index) {
			const parent = this.getShapeNode();
			parent.insertBefore(shape.node, parent.childNodes[index] || null);
			shape.trigger("add", { container: this });
			if (shape.notifyTreeModification) shape.notifyTreeModification("treeadd", this);
		},
		handleRemove(shape, _index) {
			this.getShapeNode().removeChild(shape.node);
			shape.trigger("remove", { container: this });
			if (shape.notifyTreeModification) shape.notifyTreeModification("treeremove", this);
		},
		notifyTreeModification(type, container) {
			this.eachItem((index, shape) => {
				if (shape.notifyTreeModification) shape.notifyTreeModification(type, container);
				shape.trigger(type, { container });
			});
		},
		getShape(index) {
			return this.getItem(index);
		},
		addShape(shape, index) {
			return this.addItem(shape, index);
		},
		put(shape) {
			this.addShape(shape);
			return shape;
		},
		appendShape(shape) {
			return this.addShape(shape);
		},
		prependShape(shape) {
			return this.addShape(shape, 0);
		},
		replaceShape(replacer, origin) {
			const index = this.indexOf(origin);
			if (index === -1) return;
			this.removeShape(index);
			this.addShape(replacer, index);
			return this;
		},
		addShapeBefore(shape, refer) {
			const index = this.indexOf(refer);
			return this.addShape(shape, index);
		},
		addShapeAfter(shape, refer) {
			const index = this.indexOf(refer);
			return this.addShape(shape, index === -1 ? void 0 : index + 1);
		},
		addShapes(shapes) {
			return this.addItems(shapes);
		},
		removeShape(index) {
			return this.removeItem(index);
		},
		getShapes() {
			return this.getItems();
		},
		getShapesByType(name) {
			const shapes = [];
			function getShapes(shape) {
				if (name.toLowerCase() == shape.getType().toLowerCase()) shapes.push(shape);
				if (shape.isShapeContainer) utils.each(shape.getShapes(), (n) => {
					getShapes(n);
				});
			}
			getShapes(this);
			return shapes;
		},
		getShapeById(id) {
			return this.getShapeNode().getElementById(id).shape;
		},
		arrangeShape(shape, index) {
			return this.removeShape(shape).addShape(shape, index);
		},
		getShapeNode() {
			return this.shapeNode || this.node;
		}
	});
	extendClass$1(Shape$1, {
		bringTo(index) {
			this.container.arrangeShape(this, index);
			return this;
		},
		bringFront() {
			return this.bringTo(this.container.indexOf(this) + 1);
		},
		bringBack() {
			return this.bringTo(this.container.indexOf(this) - 1);
		},
		bringTop() {
			this.container.removeShape(this).addShape(this);
			return this;
		},
		bringRear() {
			return this.bringTo(0);
		},
		bringRefer(referShape, offset) {
			if (referShape.container) {
				if (this.remove) this.remove();
				referShape.container.addShape(this, referShape.container.indexOf(referShape) + (offset || 0));
			}
			return this;
		},
		bringAbove(referShape) {
			return this.bringRefer(referShape);
		},
		bringBelow(referShape) {
			return this.bringRefer(referShape, 1);
		},
		replaceBy(newShape) {
			if (this.container) {
				newShape.bringAbove(this);
				this.remove();
			}
			return this;
		}
	});
	// src/graphic/clip.js
	var Clip$1 = createClass$1("Clip", {
		base: Shape$1,
		mixins: [ShapeContainer$1],
		constructor(paper) {
			this.callBase("clipPath", paper);
		},
		clip(shape) {
			shape.getNode().setAttribute("clip-path", this);
			return this;
		}
	});
	extendClass$1(Shape$1, { clipWith(clip) {
		if (clip instanceof Shape$1) clip = new Clip$1(clip.getPaper()).addShape(clip);
		clip.clip(this);
		return this;
	} });
	// src/graphic/standardcolor.js
	var standardcolor_default = {
		COLOR_STANDARD: {
			aliceblue: "#f0f8ff",
			antiquewhite: "#faebd7",
			aqua: "#00ffff",
			aquamarine: "#7fffd4",
			azure: "#f0ffff",
			beige: "#f5f5dc",
			bisque: "#ffe4c4",
			black: "#000000",
			blanchedalmond: "#ffebcd",
			blue: "#0000ff",
			blueviolet: "#8a2be2",
			brown: "#a52a2a",
			burlywood: "#deb887",
			cadetblue: "#5f9ea0",
			chartreuse: "#7fff00",
			chocolate: "#d2691e",
			coral: "#ff7f50",
			cornflowerblue: "#6495ed",
			cornsilk: "#fff8dc",
			crimson: "#dc143c",
			cyan: "#00ffff",
			darkblue: "#00008b",
			darkcyan: "#008b8b",
			darkgoldenrod: "#b8860b",
			darkgray: "#a9a9a9",
			darkgreen: "#006400",
			darkgrey: "#a9a9a9",
			darkkhaki: "#bdb76b",
			darkmagenta: "#8b008b",
			darkolivegreen: "#556b2f",
			darkorange: "#ff8c00",
			darkorchid: "#9932cc",
			darkred: "#8b0000",
			darksalmon: "#e9967a",
			darkseagreen: "#8fbc8f",
			darkslateblue: "#483d8b",
			darkslategray: "#2f4f4f",
			darkslategrey: "#2f4f4f",
			darkturquoise: "#00ced1",
			darkviolet: "#9400d3",
			deeppink: "#ff1493",
			deepskyblue: "#00bfff",
			dimgray: "#696969",
			dimgrey: "#696969",
			dodgerblue: "#1e90ff",
			firebrick: "#b22222",
			floralwhite: "#fffaf0",
			forestgreen: "#228b22",
			fuchsia: "#ff00ff",
			gainsboro: "#dcdcdc",
			ghostwhite: "#f8f8ff",
			gold: "#ffd700",
			goldenrod: "#daa520",
			gray: "#808080",
			green: "#008000",
			greenyellow: "#adff2f",
			grey: "#808080",
			honeydew: "#f0fff0",
			hotpink: "#ff69b4",
			indianred: "#cd5c5c",
			indigo: "#4b0082",
			ivory: "#fffff0",
			khaki: "#f0e68c",
			lavender: "#e6e6fa",
			lavenderblush: "#fff0f5",
			lawngreen: "#7cfc00",
			lemonchiffon: "#fffacd",
			lightblue: "#add8e6",
			lightcoral: "#f08080",
			lightcyan: "#e0ffff",
			lightgoldenrodyellow: "#fafad2",
			lightgray: "#d3d3d3",
			lightgreen: "#90ee90",
			lightgrey: "#d3d3d3",
			lightpink: "#ffb6c1",
			lightsalmon: "#ffa07a",
			lightseagreen: "#20b2aa",
			lightskyblue: "#87cefa",
			lightslategray: "#778899",
			lightslategrey: "#778899",
			lightsteelblue: "#b0c4de",
			lightyellow: "#ffffe0",
			lime: "#00ff00",
			limegreen: "#32cd32",
			linen: "#faf0e6",
			magenta: "#ff00ff",
			maroon: "#800000",
			mediumaquamarine: "#66cdaa",
			mediumblue: "#0000cd",
			mediumorchid: "#ba55d3",
			mediumpurple: "#9370db",
			mediumseagreen: "#3cb371",
			mediumslateblue: "#7b68ee",
			mediumspringgreen: "#00fa9a",
			mediumturquoise: "#48d1cc",
			mediumvioletred: "#c71585",
			midnightblue: "#191970",
			mintcream: "#f5fffa",
			mistyrose: "#ffe4e1",
			moccasin: "#ffe4b5",
			navajowhite: "#ffdead",
			navy: "#000080",
			oldlace: "#fdf5e6",
			olive: "#808000",
			olivedrab: "#6b8e23",
			orange: "#ffa500",
			orangered: "#ff4500",
			orchid: "#da70d6",
			palegoldenrod: "#eee8aa",
			palegreen: "#98fb98",
			paleturquoise: "#afeeee",
			palevioletred: "#db7093",
			papayawhip: "#ffefd5",
			peachpuff: "#ffdab9",
			peru: "#cd853f",
			pink: "#ffc0cb",
			plum: "#dda0dd",
			powderblue: "#b0e0e6",
			purple: "#800080",
			red: "#ff0000",
			rosybrown: "#bc8f8f",
			royalblue: "#4169e1",
			saddlebrown: "#8b4513",
			salmon: "#fa8072",
			sandybrown: "#f4a460",
			seagreen: "#2e8b57",
			seashell: "#fff5ee",
			sienna: "#a0522d",
			silver: "#c0c0c0",
			skyblue: "#87ceeb",
			slateblue: "#6a5acd",
			slategray: "#708090",
			slategrey: "#708090",
			snow: "#fffafa",
			springgreen: "#00ff7f",
			steelblue: "#4682b4",
			tan: "#d2b48c",
			teal: "#008080",
			thistle: "#d8bfd8",
			tomato: "#ff6347",
			turquoise: "#40e0d0",
			violet: "#ee82ee",
			wheat: "#f5deb3",
			white: "#ffffff",
			whitesmoke: "#f5f5f5",
			yellow: "#ffff00"
		},
		EXTEND_STANDARD: {}
	};
	// src/graphic/color.js
	var ColorUtils = {};
	var Color$1 = createClass$1("Color", {
		constructor() {
			let colorValue = null;
			if (typeof arguments[0] === "string") {
				colorValue = ColorUtils.parseToValue(arguments[0]);
				if (colorValue === null) colorValue = {
					r: 0,
					g: 0,
					b: 0,
					h: 0,
					s: 0,
					l: 0,
					a: 1
				};
			} else {
				colorValue = {
					r: arguments[0] | 0,
					g: arguments[1] | 0,
					b: arguments[2] | 0,
					a: arguments[3] === void 0 ? 1 : parseFloat(arguments[3])
				};
				colorValue = ColorUtils.overflowFormat(colorValue);
				colorValue = utils.extend(colorValue, ColorUtils.rgbValueToHslValue(colorValue));
			}
			this._color = colorValue;
		},
		set(name, value) {
			if (!Color$1._MAX_VALUE[name]) throw new Error("Color set(): Illegal parameter");
			if (name !== "a") value = Math.floor(value);
			if (name == "h") value = (value + 360) % 360;
			this._color[name] = Math.max(Color$1._MIN_VALUE[name], Math.min(Color$1._MAX_VALUE[name], value));
			if ("rgb".indexOf(name) !== -1) this._color = utils.extend(this._color, ColorUtils.rgbValueToHslValue(this._color));
			else if ("hsl".indexOf(name) !== -1) this._color = utils.extend(this._color, ColorUtils.hslValueToRGBValue(this._color));
			return this;
		},
		inc(name, value) {
			value = this.get(name) + value;
			if (name == "h") value = (value + 360) % 360;
			else {
				value = Math.min(Color$1._MAX_VALUE[name], value);
				value = Math.max(Color$1._MIN_VALUE[name], value);
			}
			return this.clone().set(name, value);
		},
		dec(name, value) {
			return this.inc(name, -value);
		},
		clone() {
			return new Color$1(this.toRGBA());
		},
		get(name) {
			if (!Color$1._MAX_VALUE[name]) return null;
			return this._color[name];
		},
		getValues() {
			return utils.clone(this._color);
		},
		valueOf() {
			return this.getValues();
		},
		toRGB() {
			return ColorUtils.toString(this._color, "rgb");
		},
		toRGBA() {
			return ColorUtils.toString(this._color, "rgba");
		},
		toHEX() {
			return ColorUtils.toString(this._color, "hex");
		},
		toHSL() {
			return ColorUtils.toString(this._color, "hsl");
		},
		toHSLA() {
			return ColorUtils.toString(this._color, "hsla");
		},
		toString() {
			if (this._color.a === 1) return this.toRGB();
			return this.toRGBA();
		}
	});
	utils.extend(Color$1, {
		_MAX_VALUE: {
			r: 255,
			g: 255,
			b: 255,
			h: 360,
			s: 100,
			l: 100,
			a: 1
		},
		_MIN_VALUE: {
			r: 0,
			g: 0,
			b: 0,
			h: 0,
			s: 0,
			l: 0,
			a: 0
		},
		R: "r",
		G: "g",
		B: "b",
		H: "h",
		S: "s",
		L: "l",
		A: "a",
		parse(valStr) {
			let rgbValue;
			if (utils.isString(valStr)) rgbValue = ColorUtils.parseToValue(valStr);
			if (utils.isObject(valStr) && "r" in valStr) rgbValue = valStr;
			if (rgbValue === null) return new Color$1();
			return new Color$1(rgbValue.r, rgbValue.g, rgbValue.b, rgbValue.a);
		},
		createHSL(h, s, l) {
			return Color$1.createHSLA(h, s, l, 1);
		},
		createHSLA(h, s, l, a) {
			let colorValue = null;
			s += "%";
			l += "%";
			colorValue = [
				"hsla(" + h,
				s,
				l,
				a + ")"
			];
			return Color$1.parse(colorValue.join(", "));
		},
		createRGB(r, g, b) {
			return Color$1.createRGBA(r, g, b, 1);
		},
		createRGBA(r, g, b, a) {
			return new Color$1(r, g, b, a);
		}
	});
	utils.extend(ColorUtils, {
		parseToValue(valStr) {
			let rgbaValue = {};
			valStr = standardcolor_default.EXTEND_STANDARD[valStr] || standardcolor_default.COLOR_STANDARD[valStr] || valStr;
			if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(valStr)) rgbaValue = ColorUtils.hexToValue(valStr);
			else if (/^(rgba?)/i.test(valStr)) rgbaValue = ColorUtils.rgbaToValue(valStr);
			else if (/^(hsla?)/i.test(valStr)) rgbaValue = ColorUtils.hslaToValue(valStr);
			else return null;
			return ColorUtils.overflowFormat(rgbaValue);
		},
		hexToValue(hexStr) {
			let result = {};
			const keys = [
				"r",
				"g",
				"b"
			];
			if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hexStr)) {
				hexStr = RegExp.$1.split("");
				utils.each(keys, (key, index) => {
					if (hexStr.length === 3) result[key] = ColorUtils.toNumber(hexStr[index] + hexStr[index]);
					else result[key] = ColorUtils.toNumber(hexStr[index * 2] + hexStr[index * 2 + 1]);
				});
				result = utils.extend(result, ColorUtils.rgbValueToHslValue(result));
				result.a = 1;
				return result;
			}
			return null;
		},
		rgbaToValue(rgbaStr) {
			let result = {};
			let hasAlpha = false;
			const keys = [
				"r",
				"g",
				"b"
			];
			if (/^(rgba?)/i.test(rgbaStr)) {
				hasAlpha = RegExp.$1.length === 4;
				rgbaStr = rgbaStr.replace(/^rgba?/i, "").replace(/\s+/g, "").replace(/[^0-9,.]/g, "").split(",");
				utils.each(keys, (key, index) => {
					result[key] = rgbaStr[index] | 0;
				});
				result = utils.extend(result, ColorUtils.rgbValueToHslValue(result));
				result.a = hasAlpha ? parseFloat(rgbaStr[3]) : 1;
				return result;
			}
			return null;
		},
		hslaToValue(hslaStr) {
			let result = {};
			let hasAlpha = false;
			if (/^(hsla?)/i.test(hslaStr)) {
				hasAlpha = RegExp.$1.length === 4;
				hslaStr = hslaStr.replace(/^hsla?/i, "").replace(/\s+/g, "").replace(/[^0-9,.]/g, "").split(",");
				result.h = hslaStr[0] | 0;
				result.s = hslaStr[1] | 0;
				result.l = hslaStr[2] | 0;
				result = utils.extend(result, ColorUtils.hslValueToRGBValue(result));
				result = ColorUtils.hslValueToRGBValue(result);
				result.a = hasAlpha ? parseFloat(hslaStr[3]) : 1;
				return result;
			}
			return null;
		},
		hslValueToRGBValue(hslValue) {
			function trans(v1, v2, vH) {
				if (vH < 0) vH += 1;
				else if (vH > 1) vH -= 1;
				if (6 * vH < 1) return v1 + (v2 - v1) * 6 * vH;
				else if (2 * vH < 1) return v2;
				else if (3 * vH < 2) return v1 + (v2 - v1) * ((2 / 3 - vH) * 6);
				return v1;
			}
			let q = null;
			let p = null;
			const result = {};
			hslValue = utils.extend({}, hslValue);
			hslValue.h = hslValue.h / 360;
			hslValue.s = hslValue.s / 100;
			hslValue.l = hslValue.l / 100;
			if (hslValue.s === 0) result.r = result.g = result.b = hslValue.l;
			else {
				if (hslValue.l < .5) q = hslValue.l * (1 + hslValue.s);
				else q = hslValue.l + hslValue.s - hslValue.l * hslValue.s;
				p = 2 * hslValue.l - q;
				result.r = trans(p, q, hslValue.h + 1 / 3);
				result.g = trans(p, q, hslValue.h);
				result.b = trans(p, q, hslValue.h - 1 / 3);
			}
			result.r = Math.min(Math.round(result.r * 255), 255);
			result.g = Math.min(Math.round(result.g * 255), 255);
			result.b = Math.min(Math.round(result.b * 255), 255);
			return result;
		},
		rgbValueToHslValue(rgbValue) {
			let max = null;
			let min = null;
			const result = {};
			rgbValue = utils.extend({}, rgbValue);
			rgbValue.r = rgbValue.r / 255;
			rgbValue.g = rgbValue.g / 255;
			rgbValue.b = rgbValue.b / 255;
			max = Math.max(rgbValue.r, rgbValue.g, rgbValue.b);
			min = Math.min(rgbValue.r, rgbValue.g, rgbValue.b);
			if (max === min) result.h = 0;
			else if (max === rgbValue.r) {
				if (rgbValue.g >= rgbValue.b) result.h = 60 * (rgbValue.g - rgbValue.b) / (max - min);
				else result.h = 60 * (rgbValue.g - rgbValue.b) / (max - min) + 360;
			} else if (max === rgbValue.g) result.h = 60 * (rgbValue.b - rgbValue.r) / (max - min) + 120;
			else if (max === rgbValue.b) result.h = 60 * (rgbValue.r - rgbValue.g) / (max - min) + 240;
			result.l = (max + min) / 2;
			if (result.l === 0 || max === min) result.s = 0;
			else if (result.l > 0 && result.l <= .5) result.s = (max - min) / (max + min);
			else result.s = (max - min) / (2 - max - min);
			result.h = Math.round(result.h);
			result.s = Math.round(result.s * 100);
			result.l = Math.round(result.l * 100);
			return result;
		},
		toString(colorValue, type) {
			const vals = [];
			colorValue = utils.extend({}, colorValue);
			if (type.indexOf("hsl") !== -1) {
				colorValue.s += "%";
				colorValue.l += "%";
			}
			if (type !== "hex") {
				utils.each(type.split(""), (key) => {
					vals.push(colorValue[key]);
				});
				return (type + "(" + vals.join(", ") + ")").toLowerCase();
			} else {
				vals.push(ColorUtils.toHexValue(+colorValue.r));
				vals.push(ColorUtils.toHexValue(+colorValue.g));
				vals.push(ColorUtils.toHexValue(+colorValue.b));
				return ("#" + vals.join("")).toLowerCase();
			}
		},
		toNumber(value) {
			return Number("0x" + value) | 0;
		},
		toHexValue(value) {
			const result = value.toString(16);
			return result.length === 1 ? "0" + result : result;
		},
		overflowFormat(value) {
			const tmpValue = utils.extend({}, value);
			utils.each("rgba".split(""), (key) => {
				if (!tmpValue.hasOwnProperty(key)) return;
				tmpValue[key] = Math.min(Color$1._MAX_VALUE[key], tmpValue[key]);
				tmpValue[key] = Math.max(Color$1._MIN_VALUE[key], tmpValue[key]);
			});
			return tmpValue;
		}
	});
	// src/graphic/curve.js
	var CurveUtil = {
		getCurvePanLines(points, smoothFactor) {
			const centerPoints = CurveUtil.getCenterPoints(points), panLines = CurveUtil.getPanLine(points.length, centerPoints);
			return CurveUtil.getMovedPanLines(points, panLines, smoothFactor);
		},
		getCenterPoints(points) {
			const centerPoints = {};
			let key = null;
			for (let i = 0, j = 0, len = points.length; i < len; i++) {
				j = i === len - 1 ? 0 : i + 1;
				key = i + "," + j;
				centerPoints[key] = {
					x: (points[i].x + points[j].y) / 2,
					y: (points[i].x + points[j].y) / 2
				};
			}
			return centerPoints;
		},
		getPanLine(length, points) {
			const result = {};
			let pointIndex = null;
			for (let i = 0, j; i < length; i++) {
				let point1 = null;
				let point2 = null;
				j = (i + 1) % length;
				pointIndex = j;
				point1 = points[i + "," + j];
				i = j;
				j = (i + 1) % length;
				point2 = points[i + "," + j];
				result[pointIndex] = {
					points: [{
						x: point1.x,
						y: point1.y
					}, {
						x: point2.x,
						y: point2.y
					}],
					center: {
						x: (point1.x + point2.x) / 2,
						y: (point1.y + point2.y) / 2
					}
				};
				i = (pointIndex + length - 1) % length;
			}
			return result;
		},
		getMovedPanLines(points, panLines, smoothFactor) {
			const result = {};
			utils.each(points, (point, index) => {
				const currentPanLine = panLines[index], center = currentPanLine.center, distance = {
					x: center.x - point.x,
					y: center.y - point.y
				};
				const currentResult = result[index] = {
					points: [],
					center: {
						x: point.x,
						y: point.y
					}
				};
				utils.each(currentPanLine.points, (controlPoint, _index) => {
					const moved = {
						x: controlPoint.x - distance.x,
						y: controlPoint.y - distance.y
					};
					const vertex = currentResult.center;
					const dx = moved.x - vertex.x;
					const dy = moved.y - vertex.y;
					moved.x = vertex.x + smoothFactor * dx;
					moved.y = vertex.y + smoothFactor * dy;
					currentResult.points.push(moved);
				});
			});
			return result;
		}
	};
	var curve_default = createClass$1("Curve", {
		base: path_default,
		mixins: [pointcontainer_default],
		constructor(points, isColse) {
			this.callBase();
			this.setPoints(points || []);
			this.closeState = !!isColse;
			this.changeable = true;
			this.smoothFactor = 1;
			this.update();
		},
		onContainerChanged() {
			if (this.changeable) this.update();
		},
		setSmoothFactor(factor) {
			this.smoothFactor = factor < 0 ? 0 : factor;
			this.update();
			return this;
		},
		getSmoothFactor() {
			return this.smoothFactor;
		},
		update() {
			const points = this.getPoints();
			let withControlPoints = null;
			const drawer = this.getDrawer();
			let curPoint = null;
			let curControlPoint = null;
			let prevControlPoint = null;
			drawer.clear();
			if (points.length === 0) return this;
			else drawer.moveTo(points[0]);
			if (points.length === 1) return this;
			if (points.length === 2) {
				drawer.lineTo(points[1]);
				return this;
			}
			withControlPoints = CurveUtil.getCurvePanLines(points, this.getSmoothFactor());
			for (let i = 1, len = points.length; i < len; i++) {
				curPoint = withControlPoints[i].center;
				if (this.closeState || i != len - 1) curControlPoint = withControlPoints[i].points[0];
				else curControlPoint = withControlPoints[i].center;
				if (this.closeState || i != 1) prevControlPoint = withControlPoints[i - 1].points[1];
				else prevControlPoint = withControlPoints[i - 1].center;
				drawer.bezierTo(prevControlPoint.x, prevControlPoint.y, curControlPoint.x, curControlPoint.y, curPoint.x, curPoint.y);
			}
			if (this.closeState) {
				curPoint = withControlPoints[0].center;
				curControlPoint = withControlPoints[0].points[0];
				prevControlPoint = withControlPoints[points.length - 1].points[1];
				drawer.bezierTo(prevControlPoint.x, prevControlPoint.y, curControlPoint.x, curControlPoint.y, curPoint.x, curPoint.y);
			}
			return this;
		},
		close() {
			this.closeState = true;
			return this.update();
		},
		open() {
			this.closeState = false;
			return this.update();
		},
		isClose() {
			return !!this.closeState;
		}
	});
	// src/graphic/group.js
	var group_default = createClass$1("Group", {
		mixins: [ShapeContainer$1],
		base: Shape$1,
		constructor: function Group() {
			this.callBase("g");
		}
	});
	// src/graphic/resource.js
	var resource_default = createClass$1("Resource", {
		constructor(nodeType, paper) {
			this.callBase();
			this.node = svg.createNode(nodeType);
			if (paper) paper.addResource(this);
		},
		toString() {
			return "url(#" + this.node.id + ")";
		}
	});
	// src/graphic/gradient.js
	var gradient_default = createClass$1("GradientBrush", {
		base: resource_default,
		constructor(gradientNodeType, paper) {
			this.callBase(gradientNodeType, paper);
			this.stops = [];
		},
		addStop(offset, color, opacity) {
			const gstop = svg.createNode("stop");
			if (!(color instanceof Color$1)) color = Color$1.parse(color);
			if (opacity === void 0) opacity = color.get("a");
			gstop.setAttribute("offset", offset);
			gstop.setAttribute("stop-color", color.toRGB());
			if (opacity < 1) gstop.setAttribute("stop-opacity", opacity);
			this.node.appendChild(gstop);
			return this;
		}
	});
	// src/graphic/hyperlink.js
	var hyperlink_default = createClass$1("HyperLink", {
		mixins: [ShapeContainer$1],
		base: Shape$1,
		constructor(url) {
			this.callBase("a");
			this.setHref(url);
		},
		setHref(href) {
			this.node.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", href);
			return this;
		},
		getHref() {
			return this.node.getAttributeNS("xlink:href");
		},
		setTarget(target) {
			this.node.setAttribute("target", target);
			return this;
		},
		getTarget() {
			return this.node.getAttribute("target");
		}
	});
	// src/graphic/image.js
	var image_default = createClass$1("Image", {
		base: Shape$1,
		constructor(url, width, height, x, y) {
			this.callBase("image");
			this.url = url;
			this.width = width || 0;
			this.height = height || 0;
			this.x = x || 0;
			this.y = y || 0;
			this.update();
		},
		update() {
			this.node.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", this.url);
			this.node.setAttribute("x", this.x);
			this.node.setAttribute("y", this.y);
			this.node.setAttribute("width", this.width);
			this.node.setAttribute("height", this.height);
			return this;
		},
		setUrl(url) {
			this.url = url === "" ? null : url;
			return this.update();
		},
		getUrl() {
			return this.url;
		},
		setWidth(width) {
			this.width = width;
			return this.update();
		},
		getWidth() {
			return this.width;
		},
		setHeight(height) {
			this.height = height;
			return this.update();
		},
		getHeight() {
			return this.height;
		},
		setX(x) {
			this.x = x;
			return this.update();
		},
		getX() {
			return this.x;
		},
		setY(y) {
			this.y = y;
			return this.update();
		},
		getY() {
			return this.y;
		}
	});
	// src/graphic/line.js
	var line_default = createClass$1("Line", {
		base: path_default,
		constructor(x1, y1, x2, y2) {
			this.callBase();
			this.point1 = {
				x: x1 || 0,
				y: y1 || 0
			};
			this.point2 = {
				x: x2 || 0,
				y: y2 || 0
			};
			this.update();
		},
		setPoint1(x, y) {
			this.point1.x = x;
			this.point1.y = y;
			return this.update();
		},
		setPoint2(x, y) {
			this.point2.x = x;
			this.point2.y = y;
			return this.update();
		},
		getPoint1() {
			return {
				x: this.point1.x,
				y: this.point1.y
			};
		},
		getPoint2() {
			return {
				x: this.point2.x,
				y: this.point2.y
			};
		},
		update() {
			const drawer = this.getDrawer();
			drawer.clear();
			drawer.moveTo(this.point1.x, this.point1.y);
			drawer.lineTo(this.point2.x, this.point2.y);
			return this;
		}
	});
	// src/graphic/lineargradient.js
	var lineargradient_default = createClass$1("LinearGradientBrush", {
		base: gradient_default,
		constructor(paper) {
			this.callBase("linearGradient", paper);
			this.setStartPosition(0, 0);
			this.setEndPosition(1, 0);
		},
		setStartPosition(px, py) {
			this.node.setAttribute("x1", px);
			this.node.setAttribute("y1", py);
			return this;
		},
		setEndPosition(px, py) {
			this.node.setAttribute("x2", px);
			this.node.setAttribute("y2", py);
			return this;
		},
		getStartPosition() {
			return {
				x: +this.node.getAttribute("x1"),
				y: +this.node.getAttribute("y1")
			};
		},
		getEndPosition() {
			return {
				x: +this.node.getAttribute("x2"),
				y: +this.node.getAttribute("y2")
			};
		}
	});
	// src/graphic/mask.js
	var Mask$1 = createClass$1("Mask", {
		base: Shape$1,
		mixins: [ShapeContainer$1],
		constructor() {
			this.callBase("mask");
		},
		mask(shape) {
			shape.getNode().setAttribute("mask", "url(#" + this.getId() + ")");
			return this;
		}
	});
	extendClass$1(Shape$1, { maskWith(mask) {
		mask.mask(this);
		return this;
	} });
	// src/graphic/viewbox.js
	var viewbox_default = createClass$1("ViewBox", {
		getViewBox() {
			let attr = this.node.getAttribute("viewBox");
			if (attr === null) return {
				x: 0,
				y: 0,
				width: this.node.clientWidth || this.node.parentNode.clientWidth,
				height: this.node.clientHeight || this.node.parentNode.clientHeight
			};
			else {
				attr = attr.split(" ");
				return {
					x: +attr[0],
					y: +attr[1],
					width: +attr[2],
					height: +attr[3]
				};
			}
		},
		setViewBox(x, y, width, height) {
			this.node.setAttribute("viewBox", [
				x,
				y,
				width,
				height
			].join(" "));
			return this;
		}
	});
	// src/graphic/marker.js
	var Marker$1 = createClass$1("Marker", {
		base: resource_default,
		mixins: [ShapeContainer$1, viewbox_default],
		constructor() {
			this.callBase("marker");
			this.setOrient("auto");
		},
		setRef(x, y) {
			if (arguments.length === 1) {
				y = x.y;
				x = x.x;
			}
			this.node.setAttribute("refX", x);
			this.node.setAttribute("refY", y);
			return this;
		},
		getRef() {
			return new Point$1(+this.node.getAttribute("refX"), +this.node.getAttribute("refY"));
		},
		setWidth(width) {
			this.node.setAttribute("markerWidth", this.width = width);
			return this;
		},
		setOrient(orient) {
			this.node.setAttribute("orient", this.orient = orient);
			return this;
		},
		getOrient() {
			return this.orient;
		},
		getWidth() {
			return +this.width;
		},
		setHeight(height) {
			this.node.setAttribute("markerHeight", this.height = height);
			return this;
		},
		getHeight() {
			return +this.height;
		}
	});
	extendClass$1(path_default, { setMarker(marker, pos) {
		pos = pos || "end";
		if (!marker) this.node.removeAttribute("marker-" + pos);
		else this.node.setAttribute("marker-" + pos, marker.toString());
		return this;
	} });
	// src/graphic/palette.js
	var Palette$1 = createClass$1("Palette", {
		constructor() {
			this.color = {};
		},
		get(name) {
			const colorValue = this.color[name] || standardcolor_default.EXTEND_STANDARD[name] || standardcolor_default.COLOR_STANDARD[name] || "";
			if (colorValue) return new Color$1(colorValue);
			return null;
		},
		getColorValue(name) {
			return this.color[name] || standardcolor_default.EXTEND_STANDARD[name] || standardcolor_default.COLOR_STANDARD[name] || "";
		},
		add(name, value) {
			if (typeof value === "string") this.color[name] = new Color$1(value).toRGBA();
			else this.color[name] = value.toRGBA();
			return value;
		},
		remove(name) {
			if (this.color.hasOwnProperty(name)) {
				delete this.color[name];
				return true;
			}
			return false;
		}
	});
	utils.extend(Palette$1, {
		getColor(name) {
			const colorValue = standardcolor_default.EXTEND_STANDARD[name] || standardcolor_default.COLOR_STANDARD[name];
			if (colorValue) return new Color$1(colorValue);
			return null;
		},
		getColorValue(name) {
			return standardcolor_default.EXTEND_STANDARD[name] || standardcolor_default.COLOR_STANDARD[name] || "";
		},
		addColor(name, value) {
			if (typeof value === "string") standardcolor_default.EXTEND_STANDARD[name] = new Color$1(value).toRGBA();
			else standardcolor_default.EXTEND_STANDARD[name] = value.toRGBA();
			return value;
		},
		removeColor(name) {
			if (standardcolor_default.EXTEND_STANDARD.hasOwnProperty(name)) {
				delete standardcolor_default.EXTEND_STANDARD[name];
				return true;
			}
			return false;
		}
	});
	// src/graphic/paper.js
	var Paper$1 = createClass$1("Paper", {
		mixins: [
			ShapeContainer$1,
			eventhandler_default,
			styled_default,
			viewbox_default
		],
		constructor(container) {
			this.callBase();
			this.node = this.createSVGNode();
			this.node.paper = this;
			this.node.appendChild(this.resourceNode = svg.createNode("defs"));
			this.node.appendChild(this.shapeNode = svg.createNode("g"));
			this.resources = new container_default();
			this.setWidth("100%").setHeight("100%");
			if (container) this.renderTo(container);
			this.callMixin();
		},
		renderTo(container) {
			if (utils.isString(container)) container = document.getElementById(container);
			this.container = container;
			container.appendChild(this.node);
		},
		createSVGNode() {
			const node = svg.createNode("svg");
			node.setAttribute("xmlns", "http://www.w3.org/2000/svg");
			node.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
			node.setAttribute("version", "1.1");
			return node;
		},
		getNode() {
			return this.node;
		},
		getContainer() {
			return this.container;
		},
		getWidth() {
			return this.node.clientWidth;
		},
		setWidth(width) {
			this.node.setAttribute("width", width);
			return this;
		},
		getHeight() {
			return this.node.clientHeight;
		},
		setHeight(height) {
			this.node.setAttribute("height", height);
			return this;
		},
		setViewPort(cx, cy, zoom) {
			let viewport;
			if (arguments.length == 1) {
				viewport = arguments[0];
				cx = viewport.center.x;
				cy = viewport.center.y;
				zoom = viewport.zoom;
			}
			zoom = zoom || 1;
			const box = this.getViewBox();
			const matrix = new Matrix$1();
			const dx = box.x + box.width / 2 - cx, dy = box.y + box.height / 2 - cy;
			matrix.translate(-cx, -cy);
			matrix.scale(zoom);
			matrix.translate(cx, cy);
			matrix.translate(dx, dy);
			this.shapeNode.setAttribute("transform", "matrix(" + matrix + ")");
			this.viewport = {
				center: {
					x: cx,
					y: cy
				},
				offset: {
					x: dx,
					y: dy
				},
				zoom
			};
			return this;
		},
		getViewPort() {
			if (!this.viewport) {
				const box = this.getViewBox();
				return {
					zoom: 1,
					center: {
						x: box.x + box.width / 2,
						y: box.y + box.height / 2
					},
					offset: {
						x: 0,
						y: 0
					}
				};
			}
			return this.viewport;
		},
		getViewPortMatrix() {
			return Matrix$1.parse(this.shapeNode.getAttribute("transform"));
		},
		getViewPortTransform() {
			const m = this.shapeNode.getCTM();
			return new Matrix$1(m.a, m.b, m.c, m.d, m.e, m.f);
		},
		getTransform() {
			return this.getViewPortTransform().reverse();
		},
		addResource(resource) {
			this.resources.appendItem(resource);
			if (resource.node) this.resourceNode.appendChild(resource.node);
			return this;
		},
		removeResource(resource) {
			if (resource.remove) resource.remove();
			if (resource.node) this.resourceNode.removeChild(resource.node);
			return this;
		},
		getPaper() {
			return this;
		}
	});
	extendClass$1(Shape$1, {
		getPaper() {
			let parent = this.container;
			while (parent && parent instanceof Paper$1 === false) parent = parent.container;
			return parent;
		},
		isAttached() {
			return !!this.getPaper();
		},
		whenPaperReady(fn) {
			const me = this;
			function check() {
				const paper = me.getPaper();
				if (paper && fn) fn.call(me, paper);
				return paper;
			}
			if (!check()) this.on("add treeadd", function listen() {
				if (check()) {
					me.off("add", listen);
					me.off("treeadd", listen);
				}
			});
			return this;
		}
	});
	// src/graphic/pattern.js
	var pattern_default = createClass$1("PatternBrush", {
		base: resource_default,
		mixins: [ShapeContainer$1],
		constructor(paper) {
			this.callBase("pattern", paper);
			this.node.setAttribute("patternUnits", "userSpaceOnUse");
		},
		setX(x) {
			this.x = x;
			this.node.setAttribute("x", x);
			return this;
		},
		setY(y) {
			this.y = y;
			this.node.setAttribute("y", y);
			return this;
		},
		setWidth(width) {
			this.width = width;
			this.node.setAttribute("width", width);
			return this;
		},
		setHeight(height) {
			this.height = height;
			this.node.setAttribute("height", height);
			return this;
		},
		getWidth() {
			return this.width;
		},
		getHeight() {
			return this.height;
		}
	});
	// src/graphic/pen.js
	var pen_default = createClass$1("Pen", {
		constructor(brush, width) {
			this.brush = brush;
			this.width = width || 1;
			this.linecap = null;
			this.linejoin = null;
			this.dashArray = null;
			this.opacity = 1;
		},
		getBrush() {
			return this.brush;
		},
		setBrush(brush) {
			this.brush = brush;
			return this;
		},
		setColor(color) {
			return this.setBrush(color);
		},
		getColor() {
			return this.brush instanceof Color$1 ? this.brush : null;
		},
		getWidth() {
			return this.width;
		},
		setWidth(width) {
			this.width = width;
			return this;
		},
		getOpacity() {
			return this.opacity;
		},
		setOpacity(opacity) {
			this.opacity = opacity;
		},
		getLineCap() {
			return this.linecap;
		},
		setLineCap(linecap) {
			this.linecap = linecap;
			return this;
		},
		getLineJoin() {
			return this.linejoin;
		},
		setLineJoin(linejoin) {
			this.linejoin = linejoin;
			return this;
		},
		getDashArray() {
			return this.dashArray;
		},
		setDashArray(dashArray) {
			this.dashArray = dashArray;
			return this;
		},
		stroke(shape) {
			const node = shape.node;
			node.setAttribute("stroke", this.brush.toString());
			node.setAttribute("stroke-width", this.getWidth());
			if (this.getOpacity() < 1) node.setAttribute("stroke-opacity", this.getOpacity());
			if (this.getLineCap()) node.setAttribute("stroke-linecap", this.getLineCap());
			if (this.getLineJoin()) node.setAttribute("stroke-linejoin", this.getLineJoin());
			if (this.getDashArray()) node.setAttribute("stroke-dasharray", this.getDashArray());
		}
	});
	// src/graphic/poly.js
	var poly_default = createClass$1("Poly", {
		base: path_default,
		mixins: [pointcontainer_default],
		constructor(points, closeable) {
			this.callBase();
			this.closeable = !!closeable;
			this.setPoints(points || []);
			this.changeable = true;
			this.update();
		},
		onContainerChanged() {
			if (this.changeable) this.update();
		},
		update() {
			const drawer = this.getDrawer(), points = this.getPoints();
			drawer.clear();
			if (!points.length) return this;
			drawer.moveTo(points[0]);
			for (let i = 1; i < points.length; i++) {
				const point = points[i];
				drawer.lineTo(point);
			}
			if (this.closeable && points.length > 2) drawer.close();
			return this;
		}
	});
	// src/graphic/polygon.js
	var polygon_default = createClass$1("Polygon", {
		base: poly_default,
		constructor(points) {
			this.callBase(points, true);
		}
	});
	// src/graphic/polyline.js
	var polyline_default = createClass$1("Polyline", {
		base: poly_default,
		constructor(points) {
			this.callBase(points);
		}
	});
	// src/graphic/sweep.js
	var sweep_default = createClass$1("Sweep", {
		base: path_default,
		constructor(sectionArray, angle, angleOffset) {
			this.callBase();
			this.sectionArray = sectionArray || [];
			this.angle = angle || 0;
			this.angleOffset = angleOffset || 0;
			this.draw();
		},
		getSectionArray() {
			return this.sectionArray;
		},
		setSectionArray(value) {
			this.sectionArray = value;
			return this.draw();
		},
		getAngle() {
			return this.angle;
		},
		setAngle(value) {
			this.angle = value;
			return this.draw();
		},
		getAngleOffset() {
			return this.angleOffset;
		},
		setAngleOffset(value) {
			this.angleOffset = value;
			return this.draw();
		},
		draw() {
			const sectionArray = this.sectionArray;
			let i = 0;
			for (; i < sectionArray.length; i += 2) this.drawSection(sectionArray[i], sectionArray[i + 1]);
			return this;
		},
		drawSection(from, to) {
			const angleLength = this.angle && (this.angle % 360 ? this.angle % 360 : 360), angleStart = this.angleOffset, angleHalf = angleStart + angleLength / 2, angleEnd = angleStart + angleLength, sweepFlag = angleLength < 0 ? 0 : 1, drawer = this.getDrawer();
			drawer.redraw();
			if (angleLength === 0) {
				drawer.done();
				return;
			}
			drawer.moveTo(Point$1.fromPolar(from, angleStart));
			drawer.lineTo(Point$1.fromPolar(to, angleStart));
			if (to) {
				drawer.carcTo(to, 0, sweepFlag, Point$1.fromPolar(to, angleHalf));
				drawer.carcTo(to, 0, sweepFlag, Point$1.fromPolar(to, angleEnd));
			}
			drawer.lineTo(Point$1.fromPolar(from, angleEnd));
			if (from) {
				drawer.carcTo(from, 0, sweepFlag, Point$1.fromPolar(from, angleHalf));
				drawer.carcTo(from, 0, sweepFlag, Point$1.fromPolar(from, angleStart));
			}
			drawer.close();
			drawer.done();
		}
	});
	// src/graphic/pie.js
	var pie_default = createClass$1({
		base: sweep_default,
		constructor(radius, angle, angleOffset) {
			this.callBase([0, radius], angle, angleOffset);
		},
		getRadius() {
			return this.getSectionArray()[1];
		},
		setRadius(radius) {
			this.setSectionArray([0, radius]);
		}
	});
	// src/graphic/radialgradient.js
	var radialgradient_default = createClass$1("RadialGradientBrush", {
		base: gradient_default,
		constructor(paper) {
			this.callBase("radialGradient", paper);
			this.setCenter(.5, .5);
			this.setFocal(.5, .5);
			this.setRadius(.5);
		},
		setCenter(cx, cy) {
			this.node.setAttribute("cx", cx);
			this.node.setAttribute("cy", cy);
			return this;
		},
		getCenter() {
			return {
				x: +this.node.getAttribute("cx"),
				y: +this.node.getAttribute("cy")
			};
		},
		setFocal(fx, fy) {
			this.node.setAttribute("fx", fx);
			this.node.setAttribute("fy", fy);
			return this;
		},
		getFocal() {
			return {
				x: +this.node.getAttribute("fx"),
				y: +this.node.getAttribute("fy")
			};
		},
		setRadius(r) {
			this.node.setAttribute("r", r);
			return this;
		},
		getRadius() {
			return +this.node.getAttribute("r");
		}
	});
	// src/graphic/rect.js
	var RectUtils = {};
	utils.extend(RectUtils, { formatRadius(width, height, radius) {
		const minValue = Math.floor(Math.min(width / 2, height / 2));
		return Math.min(minValue, radius);
	} });
	var Rect$1 = createClass$1("Rect", {
		base: path_default,
		constructor(width, height, x, y, radius) {
			this.callBase();
			this.x = x || 0;
			this.y = y || 0;
			this.width = width || 0;
			this.height = height || 0;
			this.radius = RectUtils.formatRadius(this.width, this.height, radius || 0);
			this.update();
		},
		update() {
			const x = this.x;
			const y = this.y;
			let w = this.width;
			let h = this.height;
			const r = this.radius;
			const drawer = this.getDrawer().redraw();
			if (!r) {
				drawer.push("M", x, y);
				drawer.push("h", w);
				drawer.push("v", h);
				drawer.push("h", -w);
				drawer.push("z");
			} else {
				w -= 2 * r;
				h -= 2 * r;
				drawer.push("M", x + r, y);
				drawer.push("h", w);
				drawer.push("a", r, r, 0, 0, 1, r, r);
				drawer.push("v", h);
				drawer.push("a", r, r, 0, 0, 1, -r, r);
				drawer.push("h", -w);
				drawer.push("a", r, r, 0, 0, 1, -r, -r);
				drawer.push("v", -h);
				drawer.push("a", r, r, 0, 0, 1, r, -r);
				drawer.push("z");
			}
			drawer.done();
			return this;
		},
		setWidth(width) {
			this.width = width;
			return this.update();
		},
		setHeight(height) {
			this.height = height;
			return this.update();
		},
		setSize(width, height) {
			this.width = width;
			this.height = height;
			return this.update();
		},
		setBox(box) {
			this.x = box.x;
			this.y = box.y;
			this.width = box.width;
			this.height = box.height;
			return this.update();
		},
		getBox() {
			return new Box$1(this.x, this.y, this.width, this.height);
		},
		getRadius() {
			return this.radius;
		},
		setRadius(radius) {
			this.radius = RectUtils.formatRadius(this.width, this.height, radius || 0);
			return this.update();
		},
		getPosition() {
			return new Point$1(this.x, this.y);
		},
		setPosition(x, y) {
			if (arguments.length == 1) {
				const p = Point$1.parse(arguments[0]);
				y = p.y;
				x = p.x;
			}
			this.x = x;
			this.y = y;
			return this.update();
		},
		getWidth() {
			return this.width;
		},
		getHeight() {
			return this.height;
		},
		getPositionX() {
			return this.x;
		},
		getPositionY() {
			return this.y;
		},
		setPositionX(x) {
			this.x = x;
			return this.update();
		},
		setPositionY(y) {
			this.y = y;
			return this.update();
		}
	});
	// src/graphic/regularpolygon.js
	var regularpolygon_default = createClass$1("RegularPolygon", {
		base: path_default,
		constructor(side, radius, x, y) {
			this.callBase();
			this.radius = radius || 0;
			this.side = Math.max(side || 3, 3);
			if (arguments.length > 2) {
				if (arguments.length == 3) {
					y = x.y;
					x = x.x;
				}
			}
			this.center = new Point$1(x, y);
			this.draw();
		},
		getSide() {
			return this.side;
		},
		setSide(side) {
			this.side = side;
			return this.draw();
		},
		getRadius() {
			return this.radius;
		},
		setRadius(radius) {
			this.radius = radius;
			return this.draw();
		},
		draw() {
			const radius = this.radius;
			const side = this.side;
			const step = Math.PI * 2 / side;
			const drawer = this.getDrawer();
			let i;
			drawer.clear();
			drawer.moveTo(Point$1.fromPolar(radius, Math.PI / 2, "rad").offset(this.center));
			for (i = 0; i <= side; i++) drawer.lineTo(Point$1.fromPolar(radius, step * i + Math.PI / 2, "rad").offset(this.center));
			drawer.close();
			return this;
		}
	});
	// src/graphic/ring.js
	var ring_default = createClass$1({
		base: sweep_default,
		constructor(innerRadius, outerRadius) {
			this.callBase([innerRadius, outerRadius], 360, 0);
		},
		getInnerRadius() {
			return this.getSectionArray()[0];
		},
		getOuterRadius() {
			return this.getSectionArray()[1];
		},
		setInnerRadius(value) {
			this.setSectionArray([value, this.getOuterRadius()]);
		},
		setOuterRadius(value) {
			this.setSectionArray([this.getInnerRadius(), value]);
		}
	});
	// src/graphic/star.js
	var defaultRatioForStar = {
		3: .2,
		5: .38196601125,
		6: .57735026919,
		8: .541196100146,
		10: .726542528005,
		12: .707106781187
	};
	var star_default = createClass$1("Star", {
		base: path_default,
		constructor(vertex, radius, shrink, offset, angleOffset) {
			this.callBase();
			this.vertex = vertex || 3;
			this.radius = radius || 0;
			this.shrink = shrink;
			this.offset = offset || new Point$1(0, 0);
			this.angleOffset = angleOffset || 0;
			this.draw();
		},
		getVertex() {
			return this.vertex;
		},
		setVertex(value) {
			this.vertex = value;
			return this.draw();
		},
		getRadius() {
			return this.radius;
		},
		setRadius(value) {
			this.radius = value;
			return this.draw();
		},
		getShrink() {
			return this.shrink;
		},
		setShrink(value) {
			this.shrink = value;
			return this.draw();
		},
		getOffset() {
			return this.offset;
		},
		setOffset(value) {
			this.offset = value;
			return this.draw();
		},
		getAngleOffset() {
			return this.angleOffset;
		},
		setAngleOffset(value) {
			this.angleOffset = value;
			return this.draw();
		},
		draw() {
			const innerRadius = this.radius;
			const outerRadius = this.radius * (this.shrink || defaultRatioForStar[this.vertex] || .5);
			const vertex = this.vertex;
			const offset = this.offset;
			const angleStart = 90;
			const angleStep = 180 / vertex;
			const angleOffset = this.angleOffset;
			const drawer = this.getDrawer();
			let i;
			let angle;
			drawer.clear();
			drawer.moveTo(Point$1.fromPolar(outerRadius, angleStart));
			for (i = 1; i <= vertex * 2; i++) {
				angle = angleStart + angleStep * i;
				if (i % 2) drawer.lineTo(Point$1.fromPolar(innerRadius, angle + angleOffset).offset(offset));
				else drawer.lineTo(Point$1.fromPolar(outerRadius, angle));
			}
			drawer.close();
		}
	});
	// src/graphic/textcontent.js
	var textcontent_default = createClass$1("TextContent", {
		base: Shape$1,
		constructor(nodeType) {
			this.callBase(nodeType);
			this.shapeNode = this.shapeNode || this.node;
			this.shapeNode.setAttribute("text-rendering", "geometricPrecision");
		},
		clearContent() {
			while (this.shapeNode.firstChild) this.shapeNode.removeChild(this.shapeNode.firstChild);
			return this;
		},
		setContent(content) {
			this.shapeNode.textContent = content;
			return this;
		},
		getContent() {
			return this.shapeNode.textContent;
		},
		appendContent(content) {
			this.shapeNode.textContent += content;
			return this;
		},
		setSize(value) {
			return this.setFontSize(value);
		},
		setFontSize(value) {
			return this.setFont({ size: value });
		},
		setFontFamily(value) {
			return this.setFont({ family: value });
		},
		setFontBold(bold) {
			return this.setFont({ weight: bold ? "bold" : "normal" });
		},
		setFontItalic(italic) {
			return this.setFont({ style: italic ? "italic" : "normal" });
		},
		setFont(font) {
			const node = this.node;
			[
				"family",
				"size",
				"weight",
				"style"
			].forEach((section) => {
				if (font[section] === null) node.removeAttribute("font-" + section);
				else if (font[section]) node.setAttribute("font-" + section, font[section]);
			});
			return this;
		},
		getExtentOfChar(index) {
			return this.node.getExtentOfChar(index);
		},
		getRotationOfChar(index) {
			return this.node.getRotationOfChar(index);
		},
		getCharNumAtPosition(x, y) {
			return this.node.getCharNumAtPosition(this.node.viewportElement.createSVGPoint(x, y));
		}
	});
	// src/graphic/text.js
	var offsetHash = {};
	function getTextBoundOffset(text) {
		const font = text._cachedFontHash;
		if (offsetHash[font]) return offsetHash[font];
		const textContent = text.getContent();
		text.setContent("百度Fex");
		const bbox = text.getBoundaryBox(), y = text.getY();
		if (!bbox.height) return {
			top: 0,
			bottom: 0,
			middle: 0
		};
		const topOffset = y - bbox.y + +text.node.getAttribute("dy"), bottomOffset = topOffset - bbox.height;
		text.setContent(textContent);
		return offsetHash[font] = {
			top: topOffset,
			bottom: bottomOffset,
			middle: (topOffset + bottomOffset) / 2
		};
	}
	var text_default = createClass$1("Text", {
		base: textcontent_default,
		mixins: [ShapeContainer$1],
		constructor(content) {
			this.callBase("text");
			if (content !== void 0) this.setContent(content);
			this._buildFontHash();
		},
		fixPosition() {
			if (!this.__fixedPosition) this.setVerticalAlign(this.getVerticalAlign());
		},
		_buildFontHash() {
			const style = window.getComputedStyle(this.node);
			this._cachedFontHash = [
				style.fontFamily,
				style.fontSize,
				style.fontStretch,
				style.fontStyle,
				style.fontVariant,
				style.fontWeight
			].join("-");
		},
		_fontChanged(font) {
			const last = this._lastFont;
			const current = utils.extend({}, last, font);
			if (!last) {
				this._lastFont = font;
				return true;
			}
			const changed = last.family != current.family || last.size != current.size || last.style != current.style || last.weight != current.weight;
			this._lastFont = current;
			return changed;
		},
		setX(x) {
			this.node.setAttribute("x", x);
			return this;
		},
		setPosition(x, y) {
			return this.setX(x).setY(y);
		},
		setY(y) {
			this.node.setAttribute("y", y);
			return this;
		},
		getX() {
			return +this.node.getAttribute("x") || 0;
		},
		getY() {
			return +this.node.getAttribute("y") || 0;
		},
		setFont(font) {
			this.callBase(font);
			if (this._fontChanged(font)) {
				this._buildFontHash();
				this.setVerticalAlign(this.getVerticalAlign());
			}
			return this;
		},
		setTextAnchor(anchor) {
			this.node.setAttribute("text-anchor", anchor);
			return this;
		},
		getTextAnchor() {
			return this.node.getAttribute("text-anchor") || "start";
		},
		setVerticalAlign(align) {
			this.whenPaperReady(function() {
				let dy;
				switch (align) {
					case "top":
						dy = getTextBoundOffset(this).top;
						break;
					case "bottom":
						dy = getTextBoundOffset(this).bottom;
						break;
					case "middle":
						dy = getTextBoundOffset(this).middle;
						break;
					default: dy = 0;
				}
				if (dy) this.__fixedPosition = true;
				this.node.setAttribute("dy", dy);
			});
			this.verticalAlign = align;
			return this;
		},
		getVerticalAlign() {
			return this.verticalAlign || "baseline";
		},
		setStartOffset(offset) {
			if (this.shapeNode != this.node) this.shapeNode.setAttribute("startOffset", offset * 100 + "%");
		},
		addSpan(span) {
			this.addShape(span);
			return this;
		},
		setPath(path) {
			let textpath = this.shapeNode;
			if (this.shapeNode == this.node) {
				textpath = this.shapeNode = svg.createNode("textPath");
				while (this.node.firstChild) this.shapeNode.appendChild(this.node.firstChild);
				this.node.appendChild(textpath);
			}
			textpath.setAttributeNS(svg.xlink, "xlink:href", "#" + path.node.id);
			this.setTextAnchor(this.getTextAnchor());
			return this;
		}
	});
	// src/graphic/textspan.js
	var textspan_default = createClass$1("TextSpan", {
		base: textcontent_default,
		mixins: [styled_default],
		constructor(content) {
			this.callBase("tspan");
			this.setContent(content);
		}
	});
	// src/graphic/use.js
	var Use$1 = createClass$1("Use", {
		base: Shape$1,
		constructor(shape) {
			this.callBase("use");
			this.ref(shape);
		},
		ref(shape) {
			if (!shape) {
				this.node.removeAttributeNS(svg.xlink, "xlink:href");
				return this;
			}
			const shapeId = shape.getId();
			if (shapeId) this.node.setAttributeNS(svg.xlink, "xlink:href", "#" + shapeId);
			if (shape.node.getAttribute("fill") === "none") shape.node.removeAttribute("fill");
			if (shape.node.getAttribute("stroke") === "none") shape.node.removeAttribute("stroke");
			return this;
		}
	});
	extendClass$1(Shape$1, { use() {
		return new Use$1(this);
	} });
	// src/animate/frame.js
	var requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame || function(fn) {
		return setTimeout(fn, 1e3 / 60);
	};
	var cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.webkitCancelAnimationFrame || window.msCancelAnimationFrame || window.clearTimeout;
	var frameRequestId;
	var pendingFrames = [];
	function pushFrame(frame) {
		if (pendingFrames.push(frame) === 1) frameRequestId = requestAnimationFrame(executePendingFrames);
	}
	function executePendingFrames() {
		const frames = pendingFrames;
		pendingFrames = [];
		while (frames.length) executeFrame(frames.pop());
		frameRequestId = 0;
	}
	function requestFrame$1(action) {
		const frame = initFrame(action);
		pushFrame(frame);
		return frame;
	}
	function releaseFrame$1(frame) {
		const index = pendingFrames.indexOf(frame);
		if (~index) pendingFrames.splice(index, 1);
		if (pendingFrames.length === 0) cancelAnimationFrame(frameRequestId);
	}
	function initFrame(action) {
		const frame = {
			index: 0,
			time: +new Date(),
			elapsed: 0,
			action,
			next() {
				pushFrame(frame);
			}
		};
		return frame;
	}
	function executeFrame(frame) {
		const time = +new Date();
		let dur = time - frame.time;
		if (dur > 200) dur = 1e3 / 60;
		frame.dur = dur;
		frame.elapsed += dur;
		frame.time = time;
		frame.action.call(null, frame);
		frame.index++;
	}
	var frame_default = {
		requestFrame: requestFrame$1,
		releaseFrame: releaseFrame$1
	};
	// src/animate/timeline.js
	function getPercentValue(b, f, p) {
		return utils.paralle(b, f, (b, f) => {
			return b + (f - b) * p;
		});
	}
	function getDelta(v1, v2) {
		return utils.paralle(v1, v2, (v1, v2) => {
			return v2 - v1;
		});
	}
	function TimelineEvent(timeline, type, param) {
		this.timeline = timeline;
		this.target = timeline.target;
		this.type = type;
		for (const name in param) if (param.hasOwnProperty(name)) this[name] = param[name];
	}
	var Timeline$1 = createClass$1("Timeline", {
		mixins: [eventhandler_default],
		constructor(animator, target, duration, easing) {
			this.callMixin();
			this.target = target;
			this.time = 0;
			this.duration = duration;
			this.easing = easing;
			this.animator = animator;
			this.beginValue = animator.beginValue;
			this.finishValue = animator.finishValue;
			this.setter = animator.setter;
			this.status = "ready";
		},
		nextFrame(frame) {
			if (this.status != "playing") return;
			this.time += frame.dur;
			this.setValue(this.getValue());
			if (this.time >= this.duration) this.timeUp();
			frame.next();
		},
		getPlayTime() {
			return this.rollbacking ? this.duration - this.time : this.time;
		},
		getTimeProportion() {
			return this.getPlayTime() / this.duration;
		},
		getValueProportion() {
			return this.easing(this.getPlayTime(), 0, 1, this.duration);
		},
		getValue() {
			return getPercentValue(this.beginValue, this.finishValue, this.getValueProportion());
		},
		setValue(value) {
			this.lastValue = this.currentValue;
			this.currentValue = value;
			this.setter.call(this.target, this.target, value, this);
		},
		getDelta() {
			this.lastValue = this.lastValue === void 0 ? this.beginValue : this.lastValue;
			return getDelta(this.lastValue, this.currentValue);
		},
		play() {
			const lastStatus = this.status;
			this.status = "playing";
			switch (lastStatus) {
				case "ready":
					if (utils.isFunction(this.beginValue)) this.beginValue = this.beginValue.call(this.target, this.target);
					if (utils.isFunction(this.finishValue)) this.finishValue = this.finishValue.call(this.target, this.target);
					this.time = 0;
					this.setValue(this.beginValue);
					this.frame = frame_default.requestFrame(this.nextFrame.bind(this));
					break;
				case "finished":
				case "stoped":
					this.time = 0;
					this.frame = frame_default.requestFrame(this.nextFrame.bind(this));
					break;
				case "paused": this.frame.next();
			}
			this.fire("play", new TimelineEvent(this, "play", { lastStatus }));
			return this;
		},
		pause() {
			this.status = "paused";
			this.fire("pause", new TimelineEvent(this, "pause"));
			frame_default.releaseFrame(this.frame);
			return this;
		},
		stop() {
			this.status = "stoped";
			this.setValue(this.finishValue);
			this.rollbacking = false;
			this.fire("stop", new TimelineEvent(this, "stop"));
			frame_default.releaseFrame(this.frame);
			return this;
		},
		timeUp() {
			if (this.repeatOption) {
				this.time = 0;
				if (this.rollback) {
					if (this.rollbacking) {
						this.decreaseRepeat();
						this.rollbacking = false;
					} else {
						this.rollbacking = true;
						this.fire("rollback", new TimelineEvent(this, "rollback"));
					}
				} else this.decreaseRepeat();
				if (!this.repeatOption) this.finish();
				else this.fire("repeat", new TimelineEvent(this, "repeat"));
			} else this.finish();
		},
		finish() {
			this.setValue(this.finishValue);
			this.status = "finished";
			this.fire("finish", new TimelineEvent(this, "finish"));
			frame_default.releaseFrame(this.frame);
		},
		decreaseRepeat() {
			if (this.repeatOption !== true) this.repeatOption--;
		},
		repeat(repeat, rollback) {
			this.repeatOption = repeat;
			this.rollback = rollback;
			return this;
		}
	});
	Timeline$1.requestFrame = frame_default.requestFrame;
	Timeline$1.releaseFrame = frame_default.releaseFrame;
	// src/animate/easing.js
	var easings = {
		linear(t, b, c, d) {
			return c * (t / d) + b;
		},
		swing(t, b, c, d) {
			return easings.easeOutQuad(t, b, c, d);
		},
		ease(t, b, c, d) {
			return easings.easeInOutCubic(t, b, c, d);
		},
		easeInQuad(t, b, c, d) {
			return c * (t /= d) * t + b;
		},
		easeOutQuad(t, b, c, d) {
			return -c * (t /= d) * (t - 2) + b;
		},
		easeInOutQuad(t, b, c, d) {
			if ((t /= d / 2) < 1) return c / 2 * t * t + b;
			return -c / 2 * (--t * (t - 2) - 1) + b;
		},
		easeInCubic(t, b, c, d) {
			return c * (t /= d) * t * t + b;
		},
		easeOutCubic(t, b, c, d) {
			return c * ((t = t / d - 1) * t * t + 1) + b;
		},
		easeInOutCubic(t, b, c, d) {
			if ((t /= d / 2) < 1) return c / 2 * t * t * t + b;
			return c / 2 * ((t -= 2) * t * t + 2) + b;
		},
		easeInQuart(t, b, c, d) {
			return c * (t /= d) * t * t * t + b;
		},
		easeOutQuart(t, b, c, d) {
			return -c * ((t = t / d - 1) * t * t * t - 1) + b;
		},
		easeInOutQuart(t, b, c, d) {
			if ((t /= d / 2) < 1) return c / 2 * t * t * t * t + b;
			return -c / 2 * ((t -= 2) * t * t * t - 2) + b;
		},
		easeInQuint(t, b, c, d) {
			return c * (t /= d) * t * t * t * t + b;
		},
		easeOutQuint(t, b, c, d) {
			return c * ((t = t / d - 1) * t * t * t * t + 1) + b;
		},
		easeInOutQuint(t, b, c, d) {
			if ((t /= d / 2) < 1) return c / 2 * t * t * t * t * t + b;
			return c / 2 * ((t -= 2) * t * t * t * t + 2) + b;
		},
		easeInSine(t, b, c, d) {
			return -c * Math.cos(t / d * (Math.PI / 2)) + c + b;
		},
		easeOutSine(t, b, c, d) {
			return c * Math.sin(t / d * (Math.PI / 2)) + b;
		},
		easeInOutSine(t, b, c, d) {
			return -c / 2 * (Math.cos(Math.PI * t / d) - 1) + b;
		},
		easeInExpo(t, b, c, d) {
			return t === 0 ? b : c * Math.pow(2, 10 * (t / d - 1)) + b;
		},
		easeOutExpo(t, b, c, d) {
			return t == d ? b + c : c * (-Math.pow(2, -10 * t / d) + 1) + b;
		},
		easeInOutExpo(t, b, c, d) {
			if (t === 0) return b;
			if (t == d) return b + c;
			if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
			return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
		},
		easeInCirc(t, b, c, d) {
			return -c * (Math.sqrt(1 - (t /= d) * t) - 1) + b;
		},
		easeOutCirc(t, b, c, d) {
			return c * Math.sqrt(1 - (t = t / d - 1) * t) + b;
		},
		easeInOutCirc(t, b, c, d) {
			if ((t /= d / 2) < 1) return -c / 2 * (Math.sqrt(1 - t * t) - 1) + b;
			return c / 2 * (Math.sqrt(1 - (t -= 2) * t) + 1) + b;
		},
		easeInElastic(t, b, c, d) {
			let s = 1.70158;
			let p = 0;
			let a = c;
			if (t === 0) return b;
			if ((t /= d) == 1) return b + c;
			if (!p) p = d * .3;
			if (a < Math.abs(c)) {
				a = c;
				s = p / 4;
			} else s = p / (2 * Math.PI) * Math.asin(c / a);
			return -(a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p)) + b;
		},
		easeOutElastic(t, b, c, d) {
			let s = 1.70158;
			let p = 0;
			let a = c;
			if (t === 0) return b;
			if ((t /= d) == 1) return b + c;
			if (!p) p = d * .3;
			if (a < Math.abs(c)) {
				a = c;
				s = p / 4;
			} else s = p / (2 * Math.PI) * Math.asin(c / a);
			return a * Math.pow(2, -10 * t) * Math.sin((t * d - s) * (2 * Math.PI) / p) + c + b;
		},
		easeInOutElastic(t, b, c, d) {
			let s = 1.70158;
			let p = 0;
			let a = c;
			if (t === 0) return b;
			if ((t /= d / 2) == 2) return b + c;
			if (!p) p = d * (.3 * 1.5);
			if (a < Math.abs(c)) {
				a = c;
				s = p / 4;
			} else s = p / (2 * Math.PI) * Math.asin(c / a);
			if (t < 1) return -.5 * (a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p)) + b;
			return a * Math.pow(2, -10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p) * .5 + c + b;
		},
		easeInBack(t, b, c, d, s) {
			if (s == void 0) s = 1.70158;
			return c * (t /= d) * t * ((s + 1) * t - s) + b;
		},
		easeOutBack(t, b, c, d, s) {
			if (s == void 0) s = 1.70158;
			return c * ((t = t / d - 1) * t * ((s + 1) * t + s) + 1) + b;
		},
		easeInOutBack(t, b, c, d, s) {
			if (s == void 0) s = 1.70158;
			if ((t /= d / 2) < 1) return c / 2 * (t * t * (((s *= 1.525) + 1) * t - s)) + b;
			return c / 2 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2) + b;
		},
		easeInBounce(t, b, c, d) {
			return c - easings.easeOutBounce(d - t, 0, c, d) + b;
		},
		easeOutBounce(t, b, c, d) {
			if ((t /= d) < 1 / 2.75) return c * (7.5625 * t * t) + b;
			else if (t < 2 / 2.75) return c * (7.5625 * (t -= 1.5 / 2.75) * t + .75) + b;
			else if (t < 2.5 / 2.75) return c * (7.5625 * (t -= 2.25 / 2.75) * t + .9375) + b;
			else return c * (7.5625 * (t -= 2.625 / 2.75) * t + .984375) + b;
		},
		easeInOutBounce(t, b, c, d) {
			if (t < d / 2) return easings.easeInBounce(t * 2, 0, c, d) * .5 + b;
			return easings.easeOutBounce(t * 2 - d, 0, c, d) * .5 + c * .5 + b;
		}
	};
	// src/animate/animator.js
	function parseTime(str) {
		const value = parseFloat(str, 10);
		if (/ms/.test(str)) return value;
		if (/s/.test(str)) return value * 1e3;
		if (/min/.test(str)) return value * 60 * 1e3;
		return value;
	}
	var Animator$1 = createClass$1("Animator", {
		constructor(beginValue, finishValue, setter) {
			if (arguments.length == 1) {
				const opt = arguments[0];
				this.beginValue = opt.beginValue;
				this.finishValue = opt.finishValue;
				this.setter = opt.setter;
			} else {
				this.beginValue = beginValue;
				this.finishValue = finishValue;
				this.setter = setter;
			}
		},
		start(target, duration, easing, delay, callback) {
			if (arguments.length === 2 && typeof duration == "object") {
				easing = duration.easing;
				delay = duration.delay;
				callback = duration.callback;
				duration = duration.duration;
			}
			if (arguments.length === 4 && typeof delay == "function") {
				callback = delay;
				delay = 0;
			}
			const timeline = this.create(target, duration, easing, callback);
			delay = parseTime(delay);
			if (delay > 0) setTimeout(() => {
				timeline.play();
			}, delay);
			else timeline.play();
			return timeline;
		},
		create(target, duration, easing, callback) {
			duration = duration && parseTime(duration) || Animator$1.DEFAULT_DURATION;
			easing = easing || Animator$1.DEFAULT_EASING;
			if (typeof easing == "string") easing = easings[easing];
			const timeline = new Timeline$1(this, target, duration, easing);
			if (typeof callback == "function") timeline.on("finish", callback);
			return timeline;
		},
		reverse() {
			return new Animator$1(this.finishValue, this.beginValue, this.setter);
		}
	});
	Animator$1.DEFAULT_DURATION = 300;
	Animator$1.DEFAULT_EASING = "linear";
	extendClass$1(Shape$1, {
		animate(animator, duration, easing, delay, callback) {
			const queue = this._KityAnimateQueue = this._KityAnimateQueue || [];
			const timeline = animator.create(this, duration, easing, callback);
			function dequeue() {
				queue.shift();
				if (queue.length) setTimeout(queue[0].t.play.bind(queue[0].t), queue[0].d);
			}
			timeline.on("finish", dequeue);
			queue.push({
				t: timeline,
				d: delay
			});
			if (queue.length == 1) setTimeout(timeline.play.bind(timeline), delay);
			return this;
		},
		timeline() {
			return this._KityAnimateQueue[0].t;
		},
		stop() {
			const queue = this._KityAnimateQueue;
			if (queue) while (queue.length) queue.shift().t.stop();
			return this;
		}
	});
	// src/animate/opacityanimator.js
	var OpacityAnimator$1 = createClass$1("OpacityAnimator", {
		base: Animator$1,
		constructor(opacity) {
			this.callBase({
				beginValue(target) {
					return target.getOpacity();
				},
				finishValue: opacity,
				setter(target, value) {
					target.setOpacity(value);
				}
			});
		}
	});
	extendClass$1(Shape$1, {
		fxOpacity(opacity, duration, easing, delay, callback) {
			return this.animate(new OpacityAnimator$1(opacity), duration, easing, delay, callback);
		},
		fadeTo(...args) {
			return this.fxOpacity(...args);
		},
		fadeIn(...args) {
			return this.fxOpacity(1, ...args);
		},
		fadeOut(...args) {
			return this.fxOpacity(0, ...args);
		}
	});
	// src/animate/rotateanimator.js
	var RotateAnimator$1 = createClass$1("RotateAnimator", {
		base: Animator$1,
		constructor(deg) {
			this.callBase({
				beginValue: 0,
				finishValue: deg,
				setter(target, value, timeline) {
					const delta = timeline.getDelta();
					target.rotate(delta);
				}
			});
		}
	});
	extendClass$1(Shape$1, { fxRotate(deg, duration, easing, delay, callback) {
		return this.animate(new RotateAnimator$1(deg), duration, easing, delay, callback);
	} });
	// src/animate/scaleanimator.js
	var ScaleAnimator$1 = createClass$1("ScaleAnimator", {
		base: Animator$1,
		constructor(sx, sy) {
			this.callBase({
				beginValue: 0,
				finishValue: 1,
				setter(target, value, timeline) {
					const delta = timeline.getDelta();
					const kx = Math.pow(sx, delta);
					const ky = Math.pow(sy, delta);
					target.scale(ky, kx);
				}
			});
		}
	});
	extendClass$1(Shape$1, { fxScale(sx, sy, duration, easing, delay, callback) {
		return this.animate(new ScaleAnimator$1(sx, sy), duration, easing, delay, callback);
	} });
	// src/animate/translateanimator.js
	var TranslateAnimator$1 = createClass$1("TranslateAnimator", {
		base: Animator$1,
		constructor(x, y) {
			this.callBase({
				x: 0,
				y: 0
			}, {
				x,
				y
			}, (target, value, timeline) => {
				const delta = timeline.getDelta();
				target.translate(delta.x, delta.y);
			});
		}
	});
	extendClass$1(Shape$1, { fxTranslate(x, y, duration, easing, delay, callback) {
		return this.animate(new TranslateAnimator$1(x, y), duration, easing, delay, callback);
	} });
	// src/animate/pathanimator.js
	var PathAnimator$1 = createClass$1("OpacityAnimator", {
		base: Animator$1,
		constructor(path) {
			this.callBase({
				beginValue(target) {
					this.beginPath = target.getPathData();
					return 0;
				},
				finishValue: 1,
				setter(target, value) {
					target.setPathData(g$1.pathTween(this.beginPath, path, value));
				}
			});
		}
	});
	extendClass$1(path_default, { fxPath(path, duration, easing, delay, callback) {
		return this.animate(new PathAnimator$1(path), duration, easing, delay, callback);
	} });
	// src/animate/motionanimator.js
	var MotionAnimator$1 = createClass$1("MotionAnimator", {
		base: Animator$1,
		constructor(path, doRotate) {
			const me = this;
			this.callBase({
				beginValue: 0,
				finishValue: 1,
				setter(target, value) {
					const path = me.motionPath instanceof path_default ? me.motionPath.getPathData() : me.motionPath;
					const point = g$1.pointAtPath(path, value);
					target.setTranslate(point.x, point.y);
					if (this.doRotate) target.setRotate(point.tan.getAngle());
				}
			});
			this.doRotate = doRotate;
			this.motionPath = path;
		}
	});
	extendClass$1(Shape$1, { motion(path, duration, easing, delay, callback) {
		return this.animate(new MotionAnimator$1(path), duration, easing, delay, callback);
	} });
	// src/filter/filter.js
	var Filter$1 = createClass$1("Filter", {
		mixins: [createClass$1("EffectContainer", {
			base: container_default,
			addEffect(...args) {
				return this.addItem(...args);
			},
			prependEffect(...args) {
				return this.prependItem(...args);
			},
			appendEffect(...args) {
				return this.appendItem(...args);
			},
			removeEffect(...args) {
				return this.removeItem(...args);
			},
			addEffects(...args) {
				return this.addItems(...args);
			},
			setEffects(...args) {
				return this.setItems(...args);
			},
			getEffect(...args) {
				return this.getItem(...args);
			},
			getEffects(...args) {
				return this.getItems(...args);
			},
			getFirstEffect(...args) {
				return this.getFirstItem(...args);
			},
			getLastEffect(...args) {
				return this.getLastItem(...args);
			},
			handleAdd(effectItem, pos) {
				const count = this.getEffects().length, nextEffectItem = this.getItem(pos + 1);
				if (count === pos + 1) {
					this.node.appendChild(effectItem.getNode());
					return;
				}
				this.node.insertBefore(effectItem.getNode(), nextEffectItem.getNode());
			}
		})],
		constructor(x, y, width, height) {
			this.node = svg.createNode("filter");
			if (x !== void 0) this.set("x", x);
			if (y !== void 0) this.set("y", y);
			if (width !== void 0) this.set("width", width);
			if (height !== void 0) this.set("height", height);
		},
		getId() {
			return this.id;
		},
		setId(id) {
			this.node.id = id;
			return this;
		},
		set(key, value) {
			this.node.setAttribute(key, value);
			return this;
		},
		get(key) {
			return this.node.getAttribute(key);
		},
		getNode() {
			return this.node;
		}
	});
	extendClass$1(Shape$1, { applyFilter(filter) {
		const filterId = filter.get("id");
		if (filterId) this.node.setAttribute("filter", "url(#" + filterId + ")");
		return this;
	} });
	// src/filter/effect/effect.js
	var Effect$1 = createClass$1("Effect", {
		constructor(type) {
			this.node = svg.createNode(type);
		},
		getId() {
			return this.node.id;
		},
		setId(id) {
			this.node.id = id;
			return this;
		},
		set(key, value) {
			this.node.setAttribute(key, value);
			return this;
		},
		get(key) {
			return this.node.getAttribute(key);
		},
		getNode() {
			return this.node;
		},
		toString() {
			return this.node.getAttribute("result") || "";
		}
	});
	utils.extend(Effect$1, {
		NAME_GAUSSIAN_BLUR: "feGaussianBlur",
		NAME_OFFSET: "feOffset",
		NAME_COMPOSITE: "feComposite",
		NAME_COLOR_MATRIX: "feColorMatrix",
		NAME_CONVOLVE_MATRIX: "feConvolveMatrix",
		INPUT_SOURCE_GRAPHIC: "SourceGraphic",
		INPUT_SOURCE_ALPHA: "SourceAlpha",
		INPUT_BACKGROUND_IMAGE: "BackgroundImage",
		INPUT_BACKGROUND_ALPHA: "BackgroundAlpha",
		INPUT_FILL_PAINT: "FillPaint",
		INPUT_STROKE_PAINT: "StrokePaint"
	});
	// src/filter/effect/gaussianblureffect.js
	var gaussianblureffect_default = createClass$1("GaussianblurEffect", {
		base: Effect$1,
		constructor(stdDeviation, input) {
			this.callBase(Effect$1.NAME_GAUSSIAN_BLUR);
			this.set("stdDeviation", utils.getValue(stdDeviation, 1));
			this.set("in", utils.getValue(input, Effect$1.INPUT_SOURCE_GRAPHIC));
		}
	});
	// src/filter/gaussianblurfilter.js
	var gaussianblurfilter_default = createClass$1("GaussianblurFilter", {
		base: Filter$1,
		constructor(stdDeviation) {
			this.callBase();
			this.addEffect(new gaussianblureffect_default(stdDeviation));
		}
	});
	// src/filter/effect/colormatrixeffect.js
	var ColorMatrixEffect$1 = createClass$1("ColorMatrixEffect", {
		base: Effect$1,
		constructor(type, input) {
			this.callBase(Effect$1.NAME_COLOR_MATRIX);
			this.set("type", utils.getValue(type, ColorMatrixEffect$1.TYPE_MATRIX));
			this.set("in", utils.getValue(input, Effect$1.INPUT_SOURCE_GRAPHIC));
		}
	});
	utils.extend(ColorMatrixEffect$1, {
		TYPE_MATRIX: "matrix",
		TYPE_SATURATE: "saturate",
		TYPE_HUE_ROTATE: "hueRotate",
		TYPE_LUMINANCE_TO_ALPHA: "luminanceToAlpha",
		MATRIX_ORIGINAL: "10000010000010000010".split("").join(" "),
		MATRIX_EMPTY: "00000000000000000000".split("").join(" ")
	});
	// src/filter/effect/compositeeffect.js
	var CompositeEffect$1 = createClass$1("CompositeEffect", {
		base: Effect$1,
		constructor(operator, input, input2) {
			this.callBase(Effect$1.NAME_COMPOSITE);
			this.set("operator", utils.getValue(operator, CompositeEffect$1.OPERATOR_OVER));
			if (input) this.set("in", input);
			if (input2) this.set("in2", input2);
		}
	});
	utils.extend(CompositeEffect$1, {
		OPERATOR_OVER: "over",
		OPERATOR_IN: "in",
		OPERATOR_OUT: "out",
		OPERATOR_ATOP: "atop",
		OPERATOR_XOR: "xor",
		OPERATOR_ARITHMETIC: "arithmetic"
	});
	// src/filter/effect/offseteffect.js
	var offseteffect_default = createClass$1("OffsetEffect", {
		base: Effect$1,
		constructor(dx, dy, input) {
			this.callBase(Effect$1.NAME_OFFSET);
			this.set("dx", utils.getValue(dx, 0));
			this.set("dy", utils.getValue(dy, 0));
			this.set("in", utils.getValue(input, Effect$1.INPUT_SOURCE_GRAPHIC));
		}
	});
	// src/filter/projectionfilter.js
	var projectionfilter_default = createClass$1("ProjectionFilter", {
		base: Filter$1,
		constructor(stdDeviation, dx, dy) {
			this.callBase();
			this.gaussianblurEffect = new gaussianblureffect_default(stdDeviation, Effect$1.INPUT_SOURCE_ALPHA);
			this.gaussianblurEffect.set("result", "gaussianblur");
			this.addEffect(this.gaussianblurEffect);
			this.offsetEffect = new offseteffect_default(dx, dy, this.gaussianblurEffect);
			this.offsetEffect.set("result", "offsetBlur");
			this.addEffect(this.offsetEffect);
			this.colorMatrixEffect = new ColorMatrixEffect$1(ColorMatrixEffect$1.TYPE_MATRIX, this.offsetEffect);
			this.colorMatrixEffect.set("values", ColorMatrixEffect$1.MATRIX_ORIGINAL);
			this.colorMatrixEffect.set("result", "colorOffsetBlur");
			this.addEffect(this.colorMatrixEffect);
			this.compositeEffect = new CompositeEffect$1(CompositeEffect$1.OPERATOR_OVER, Effect$1.INPUT_SOURCE_GRAPHIC, this.colorMatrixEffect);
			this.addEffect(this.compositeEffect);
		},
		setColor(color) {
			let matrix = null;
			const colorValue = [];
			if (utils.isString(color)) color = Color$1.parse(color);
			if (!color) return this;
			matrix = ColorMatrixEffect$1.MATRIX_EMPTY.split(" ");
			colorValue.push(color.get("r"));
			colorValue.push(color.get("g"));
			colorValue.push(color.get("b"));
			for (let i = 0, len = colorValue.length; i < len; i++) matrix[i * 5 + 3] = colorValue[i] / 255;
			matrix[18] = color.get("a");
			this.colorMatrixEffect.set("values", matrix.join(" "));
			return this;
		},
		setOpacity(opacity) {
			const matrix = this.colorMatrixEffect.get("values").split(" ");
			matrix[18] = opacity;
			this.colorMatrixEffect.set("values", matrix.join(" "));
			return this;
		},
		setOffset(dx, dy) {
			this.setOffsetX(dx);
			this.setOffsetY(dy);
		},
		setOffsetX(dx) {
			this.offsetEffect.set("dx", dx);
		},
		setOffsetY(dy) {
			this.offsetEffect.set("dy", dy);
		},
		setDeviation(deviation) {
			this.gaussianblurEffect.set("stdDeviation", deviation);
		}
	});
	// src/filter/effect/convolvematrixeffect.js
	var ConvolveMatrixEffect$1 = createClass$1("ConvolveMatrixEffect", {
		base: Effect$1,
		constructor(edgeMode, input) {
			this.callBase(Effect$1.NAME_CONVOLVE_MATRIX);
			this.set("edgeMode", utils.getValue(edgeMode, ConvolveMatrixEffect$1.MODE_DUPLICATE));
			this.set("in", utils.getValue(input, Effect$1.INPUT_SOURCE_GRAPHIC));
		}
	});
	utils.extend(ConvolveMatrixEffect$1, {
		MODE_DUPLICATE: "duplicate",
		MODE_WRAP: "wrap",
		MODE_NONE: "none"
	});
	// src/kity.js
	var kity = {
		version: "2.0.0",
		createClass: createClass$1,
		extendClass: extendClass$1,
		Utils: utils,
		Browser: browser,
		Box: Box$1,
		Bezier: bezier_default,
		BezierPoint: BezierPoint$1,
		Circle: circle_default,
		Clip: Clip$1,
		Color: Color$1,
		Container: container_default,
		Curve: curve_default,
		Ellipse: ellipse_default,
		Group: group_default,
		Gradient: gradient_default,
		HyperLink: hyperlink_default,
		Image: image_default,
		Line: line_default,
		LinearGradient: lineargradient_default,
		Mask: Mask$1,
		Matrix: Matrix$1,
		Marker: Marker$1,
		Palette: Palette$1,
		Paper: Paper$1,
		Path: path_default,
		Pattern: pattern_default,
		Pen: pen_default,
		Point: Point$1,
		PointContainer: pointcontainer_default,
		Polygon: polygon_default,
		Polyline: polyline_default,
		Pie: pie_default,
		RadialGradient: radialgradient_default,
		Resource: resource_default,
		Rect: Rect$1,
		RegularPolygon: regularpolygon_default,
		Ring: ring_default,
		Shape: Shape$1,
		ShapePoint: shapepoint_default,
		ShapeContainer: ShapeContainer$1,
		Sweep: sweep_default,
		Star: star_default,
		Text: text_default,
		TextSpan: textspan_default,
		Use: Use$1,
		Vector: Vector$1,
		g: g$1,
		Animator: Animator$1,
		Easing: easings,
		OpacityAnimator: OpacityAnimator$1,
		RotateAnimator: RotateAnimator$1,
		ScaleAnimator: ScaleAnimator$1,
		Timeline: Timeline$1,
		TranslateAnimator: TranslateAnimator$1,
		PathAnimator: PathAnimator$1,
		MotionAnimator: MotionAnimator$1,
		requestFrame: requestFrame$1,
		releaseFrame: releaseFrame$1,
		Filter: Filter$1,
		GaussianblurFilter: gaussianblurfilter_default,
		ProjectionFilter: projectionfilter_default,
		ColorMatrixEffect: ColorMatrixEffect$1,
		CompositeEffect: CompositeEffect$1,
		ConvolveMatrixEffect: ConvolveMatrixEffect$1,
		Effect: Effect$1,
		GaussianblurEffect: gaussianblureffect_default,
		OffsetEffect: offseteffect_default
	};
	// src/index.js
	if (typeof window !== "undefined") window.kity = kity;
	var src_default = kity;
	var Utils = kity.Utils;
	var { createClass, extendClass, Browser, Box, Bezier, BezierPoint, Circle, Clip, Color, Container, Curve, Ellipse, Group, Gradient, HyperLink, Image, Line, LinearGradient, Mask, Matrix, Marker, Palette, Paper, Path, Pattern, Pen, Point, PointContainer, Polygon, Polyline, Pie, RadialGradient, Resource, Rect, RegularPolygon, Ring, Shape, ShapePoint, ShapeContainer, Sweep, Star, Text, TextSpan, Use, Vector, g, Animator, Easing, OpacityAnimator, RotateAnimator, ScaleAnimator, Timeline, TranslateAnimator, PathAnimator, MotionAnimator, requestFrame, releaseFrame, Filter, GaussianblurFilter, ProjectionFilter, ColorMatrixEffect, CompositeEffect, ConvolveMatrixEffect, Effect, GaussianblurEffect, OffsetEffect, version } = kity;
	exports.Animator = Animator;
	exports.Bezier = Bezier;
	exports.BezierPoint = BezierPoint;
	exports.Box = Box;
	exports.Browser = Browser;
	exports.Circle = Circle;
	exports.Clip = Clip;
	exports.Color = Color;
	exports.ColorMatrixEffect = ColorMatrixEffect;
	exports.CompositeEffect = CompositeEffect;
	exports.Container = Container;
	exports.ConvolveMatrixEffect = ConvolveMatrixEffect;
	exports.Curve = Curve;
	exports.Easing = Easing;
	exports.Effect = Effect;
	exports.Ellipse = Ellipse;
	exports.Filter = Filter;
	exports.GaussianblurEffect = GaussianblurEffect;
	exports.GaussianblurFilter = GaussianblurFilter;
	exports.Gradient = Gradient;
	exports.Group = Group;
	exports.HyperLink = HyperLink;
	exports.Image = Image;
	exports.Line = Line;
	exports.LinearGradient = LinearGradient;
	exports.Marker = Marker;
	exports.Mask = Mask;
	exports.Matrix = Matrix;
	exports.MotionAnimator = MotionAnimator;
	exports.OffsetEffect = OffsetEffect;
	exports.OpacityAnimator = OpacityAnimator;
	exports.Palette = Palette;
	exports.Paper = Paper;
	exports.Path = Path;
	exports.PathAnimator = PathAnimator;
	exports.Pattern = Pattern;
	exports.Pen = Pen;
	exports.Pie = Pie;
	exports.Point = Point;
	exports.PointContainer = PointContainer;
	exports.Polygon = Polygon;
	exports.Polyline = Polyline;
	exports.ProjectionFilter = ProjectionFilter;
	exports.RadialGradient = RadialGradient;
	exports.Rect = Rect;
	exports.RegularPolygon = RegularPolygon;
	exports.Resource = Resource;
	exports.Ring = Ring;
	exports.RotateAnimator = RotateAnimator;
	exports.ScaleAnimator = ScaleAnimator;
	exports.Shape = Shape;
	exports.ShapeContainer = ShapeContainer;
	exports.ShapePoint = ShapePoint;
	exports.Star = Star;
	exports.Sweep = Sweep;
	exports.Text = Text;
	exports.TextSpan = TextSpan;
	exports.Timeline = Timeline;
	exports.TranslateAnimator = TranslateAnimator;
	exports.Use = Use;
	exports.Utils = Utils;
	exports.Vector = Vector;
	exports.createClass = createClass;
	exports.default = src_default;
	exports.extendClass = extendClass;
	exports.g = g;
	exports.releaseFrame = releaseFrame;
	exports.requestFrame = requestFrame;
	exports.version = version;
	return exports;
})({});
