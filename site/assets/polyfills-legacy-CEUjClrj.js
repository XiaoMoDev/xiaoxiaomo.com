(function () {
	'use strict';

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	var es_array_includes = {};

	var globalThis_1;
	var hasRequiredGlobalThis;

	function requireGlobalThis () {
		if (hasRequiredGlobalThis) return globalThis_1;
		hasRequiredGlobalThis = 1;
		var check = function (it) {
		  return it && it.Math === Math && it;
		};

		// https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
		globalThis_1 =
		  // eslint-disable-next-line es/no-global-this -- safe
		  check(typeof globalThis == 'object' && globalThis) ||
		  check(typeof window == 'object' && window) ||
		  // eslint-disable-next-line no-restricted-globals -- safe
		  check(typeof self == 'object' && self) ||
		  check(typeof commonjsGlobal == 'object' && commonjsGlobal) ||
		  check(typeof globalThis_1 == 'object' && globalThis_1) ||
		  // eslint-disable-next-line no-new-func -- fallback
		  (function () { return this; })() || Function('return this')();
		return globalThis_1;
	}

	var objectGetOwnPropertyDescriptor = {};

	var fails;
	var hasRequiredFails;

	function requireFails () {
		if (hasRequiredFails) return fails;
		hasRequiredFails = 1;
		fails = function (exec) {
		  try {
		    return !!exec();
		  } catch (error) {
		    return true;
		  }
		};
		return fails;
	}

	var descriptors;
	var hasRequiredDescriptors;

	function requireDescriptors () {
		if (hasRequiredDescriptors) return descriptors;
		hasRequiredDescriptors = 1;
		var fails = requireFails();

		// Detect IE8's incomplete defineProperty implementation
		descriptors = !fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty({}, 1, { get: function () { return 7; } })[1] !== 7;
		});
		return descriptors;
	}

	var functionBindNative;
	var hasRequiredFunctionBindNative;

	function requireFunctionBindNative () {
		if (hasRequiredFunctionBindNative) return functionBindNative;
		hasRequiredFunctionBindNative = 1;
		var fails = requireFails();

		functionBindNative = !fails(function () {
		  // eslint-disable-next-line es/no-function-prototype-bind -- safe
		  var test = function () { /* empty */ }.bind();
		  // eslint-disable-next-line no-prototype-builtins -- safe
		  return typeof test != 'function' || test.hasOwnProperty('prototype');
		});
		return functionBindNative;
	}

	var functionCall;
	var hasRequiredFunctionCall;

	function requireFunctionCall () {
		if (hasRequiredFunctionCall) return functionCall;
		hasRequiredFunctionCall = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var call = Function.prototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		functionCall = NATIVE_BIND ? call.bind(call) : function () {
		  return call.apply(call, arguments);
		};
		return functionCall;
	}

	var objectPropertyIsEnumerable = {};

	var hasRequiredObjectPropertyIsEnumerable;

	function requireObjectPropertyIsEnumerable () {
		if (hasRequiredObjectPropertyIsEnumerable) return objectPropertyIsEnumerable;
		hasRequiredObjectPropertyIsEnumerable = 1;
		var $propertyIsEnumerable = {}.propertyIsEnumerable;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Nashorn ~ JDK8 bug
		var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);

		// `Object.prototype.propertyIsEnumerable` method implementation
		// https://tc39.es/ecma262/#sec-object.prototype.propertyisenumerable
		objectPropertyIsEnumerable.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
		  var descriptor = getOwnPropertyDescriptor(this, V);
		  return !!descriptor && descriptor.enumerable;
		} : $propertyIsEnumerable;
		return objectPropertyIsEnumerable;
	}

	var createPropertyDescriptor;
	var hasRequiredCreatePropertyDescriptor;

	function requireCreatePropertyDescriptor () {
		if (hasRequiredCreatePropertyDescriptor) return createPropertyDescriptor;
		hasRequiredCreatePropertyDescriptor = 1;
		createPropertyDescriptor = function (bitmap, value) {
		  return {
		    enumerable: !(bitmap & 1),
		    configurable: !(bitmap & 2),
		    writable: !(bitmap & 4),
		    value: value
		  };
		};
		return createPropertyDescriptor;
	}

	var isCallable;
	var hasRequiredIsCallable;

	function requireIsCallable () {
		if (hasRequiredIsCallable) return isCallable;
		hasRequiredIsCallable = 1;
		// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot
		var documentAll = typeof document == 'object' && document.all;

		// `IsCallable` abstract operation
		// https://tc39.es/ecma262/#sec-iscallable
		// eslint-disable-next-line unicorn/no-typeof-undefined -- required for testing
		isCallable = typeof documentAll == 'undefined' && documentAll !== undefined ? function (argument) {
		  return typeof argument == 'function' || argument === documentAll;
		} : function (argument) {
		  return typeof argument == 'function';
		};
		return isCallable;
	}

	var isObject_1;
	var hasRequiredIsObject;

	function requireIsObject () {
		if (hasRequiredIsObject) return isObject_1;
		hasRequiredIsObject = 1;
		var isCallable = requireIsCallable();

		// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
		function isObject(it) {
		  '@babel/helpers - typeof';
		  return typeof it == 'object' ? it !== null : isCallable(it);
		}

		isObject_1 = isObject;
		return isObject_1;
	}

	var isNullOrUndefined;
	var hasRequiredIsNullOrUndefined;

	function requireIsNullOrUndefined () {
		if (hasRequiredIsNullOrUndefined) return isNullOrUndefined;
		hasRequiredIsNullOrUndefined = 1;
		// we can't use just `it == null` since of `document.all` special case
		// https://tc39.es/ecma262/#sec-islooselyequal
		isNullOrUndefined = function (it) {
		  return it === null || it === undefined;
		};
		return isNullOrUndefined;
	}

	var requireObjectCoercible;
	var hasRequiredRequireObjectCoercible;

	function requireRequireObjectCoercible () {
		if (hasRequiredRequireObjectCoercible) return requireObjectCoercible;
		hasRequiredRequireObjectCoercible = 1;
		var isNullOrUndefined = requireIsNullOrUndefined();

		var $TypeError = TypeError;

		// `RequireObjectCoercible` abstract operation
		// https://tc39.es/ecma262/#sec-requireobjectcoercible
		requireObjectCoercible = function (it) {
		  // Rhino 1.7.13 throws a Java exception when coercing an undefined receiver to a string
		  if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + (it === null ? 'null' : 'undefined'));
		  return it;
		};
		return requireObjectCoercible;
	}

	var toObject;
	var hasRequiredToObject;

	function requireToObject () {
		if (hasRequiredToObject) return toObject;
		hasRequiredToObject = 1;
		var isObject = requireIsObject();
		var requireObjectCoercible = requireRequireObjectCoercible();

		var $Object = Object;

		// `ToObject` abstract operation
		// https://tc39.es/ecma262/#sec-toobject
		toObject = function (argument) {
		  // Rhino can report `typeof this === 'object'` even when `this === undefined`.
		  requireObjectCoercible(argument);
		  // In Rhino < 1.9, `Object(x)` replaces a null prototype with `Object.prototype`.
		  return isObject(argument) ? argument : $Object(argument);
		};
		return toObject;
	}

	var functionUncurryThis;
	var hasRequiredFunctionUncurryThis;

	function requireFunctionUncurryThis () {
		if (hasRequiredFunctionUncurryThis) return functionUncurryThis;
		hasRequiredFunctionUncurryThis = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var FunctionPrototype = Function.prototype;
		var call = FunctionPrototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call);

		functionUncurryThis = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
		  return function () {
		    return call.apply(fn, arguments);
		  };
		};
		return functionUncurryThis;
	}

	var classofRaw;
	var hasRequiredClassofRaw;

	function requireClassofRaw () {
		if (hasRequiredClassofRaw) return classofRaw;
		hasRequiredClassofRaw = 1;
		var uncurryThis = requireFunctionUncurryThis();

		var toString = uncurryThis({}.toString);
		var stringSlice = uncurryThis(''.slice);

		classofRaw = function (it) {
		  return stringSlice(toString(it), 8, -1);
		};
		return classofRaw;
	}

	var indexedObject;
	var hasRequiredIndexedObject;

	function requireIndexedObject () {
		if (hasRequiredIndexedObject) return indexedObject;
		hasRequiredIndexedObject = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var classof = requireClassofRaw();

		var $Object = Object;
		var split = uncurryThis(''.split);

		// fallback for non-array-like ES3 and non-enumerable old V8 strings
		indexedObject = fails(function () {
		  // throws an error in rhino, see https://github.com/mozilla/rhino/issues/346
		  // eslint-disable-next-line no-prototype-builtins -- safe
		  return !$Object('z').propertyIsEnumerable(0);
		}) ? function (it) {
		  return classof(it) === 'String' ? split(it, '') : $Object(it);
		} : $Object;
		return indexedObject;
	}

	var toIndexedObject;
	var hasRequiredToIndexedObject;

	function requireToIndexedObject () {
		if (hasRequiredToIndexedObject) return toIndexedObject;
		hasRequiredToIndexedObject = 1;
		var toObject = requireToObject();
		var IndexedObject = requireIndexedObject();
		var requireObjectCoercible = requireRequireObjectCoercible();

		// Reuse ToObject unless string indices need the legacy fallback.
		// IndexedObject itself must still accept nullish sources in Object.assign.
		toIndexedObject = IndexedObject === Object ? toObject : function (it) {
		  return IndexedObject(requireObjectCoercible(it));
		};
		return toIndexedObject;
	}

	var getBuiltIn;
	var hasRequiredGetBuiltIn;

	function requireGetBuiltIn () {
		if (hasRequiredGetBuiltIn) return getBuiltIn;
		hasRequiredGetBuiltIn = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();

		var aFunction = function (argument) {
		  return isCallable(argument) ? argument : undefined;
		};

		getBuiltIn = function (namespace, method) {
		  return arguments.length < 2 ? aFunction(globalThis[namespace]) : globalThis[namespace] && globalThis[namespace][method];
		};
		return getBuiltIn;
	}

	var hasOwnProperty_1;
	var hasRequiredHasOwnProperty;

	function requireHasOwnProperty () {
		if (hasRequiredHasOwnProperty) return hasOwnProperty_1;
		hasRequiredHasOwnProperty = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var requireObjectCoercible = requireRequireObjectCoercible();

		// Rhino 1.7.15-1.9.3 `Object.hasOwn` rejects primitives.
		// Use `hasOwnProperty` to avoid feature detection in this widely used helper.
		var hasOwnProperty = uncurryThis({}.hasOwnProperty);

		// `HasOwnProperty` abstract operation
		// https://tc39.es/ecma262/#sec-hasownproperty
		hasOwnProperty_1 = function hasOwn(it, key) {
		  // `hasOwnProperty` boxes primitives but can convert the key before checking `this`.
		  return hasOwnProperty(requireObjectCoercible(it), key);
		};
		return hasOwnProperty_1;
	}

	var objectIsPrototypeOf;
	var hasRequiredObjectIsPrototypeOf;

	function requireObjectIsPrototypeOf () {
		if (hasRequiredObjectIsPrototypeOf) return objectIsPrototypeOf;
		hasRequiredObjectIsPrototypeOf = 1;
		var uncurryThis = requireFunctionUncurryThis();

		objectIsPrototypeOf = uncurryThis({}.isPrototypeOf);
		return objectIsPrototypeOf;
	}

	var sharedStore = {exports: {}};

	var isPure;
	var hasRequiredIsPure;

	function requireIsPure () {
		if (hasRequiredIsPure) return isPure;
		hasRequiredIsPure = 1;
		isPure = false;
		return isPure;
	}

	var defineGlobalProperty;
	var hasRequiredDefineGlobalProperty;

	function requireDefineGlobalProperty () {
		if (hasRequiredDefineGlobalProperty) return defineGlobalProperty;
		hasRequiredDefineGlobalProperty = 1;
		var globalThis = requireGlobalThis();

		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;

		defineGlobalProperty = function (key, value) {
		  try {
		    defineProperty(globalThis, key, { value: value, configurable: true, writable: true });
		  } catch (error) {
		    globalThis[key] = value;
		  } return value;
		};
		return defineGlobalProperty;
	}

	var hasRequiredSharedStore;

	function requireSharedStore () {
		if (hasRequiredSharedStore) return sharedStore.exports;
		hasRequiredSharedStore = 1;
		var IS_PURE = requireIsPure();
		var globalThis = requireGlobalThis();
		var defineGlobalProperty = requireDefineGlobalProperty();

		var SHARED = '__core-js_shared__';
		var store = sharedStore.exports = globalThis[SHARED] || defineGlobalProperty(SHARED, {});

		(store.versions || (store.versions = [])).push({
		  version: '3.52.0',
		  mode: IS_PURE ? 'pure' : 'global',
		  // eslint-disable-next-line no-restricted-syntax -- the copyright stays readable in the sources
		  copyright: '© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.',
		  license: 'https://github.com/zloirock/core-js/blob/v3.52.0/LICENSE',
		  source: 'https://github.com/zloirock/core-js'
		});
		return sharedStore.exports;
	}

	var environmentUserAgent;
	var hasRequiredEnvironmentUserAgent;

	function requireEnvironmentUserAgent () {
		if (hasRequiredEnvironmentUserAgent) return environmentUserAgent;
		hasRequiredEnvironmentUserAgent = 1;
		var globalThis = requireGlobalThis();

		var navigator = globalThis.navigator;
		var userAgent = navigator && navigator.userAgent;

		environmentUserAgent = userAgent ? String(userAgent) : '';
		return environmentUserAgent;
	}

	var environment;
	var hasRequiredEnvironment;

	function requireEnvironment () {
		if (hasRequiredEnvironment) return environment;
		hasRequiredEnvironment = 1;
		/* global Bun, Deno -- detection */
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();
		var classof = requireClassofRaw();

		var userAgentStartsWith = function (string) {
		  return userAgent.slice(0, string.length) === string;
		};

		environment = (function () {
		  if (userAgentStartsWith('Bun/')) return 'BUN';
		  if (userAgentStartsWith('Cloudflare-Workers')) return 'CLOUDFLARE';
		  if (userAgentStartsWith('Deno/')) return 'DENO';
		  if (userAgentStartsWith('Node.js/')) return 'NODE';
		  if (globalThis.Bun && typeof Bun.version == 'string') return 'BUN';
		  if (globalThis.Deno && typeof Deno.version == 'object') return 'DENO';
		  if (classof(globalThis.process) === 'process') return 'NODE';
		  if (globalThis.window && globalThis.document) return 'BROWSER';
		  if ('ScriptApp' in globalThis && 'Utilities' in globalThis) return 'GAS';
		  return 'REST';
		})();
		return environment;
	}

	var environmentV8Version;
	var hasRequiredEnvironmentV8Version;

	function requireEnvironmentV8Version () {
		if (hasRequiredEnvironmentV8Version) return environmentV8Version;
		hasRequiredEnvironmentV8Version = 1;
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();
		var ENVIRONMENT = requireEnvironment();

		var process = globalThis.process;
		var Deno = globalThis.Deno;
		var versions = process && process.versions || Deno && Deno.version;
		// Bun is based on JavaScriptCore, but reports a V8 version for compatibility with NodeJS
		var v8 = versions && ENVIRONMENT !== 'BUN' && versions.v8;
		var match, version;

		if (v8) {
		  match = v8.split('.');
		  // in old Chrome, versions of V8 isn't V8 = Chrome / 10
		  // but their correct versions are not interesting for us
		  version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
		}

		// BrowserFS NodeJS `process` polyfill incorrectly set `.v8` to `0.0`
		// so check `userAgent` even if `.v8` exists, but 0
		if (!version && userAgent && !/Ladybird\//.test(userAgent)) {
		  match = userAgent.match(/Edge\/(\d+)/);
		  if (!match || match[1] >= 74) {
		    match = userAgent.match(/Chrome\/(\d+)/);
		    if (match) version = +match[1];
		  }
		}

		environmentV8Version = version;
		return environmentV8Version;
	}

	var symbolConstructorDetection;
	var hasRequiredSymbolConstructorDetection;

	function requireSymbolConstructorDetection () {
		if (hasRequiredSymbolConstructorDetection) return symbolConstructorDetection;
		hasRequiredSymbolConstructorDetection = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var V8_VERSION = requireEnvironmentV8Version();
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		var $String = globalThis.String;

		// eslint-disable-next-line es/no-object-getownpropertysymbols -- required for testing
		symbolConstructorDetection = !!Object.getOwnPropertySymbols && !fails(function () {
		  var symbol = Symbol('symbol detection');
		  // Chrome 38 Symbol has incorrect toString conversion
		  // `get-own-property-symbols` polyfill symbols converted to object are not Symbol instances
		  // nb: Do not call `String` directly to avoid this being optimized out to `symbol+''` which will,
		  // of course, fail.
		  return !$String(symbol) || !(Object(symbol) instanceof Symbol) ||
		    // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
		    !Symbol.sham && V8_VERSION && V8_VERSION < 41;
		});
		return symbolConstructorDetection;
	}

	var useSymbolAsUid;
	var hasRequiredUseSymbolAsUid;

	function requireUseSymbolAsUid () {
		if (hasRequiredUseSymbolAsUid) return useSymbolAsUid;
		hasRequiredUseSymbolAsUid = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();

		// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
		function canUseSymbol() {
		  '@babel/helpers - typeof';
		  return !Symbol.sham && typeof Symbol.iterator == 'symbol';
		}

		useSymbolAsUid = NATIVE_SYMBOL && canUseSymbol();
		return useSymbolAsUid;
	}

	var isSymbol;
	var hasRequiredIsSymbol;

	function requireIsSymbol () {
		if (hasRequiredIsSymbol) return isSymbol;
		hasRequiredIsSymbol = 1;
		var getBuiltIn = requireGetBuiltIn();
		var hasOwn = requireHasOwnProperty();
		var isObject = requireIsObject();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var shared = requireSharedStore();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
		function isNativeSymbol(it) {
		  '@babel/helpers - typeof';
		  return typeof it == 'symbol';
		}

		isSymbol = USE_SYMBOL_AS_UID ? isNativeSymbol : function (it) {
		  // Standalone well-known symbol entries can expose their string keys before Symbol is installed.
		  if (typeof it === 'string') {
		    var wks = shared.wks;
		    for (var name in wks) {
		      if (hasOwn(wks, name) && wks[name] === it) return true;
		    }
		    return false;
		  }
		  if (!isObject(it)) return false;
		  if (shared.symbols) {
		    // Requiring internal-state here would introduce a cycle through to-property-key.
		    var state = shared.state && shared.state.get(it);
		    var key = shared.keys && shared.keys.state;
		    if (!state && key && hasOwn(it, key)) state = it[key];
		    return !!state && state.type === 'Symbol' && state.facade === it;
		  }
		  // An external Symbol shim can have its own objects and no core-js registry.
		  var $Symbol = NATIVE_SYMBOL && getBuiltIn('Symbol');
		  return !!$Symbol && isPrototypeOf($Symbol.prototype, it);
		};
		return isSymbol;
	}

	var tryToString;
	var hasRequiredTryToString;

	function requireTryToString () {
		if (hasRequiredTryToString) return tryToString;
		hasRequiredTryToString = 1;
		var $String = String;

		tryToString = function (argument) {
		  try {
		    return $String(argument);
		  } catch (error) {
		    return 'Object';
		  }
		};
		return tryToString;
	}

	var aCallable;
	var hasRequiredACallable;

	function requireACallable () {
		if (hasRequiredACallable) return aCallable;
		hasRequiredACallable = 1;
		var isCallable = requireIsCallable();
		var tryToString = requireTryToString();

		var $TypeError = TypeError;

		// `Assert: IsCallable(argument) is true`
		aCallable = function (argument) {
		  if (isCallable(argument)) return argument;
		  throw new $TypeError(tryToString(argument) + ' is not a function');
		};
		return aCallable;
	}

	var getMethod;
	var hasRequiredGetMethod;

	function requireGetMethod () {
		if (hasRequiredGetMethod) return getMethod;
		hasRequiredGetMethod = 1;
		var aCallable = requireACallable();
		var isNullOrUndefined = requireIsNullOrUndefined();

		// `GetMethod` abstract operation
		// https://tc39.es/ecma262/#sec-getmethod
		getMethod = function (V, P) {
		  var func = V[P];
		  return isNullOrUndefined(func) ? undefined : aCallable(func);
		};
		return getMethod;
	}

	var ordinaryToPrimitive;
	var hasRequiredOrdinaryToPrimitive;

	function requireOrdinaryToPrimitive () {
		if (hasRequiredOrdinaryToPrimitive) return ordinaryToPrimitive;
		hasRequiredOrdinaryToPrimitive = 1;
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();

		var $TypeError = TypeError;

		// `OrdinaryToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-ordinarytoprimitive
		ordinaryToPrimitive = function (input, pref) {
		  var fn, val;
		  if (pref === 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
		  if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
		  if (pref !== 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
		  throw new $TypeError("Can't convert object to primitive value");
		};
		return ordinaryToPrimitive;
	}

	var shared;
	var hasRequiredShared;

	function requireShared () {
		if (hasRequiredShared) return shared;
		hasRequiredShared = 1;
		var store = requireSharedStore();
		// eslint-disable-next-line es/no-object-create -- safe
		var create = Object.create || Object;

		shared = function (key, value) {
		  return store[key] || (store[key] = value || create(null));
		};
		return shared;
	}

	var uid;
	var hasRequiredUid;

	function requireUid () {
		if (hasRequiredUid) return uid;
		hasRequiredUid = 1;
		var uncurryThis = requireFunctionUncurryThis();

		var id = 0;
		var postfix = Math.random();
		var toString = uncurryThis(1.1.toString);

		uid = function (key) {
		  return 'Symbol(' + (key === undefined ? '' : key) + ')_' + toString(++id + postfix, 36);
		};
		return uid;
	}

	var wellKnownSymbol;
	var hasRequiredWellKnownSymbol;

	function requireWellKnownSymbol () {
		if (hasRequiredWellKnownSymbol) return wellKnownSymbol;
		hasRequiredWellKnownSymbol = 1;
		var globalThis = requireGlobalThis();
		var shared = requireShared();
		var hasOwn = requireHasOwnProperty();
		var uid = requireUid();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		var Symbol = globalThis.Symbol;
		var WellKnownSymbolsStore = shared('wks');
		var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol['for'] || Symbol : Symbol && Symbol.withoutSetter || uid;

		wellKnownSymbol = function (name) {
		  if (!hasOwn(WellKnownSymbolsStore, name)) {
		    WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol, name)
		      ? Symbol[name]
		      : createWellKnownSymbol('Symbol.' + name);
		  } return WellKnownSymbolsStore[name];
		};
		return wellKnownSymbol;
	}

	var toPrimitive;
	var hasRequiredToPrimitive;

	function requireToPrimitive () {
		if (hasRequiredToPrimitive) return toPrimitive;
		hasRequiredToPrimitive = 1;
		var call = requireFunctionCall();
		var isObject = requireIsObject();
		var isSymbol = requireIsSymbol();
		var getMethod = requireGetMethod();
		var ordinaryToPrimitive = requireOrdinaryToPrimitive();
		var wellKnownSymbol = requireWellKnownSymbol();

		var $TypeError = TypeError;
		var TO_PRIMITIVE = wellKnownSymbol('toPrimitive');

		// `ToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-toprimitive
		toPrimitive = function (input, pref) {
		  if (!isObject(input) || isSymbol(input)) return input;
		  var exoticToPrim = getMethod(input, TO_PRIMITIVE);
		  var result;
		  if (exoticToPrim !== undefined) {
		    if (pref === undefined) pref = 'default';
		    result = call(exoticToPrim, input, pref);
		    if (!isObject(result) || isSymbol(result)) return result;
		    throw new $TypeError("Can't convert object to primitive value");
		  }
		  if (pref === undefined) pref = 'number';
		  return ordinaryToPrimitive(input, pref);
		};
		return toPrimitive;
	}

	var toPropertyKey;
	var hasRequiredToPropertyKey;

	function requireToPropertyKey () {
		if (hasRequiredToPropertyKey) return toPropertyKey;
		hasRequiredToPropertyKey = 1;
		var toPrimitive = requireToPrimitive();
		var isSymbol = requireIsSymbol();

		var $String = String;

		// `ToPropertyKey` abstract operation
		// https://tc39.es/ecma262/#sec-topropertykey
		toPropertyKey = function (argument) {
		  var key = toPrimitive(argument, 'string');
		  // Rhino 1.7.14 - 1.9.2 can treat a concatenated array index as a named property in Object.defineProperty.
		  // https://github.com/mozilla/rhino/issues/2600
		  return isSymbol(key) ? key : $String(key);
		};
		return toPropertyKey;
	}

	var documentCreateElement;
	var hasRequiredDocumentCreateElement;

	function requireDocumentCreateElement () {
		if (hasRequiredDocumentCreateElement) return documentCreateElement;
		hasRequiredDocumentCreateElement = 1;
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();

		var document = globalThis.document;
		// typeof document.createElement is 'object' in old IE
		var EXISTS = isObject(document) && isObject(document.createElement);

		documentCreateElement = function (it) {
		  return EXISTS ? document.createElement(it) : {};
		};
		return documentCreateElement;
	}

	var ie8DomDefine;
	var hasRequiredIe8DomDefine;

	function requireIe8DomDefine () {
		if (hasRequiredIe8DomDefine) return ie8DomDefine;
		hasRequiredIe8DomDefine = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();
		var createElement = requireDocumentCreateElement();

		// Thanks to IE8 for its funny defineProperty
		ie8DomDefine = !DESCRIPTORS && !fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty(createElement('div'), 'a', {
		    get: function () { return 7; }
		  }).a !== 7;
		});
		return ie8DomDefine;
	}

	var hasRequiredObjectGetOwnPropertyDescriptor;

	function requireObjectGetOwnPropertyDescriptor () {
		if (hasRequiredObjectGetOwnPropertyDescriptor) return objectGetOwnPropertyDescriptor;
		hasRequiredObjectGetOwnPropertyDescriptor = 1;
		var DESCRIPTORS = requireDescriptors();
		var call = requireFunctionCall();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var toIndexedObject = requireToIndexedObject();
		var toPropertyKey = requireToPropertyKey();
		var hasOwn = requireHasOwnProperty();
		var IE8_DOM_DEFINE = requireIe8DomDefine();

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// `Object.getOwnPropertyDescriptor` method
		// https://tc39.es/ecma262/#sec-object.getownpropertydescriptor
		objectGetOwnPropertyDescriptor.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
		  O = toIndexedObject(O);
		  P = toPropertyKey(P);
		  if (IE8_DOM_DEFINE) try {
		    return $getOwnPropertyDescriptor(O, P);
		  } catch (error) { /* empty */ }
		  if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
		};
		return objectGetOwnPropertyDescriptor;
	}

	var objectDefineProperty = {};

	var v8PrototypeDefineBug;
	var hasRequiredV8PrototypeDefineBug;

	function requireV8PrototypeDefineBug () {
		if (hasRequiredV8PrototypeDefineBug) return v8PrototypeDefineBug;
		hasRequiredV8PrototypeDefineBug = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();

		// V8 ~ Chrome 36-
		// https://issues.chromium.org/issues/41480541
		v8PrototypeDefineBug = DESCRIPTORS && fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty(function () { /* empty */ }, 'prototype', {
		    value: 42,
		    writable: false
		  }).prototype !== 42;
		});
		return v8PrototypeDefineBug;
	}

	var anObject;
	var hasRequiredAnObject;

	function requireAnObject () {
		if (hasRequiredAnObject) return anObject;
		hasRequiredAnObject = 1;
		var isObject = requireIsObject();

		var $String = String;
		var $TypeError = TypeError;

		// `Assert: Type(argument) is Object`
		anObject = function (argument) {
		  if (isObject(argument)) return argument;
		  throw new $TypeError($String(argument) + ' is not an object');
		};
		return anObject;
	}

	var hasRequiredObjectDefineProperty;

	function requireObjectDefineProperty () {
		if (hasRequiredObjectDefineProperty) return objectDefineProperty;
		hasRequiredObjectDefineProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var IE8_DOM_DEFINE = requireIe8DomDefine();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var anObject = requireAnObject();
		var toPropertyKey = requireToPropertyKey();

		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var $defineProperty = Object.defineProperty;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		var ENUMERABLE = 'enumerable';
		var CONFIGURABLE = 'configurable';
		var WRITABLE = 'writable';

		// `Object.defineProperty` method
		// https://tc39.es/ecma262/#sec-object.defineproperty
		objectDefineProperty.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
		  anObject(O);
		  P = toPropertyKey(P);
		  anObject(Attributes);
		  if (typeof O === 'function' && P === 'prototype' && 'value' in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
		    var current = $getOwnPropertyDescriptor(O, P);
		    if (current && current[WRITABLE]) {
		      O[P] = Attributes.value;
		      Attributes = {
		        configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
		        enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
		        writable: false
		      };
		    }
		  } return $defineProperty(O, P, Attributes);
		} : $defineProperty : function defineProperty(O, P, Attributes) {
		  anObject(O);
		  P = toPropertyKey(P);
		  anObject(Attributes);
		  if (IE8_DOM_DEFINE) try {
		    return $defineProperty(O, P, Attributes);
		  } catch (error) { /* empty */ }
		  if ('get' in Attributes || 'set' in Attributes) throw new $TypeError('Accessors not supported');
		  if ('value' in Attributes) O[P] = Attributes.value;
		  return O;
		};
		return objectDefineProperty;
	}

	var createNonEnumerableProperty;
	var hasRequiredCreateNonEnumerableProperty;

	function requireCreateNonEnumerableProperty () {
		if (hasRequiredCreateNonEnumerableProperty) return createNonEnumerableProperty;
		hasRequiredCreateNonEnumerableProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();

		createNonEnumerableProperty = DESCRIPTORS ? function (object, key, value) {
		  return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
		} : function (object, key, value) {
		  object[key] = value;
		  return object;
		};
		return createNonEnumerableProperty;
	}

	var makeBuiltIn = {exports: {}};

	var functionName;
	var hasRequiredFunctionName;

	function requireFunctionName () {
		if (hasRequiredFunctionName) return functionName;
		hasRequiredFunctionName = 1;
		var DESCRIPTORS = requireDescriptors();
		var hasOwn = requireHasOwnProperty();

		var FunctionPrototype = Function.prototype;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;

		var EXISTS = hasOwn(FunctionPrototype, 'name');
		// additional protection from minified / mangled / dropped function names
		var PROPER = EXISTS && function something() { /* empty */ }.name === 'something';
		var CONFIGURABLE = EXISTS && (!DESCRIPTORS || (DESCRIPTORS && getDescriptor(FunctionPrototype, 'name').configurable));

		functionName = {
		  EXISTS: EXISTS,
		  PROPER: PROPER,
		  CONFIGURABLE: CONFIGURABLE
		};
		return functionName;
	}

	var inspectSource;
	var hasRequiredInspectSource;

	function requireInspectSource () {
		if (hasRequiredInspectSource) return inspectSource;
		hasRequiredInspectSource = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var isCallable = requireIsCallable();
		var store = requireSharedStore();

		var functionToString = uncurryThis(Function.toString);

		// this helper broken in `core-js@3.4.1-3.4.4`, so we can't use `shared` helper
		if (!isCallable(store.inspectSource)) {
		  store.inspectSource = function (it) {
		    return functionToString(it);
		  };
		}

		inspectSource = store.inspectSource;
		return inspectSource;
	}

	var weakMapBasicDetection;
	var hasRequiredWeakMapBasicDetection;

	function requireWeakMapBasicDetection () {
		if (hasRequiredWeakMapBasicDetection) return weakMapBasicDetection;
		hasRequiredWeakMapBasicDetection = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();

		var WeakMap = globalThis.WeakMap;

		weakMapBasicDetection = isCallable(WeakMap) && /native code/.test(String(WeakMap));
		return weakMapBasicDetection;
	}

	var sharedKey;
	var hasRequiredSharedKey;

	function requireSharedKey () {
		if (hasRequiredSharedKey) return sharedKey;
		hasRequiredSharedKey = 1;
		var shared = requireShared();
		var uid = requireUid();

		var keys = shared('keys');

		sharedKey = function (key) {
		  return keys[key] || (keys[key] = uid(key));
		};
		return sharedKey;
	}

	var hiddenKeys;
	var hasRequiredHiddenKeys;

	function requireHiddenKeys () {
		if (hasRequiredHiddenKeys) return hiddenKeys;
		hasRequiredHiddenKeys = 1;
		// TODO: Remove the fallback in `core-js@4`
		hiddenKeys = Object.create ? Object.create(null) : {};
		return hiddenKeys;
	}

	var internalState;
	var hasRequiredInternalState;

	function requireInternalState () {
		if (hasRequiredInternalState) return internalState;
		hasRequiredInternalState = 1;
		var NATIVE_WEAK_MAP = requireWeakMapBasicDetection();
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var hasOwn = requireHasOwnProperty();
		var shared = requireSharedStore();
		var sharedKey = requireSharedKey();
		var hiddenKeys = requireHiddenKeys();

		var OBJECT_ALREADY_INITIALIZED = 'Object already initialized';
		var TypeError = globalThis.TypeError;
		var WeakMap = globalThis.WeakMap;
		var set, get, has;

		var enforce = function (it) {
		  return has(it) ? get(it) : set(it, {});
		};

		var getterFor = function (TYPE) {
		  return function (it) {
		    var state;
		    if (!isObject(it) || (state = get(it)).type !== TYPE) {
		      throw new TypeError('Incompatible receiver, ' + TYPE + ' required');
		    } return state;
		  };
		};

		if (NATIVE_WEAK_MAP || shared.state) {
		  var store = shared.state || (shared.state = new WeakMap());
		  /* eslint-disable no-self-assign -- prototype methods protection */
		  store.get = store.get;
		  store.has = store.has;
		  store.set = store.set;
		  /* eslint-enable no-self-assign -- prototype methods protection */
		  set = function (it, metadata) {
		    if (store.has(it)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
		    metadata.facade = it;
		    store.set(it, metadata);
		    return metadata;
		  };
		  get = function (it) {
		    return store.get(it) || {};
		  };
		  has = function (it) {
		    return store.has(it);
		  };
		} else {
		  var STATE = sharedKey('state');
		  hiddenKeys[STATE] = true;
		  set = function (it, metadata) {
		    if (hasOwn(it, STATE)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
		    metadata.facade = it;
		    createNonEnumerableProperty(it, STATE, metadata);
		    return metadata;
		  };
		  get = function (it) {
		    return hasOwn(it, STATE) ? it[STATE] : {};
		  };
		  has = function (it) {
		    return hasOwn(it, STATE);
		  };
		}

		internalState = {
		  set: set,
		  get: get,
		  has: has,
		  enforce: enforce,
		  getterFor: getterFor
		};
		return internalState;
	}

	var hasRequiredMakeBuiltIn;

	function requireMakeBuiltIn () {
		if (hasRequiredMakeBuiltIn) return makeBuiltIn.exports;
		hasRequiredMakeBuiltIn = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var DESCRIPTORS = requireDescriptors();
		var CONFIGURABLE_FUNCTION_NAME = requireFunctionName().CONFIGURABLE;
		var inspectSource = requireInspectSource();
		var InternalStateModule = requireInternalState();

		var enforceInternalState = InternalStateModule.enforce;
		var getInternalState = InternalStateModule.get;
		var $String = String;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;
		var stringSlice = uncurryThis(''.slice);
		var replace = uncurryThis(''.replace);
		var join = uncurryThis([].join);

		var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
		  return defineProperty(function () { /* empty */ }, 'length', { value: 8 }).length !== 8;
		});

		var TEMPLATE = String(String).split('String');

		var makeBuiltIn$1 = makeBuiltIn.exports = function (value, name, options) {
		  if (stringSlice($String(name), 0, 7) === 'Symbol(') {
		    name = '[' + replace($String(name), /^Symbol\(([^)]*)\).*$/, '$1') + ']';
		  }
		  if (options && options.getter) name = 'get ' + name;
		  if (options && options.setter) name = 'set ' + name;
		  if (!hasOwn(value, 'name') || (CONFIGURABLE_FUNCTION_NAME && value.name !== name)) {
		    if (DESCRIPTORS) defineProperty(value, 'name', { value: name, configurable: true });
		    else value.name = name;
		  }
		  if (CONFIGURABLE_LENGTH && options && hasOwn(options, 'arity') && value.length !== options.arity) {
		    defineProperty(value, 'length', { value: options.arity });
		  }
		  try {
		    if (options && hasOwn(options, 'constructor') && options.constructor) {
		      if (DESCRIPTORS) defineProperty(value, 'prototype', { writable: false });
		    // in V8 ~ Chrome 53, prototypes of some methods, like `Array.prototype.values`, are non-writable
		    } else if (value.prototype) value.prototype = undefined;
		  } catch (error) { /* empty */ }
		  var state = enforceInternalState(value);
		  if (!hasOwn(state, 'source')) {
		    state.source = join(TEMPLATE, typeof name == 'string' ? name : '');
		  } return value;
		};

		// add fake Function#toString for correct work wrapped methods / constructors with methods like LoDash isNative
		// eslint-disable-next-line no-extend-native -- required
		Function.prototype.toString = makeBuiltIn$1(function toString() {
		  return isCallable(this) && getInternalState(this).source || inspectSource(this);
		}, 'toString');
		return makeBuiltIn.exports;
	}

	var defineBuiltIn;
	var hasRequiredDefineBuiltIn;

	function requireDefineBuiltIn () {
		if (hasRequiredDefineBuiltIn) return defineBuiltIn;
		hasRequiredDefineBuiltIn = 1;
		var isCallable = requireIsCallable();
		var definePropertyModule = requireObjectDefineProperty();
		var makeBuiltIn = requireMakeBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();

		defineBuiltIn = function (O, key, value, options) {
		  if (!options) options = {};
		  var simple = options.enumerable;
		  var name = options.name !== undefined ? options.name : key;
		  if (isCallable(value)) makeBuiltIn(value, name, options);
		  if (options.global) {
		    if (simple) O[key] = value;
		    else defineGlobalProperty(key, value);
		  } else {
		    try {
		      if (options.unsafe) {
		        if (O[key]) simple = true;
		      // In IE8- assigning to an existing built-in preserves its non-enumerability.
		      // In V8 `delete` switches built-ins to the slow dictionary mode.
		      } else if (simple) delete O[key];
		    } catch (error) { /* empty */ }
		    if (simple) O[key] = value;
		    else definePropertyModule.f(O, key, {
		      value: value,
		      enumerable: false,
		      configurable: !options.nonConfigurable,
		      writable: !options.nonWritable
		    });
		  } return O;
		};
		return defineBuiltIn;
	}

	var v8NamesOrderBug;
	var hasRequiredV8NamesOrderBug;

	function requireV8NamesOrderBug () {
		if (hasRequiredV8NamesOrderBug) return v8NamesOrderBug;
		hasRequiredV8NamesOrderBug = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();

		// `Object.getOwnPropertyNames` in V8 < 4.9 (Chrome < 49, Node < 6) returns dictionary keys in hash table order.
		v8NamesOrderBug = DESCRIPTORS && fails(function () {
		  var object = { _: 0 };
		  var keys = 'qwertyuiopasdfghjklz';
		  var index = 0;
		  while (index < keys.length) object[keys.charAt(index)] = index++;
		  delete object._;
		  // eslint-disable-next-line es/no-object-getownpropertynames -- required for testing
		  return Object.getOwnPropertyNames(object).join('') !== keys;
		});
		return v8NamesOrderBug;
	}

	var objectGetOwnPropertyNames = {};

	var arrayHasIndex;
	var hasRequiredArrayHasIndex;

	function requireArrayHasIndex () {
		if (hasRequiredArrayHasIndex) return arrayHasIndex;
		hasRequiredArrayHasIndex = 1;
		var $String = String;

		// V8 3.31 - 4.6 (Chrome 41-46, io.js 1-3, Node 4-5) skips inherited indices
		// beyond the length of a packed array when the key is a number.
		// Introduced by the splice optimization in https://issues.chromium.org/42207024#comment5
		// Removed from `in` in V8 4.7 by https://github.com/v8/v8/commit/3dc9b122fa9f7d551e05f5b9d7415bcfdcac92db
		// V8 fixed the same check in its array methods separately in https://github.com/v8/v8/commit/01d228f3cd0125250bb94f1330f9c697568a4768
		var NEEDS_STRING = true;
		try {
		  var array = [];
		  var prototype = { 0: 1 };
		  // eslint-disable-next-line es/no-object-setprototypeof -- detection
		  var setPrototypeOf = Object.setPrototypeOf;
		  if (setPrototypeOf) setPrototypeOf(array, prototype);
		  // eslint-disable-next-line no-proto -- fallback for engines without Object.setPrototypeOf
		  else array.__proto__ = prototype;
		  // With both setters missing, the literal still inherits in V8. IE <= 10 treats __proto__ as an own key.
		  NEEDS_STRING = '0' in array ? !(0 in array) : '0' in { __proto__: prototype };
		} catch (error) { /* empty */ }

		arrayHasIndex = function (object, index) {
		  return (NEEDS_STRING ? $String(index) : index) in object;
		};
		return arrayHasIndex;
	}

	var mathTrunc;
	var hasRequiredMathTrunc;

	function requireMathTrunc () {
		if (hasRequiredMathTrunc) return mathTrunc;
		hasRequiredMathTrunc = 1;
		var ceil = Math.ceil;
		var floor = Math.floor;

		// `Math.trunc` method
		// https://tc39.es/ecma262/#sec-math.trunc
		// eslint-disable-next-line es/no-math-trunc -- safe
		mathTrunc = Math.trunc || function trunc(x) {
		  var n = +x;
		  return (n > 0 ? floor : ceil)(n);
		};
		return mathTrunc;
	}

	var toIntegerOrInfinity;
	var hasRequiredToIntegerOrInfinity;

	function requireToIntegerOrInfinity () {
		if (hasRequiredToIntegerOrInfinity) return toIntegerOrInfinity;
		hasRequiredToIntegerOrInfinity = 1;
		var trunc = requireMathTrunc();

		// `ToIntegerOrInfinity` abstract operation
		// https://tc39.es/ecma262/#sec-tointegerorinfinity
		toIntegerOrInfinity = function (argument) {
		  var number = +argument;
		  // eslint-disable-next-line no-self-compare -- NaN check
		  return number !== number || number === 0 ? 0 : trunc(number);
		};
		return toIntegerOrInfinity;
	}

	var toAbsoluteIndex;
	var hasRequiredToAbsoluteIndex;

	function requireToAbsoluteIndex () {
		if (hasRequiredToAbsoluteIndex) return toAbsoluteIndex;
		hasRequiredToAbsoluteIndex = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();

		var max = Math.max;
		var min = Math.min;

		// Helper for a popular repeating case of the spec:
		// Let integer be ? ToInteger(index).
		// If integer < 0, let result be max((length + integer), 0); else let result be min(integer, length).
		toAbsoluteIndex = function (index, length) {
		  var integer = toIntegerOrInfinity(index);
		  return integer < 0 ? max(integer + length, 0) : min(integer, length);
		};
		return toAbsoluteIndex;
	}

	var toLength;
	var hasRequiredToLength;

	function requireToLength () {
		if (hasRequiredToLength) return toLength;
		hasRequiredToLength = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();

		var min = Math.min;

		// `ToLength` abstract operation
		// https://tc39.es/ecma262/#sec-tolength
		toLength = function (argument) {
		  var len = toIntegerOrInfinity(argument);
		  return len > 0 ? min(len, 0x1FFFFFFFFFFFFF) : 0; // 2 ** 53 - 1 == 9007199254740991
		};
		return toLength;
	}

	var lengthOfArrayLike;
	var hasRequiredLengthOfArrayLike;

	function requireLengthOfArrayLike () {
		if (hasRequiredLengthOfArrayLike) return lengthOfArrayLike;
		hasRequiredLengthOfArrayLike = 1;
		var toLength = requireToLength();

		// `LengthOfArrayLike` abstract operation
		// https://tc39.es/ecma262/#sec-lengthofarraylike
		lengthOfArrayLike = function (obj) {
		  return toLength(obj.length);
		};
		return lengthOfArrayLike;
	}

	var arrayIncludes;
	var hasRequiredArrayIncludes;

	function requireArrayIncludes () {
		if (hasRequiredArrayIncludes) return arrayIncludes;
		hasRequiredArrayIncludes = 1;
		var hasIndex = requireArrayHasIndex();
		var toIndexedObject = requireToIndexedObject();
		var toAbsoluteIndex = requireToAbsoluteIndex();
		var lengthOfArrayLike = requireLengthOfArrayLike();

		// `Array.prototype.{ indexOf, includes }` methods implementation
		var createMethod = function (IS_INCLUDES) {
		  return function ($this, el, fromIndex) {
		    var O = toIndexedObject($this);
		    var length = lengthOfArrayLike(O);
		    if (length === 0) return !IS_INCLUDES && -1;
		    var index = toAbsoluteIndex(fromIndex, length);
		    var value;
		    // Array#includes uses SameValueZero equality algorithm
		    // eslint-disable-next-line no-self-compare -- NaN check
		    if (IS_INCLUDES && el !== el) while (length > index) {
		      value = O[index++];
		      // eslint-disable-next-line no-self-compare -- NaN check
		      if (value !== value) return true;
		    // Array#indexOf ignores holes, Array#includes - not
		    } else for (;length > index; index++) {
		      if ((IS_INCLUDES || hasIndex(O, index)) && O[index] === el) return IS_INCLUDES || index || 0;
		    } return !IS_INCLUDES && -1;
		  };
		};

		arrayIncludes = {
		  // `Array.prototype.includes` method
		  // https://tc39.es/ecma262/#sec-array.prototype.includes
		  includes: createMethod(true),
		  // `Array.prototype.indexOf` method
		  // https://tc39.es/ecma262/#sec-array.prototype.indexof
		  indexOf: createMethod(false)
		};
		return arrayIncludes;
	}

	var objectKeysInternal;
	var hasRequiredObjectKeysInternal;

	function requireObjectKeysInternal () {
		if (hasRequiredObjectKeysInternal) return objectKeysInternal;
		hasRequiredObjectKeysInternal = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var toIndexedObject = requireToIndexedObject();
		var indexOf = requireArrayIncludes().indexOf;
		var hiddenKeys = requireHiddenKeys();

		var push = uncurryThis([].push);

		objectKeysInternal = function (object, names) {
		  var O = toIndexedObject(object);
		  var i = 0;
		  var result = [];
		  var key;
		  for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
		  // Don't enum bug & hidden keys
		  while (names.length > i) if (hasOwn(O, key = names[i++])) {
		    ~indexOf(result, key) || push(result, key);
		  }
		  return result;
		};
		return objectKeysInternal;
	}

	var enumBugKeys;
	var hasRequiredEnumBugKeys;

	function requireEnumBugKeys () {
		if (hasRequiredEnumBugKeys) return enumBugKeys;
		hasRequiredEnumBugKeys = 1;
		// IE8- don't enum bug keys
		enumBugKeys = [
		  'constructor',
		  'hasOwnProperty',
		  'isPrototypeOf',
		  'propertyIsEnumerable',
		  'toLocaleString',
		  'toString',
		  'valueOf'
		];
		return enumBugKeys;
	}

	var hasRequiredObjectGetOwnPropertyNames;

	function requireObjectGetOwnPropertyNames () {
		if (hasRequiredObjectGetOwnPropertyNames) return objectGetOwnPropertyNames;
		hasRequiredObjectGetOwnPropertyNames = 1;
		var fails = requireFails();
		var getBuiltIn = requireGetBuiltIn();
		var toIndexedObject = requireToIndexedObject();
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();

		// eslint-disable-next-line es/no-object-getownpropertynames -- safe
		var nativeGetOwnPropertyNames = Object.getOwnPropertyNames;
		var ownKeys = getBuiltIn('Reflect', 'ownKeys');
		var Proxy = getBuiltIn('Proxy');
		var iterator = Proxy && getBuiltIn('Symbol', 'iterator');
		var hiddenKeys = enumBugKeys.concat('length', 'prototype');

		// Rhino throws if a proxy's ownKeys trap reports a symbol.
		var PROXY_SYMBOL_BUG = ownKeys && typeof iterator == 'symbol' && !fails(function () {
		  var proxy = new Proxy({}, { ownKeys: function () { return [iterator]; } });
		  return !fails(function () { return nativeGetOwnPropertyNames(proxy).length; }) || ownKeys(proxy)[0] !== iterator;
		});

		// `Object.getOwnPropertyNames` method
		// https://tc39.es/ecma262/#sec-object.getownpropertynames
		objectGetOwnPropertyNames.f = PROXY_SYMBOL_BUG ? function getOwnPropertyNames(O) {
		  var keys = ownKeys(toIndexedObject(O));
		  var length = 0;
		  for (var i = 0; i < keys.length; i++) {
		    if (typeof keys[i] == 'string') keys[length++] = keys[i];
		  }
		  keys.length = length;
		  return keys;
		} : nativeGetOwnPropertyNames || function getOwnPropertyNames(O) {
		  return internalObjectKeys(O, hiddenKeys);
		};
		return objectGetOwnPropertyNames;
	}

	var objectGetOwnPropertySymbols = {};

	var hasRequiredObjectGetOwnPropertySymbols;

	function requireObjectGetOwnPropertySymbols () {
		if (hasRequiredObjectGetOwnPropertySymbols) return objectGetOwnPropertySymbols;
		hasRequiredObjectGetOwnPropertySymbols = 1;
		// eslint-disable-next-line es/no-object-getownpropertysymbols -- safe
		objectGetOwnPropertySymbols.f = Object.getOwnPropertySymbols;
		return objectGetOwnPropertySymbols;
	}

	var ownKeys;
	var hasRequiredOwnKeys;

	function requireOwnKeys () {
		if (hasRequiredOwnKeys) return ownKeys;
		hasRequiredOwnKeys = 1;
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var V8_NAMES_ORDER_BUG = requireV8NamesOrderBug();
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var anObject = requireAnObject();

		var result = globalThis.Reflect && globalThis.Reflect.ownKeys;

		if (!result) {
		  var $String = String;
		  var concat = uncurryThis([].concat);
		  // eslint-disable-next-line es/no-object-keys -- safe
		  var nativeObjectKeys = Object.keys;
		  // eslint-disable-next-line es/no-object-create -- safe
		  var nativeObjectCreate = Object.create;

		  // True when `names` already matches `Object.keys` order (or has <= 1 non-index key) without migrating `it`.
		  var hasOrderedNames = function (it, names) {
		    var length = names.length;
		    if (length < 2) return true;
		    var key = names[length - 2];
		    var number = key >>> 0;
		    if ($String(number) === key && number !== 0xFFFFFFFF) return true;
		    var keys = nativeObjectKeys(it);
		    if (keys.length !== length) return false;
		    for (var index = 0; index < length; index++) {
		      if (names[index] !== keys[index]) return false;
		    }
		    return true;
		  };

		  // all object keys, includes non-enumerable and symbols
		  result = function ownKeys(it) {
		    anObject(it);
		    var names = getOwnPropertyNamesModule.f(it);
		    var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
		    var symbols = getOwnPropertySymbols ? getOwnPropertySymbols(it) : null;
		    if (V8_NAMES_ORDER_BUG && it !== globalThis) {
		      var namesOrdered = hasOrderedNames(it, names);
		      var symbolsUnordered = symbols && symbols.length > 1;
		      if (!namesOrdered || symbolsUnordered) {
		        // Using `it` as a prototype triggers V8 `MigrateSlowToFast`, restoring exact creation order
		        // for strings, non-enumerables, and symbols up to V8's fast-property limit (~1022 properties).
		        nativeObjectCreate(it);
		        if (!namesOrdered) names = getOwnPropertyNamesModule.f(it);
		        if (symbolsUnordered) symbols = getOwnPropertySymbols(it);
		      }
		    }
		    return symbols && symbols.length ? concat(names, symbols) : names;
		  };
		}

		ownKeys = result;
		return ownKeys;
	}

	var copyConstructorProperties;
	var hasRequiredCopyConstructorProperties;

	function requireCopyConstructorProperties () {
		if (hasRequiredCopyConstructorProperties) return copyConstructorProperties;
		hasRequiredCopyConstructorProperties = 1;
		var hasOwn = requireHasOwnProperty();
		var ownKeys = requireOwnKeys();
		var getOwnPropertyDescriptorModule = requireObjectGetOwnPropertyDescriptor();
		var definePropertyModule = requireObjectDefineProperty();

		copyConstructorProperties = function (target, source, exceptions) {
		  var keys = ownKeys(source);
		  var defineProperty = definePropertyModule.f;
		  var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
		  for (var i = 0; i < keys.length; i++) {
		    var key = keys[i];
		    if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
		      defineProperty(target, key, getOwnPropertyDescriptor(source, key));
		    }
		  }
		};
		return copyConstructorProperties;
	}

	var isForced_1;
	var hasRequiredIsForced;

	function requireIsForced () {
		if (hasRequiredIsForced) return isForced_1;
		hasRequiredIsForced = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();

		var replacement = /#|\.prototype\./;

		var isForced = function (feature, detection) {
		  var value = data[normalize(feature)];
		  return value === POLYFILL ? true
		    : value === NATIVE ? false
		    : isCallable(detection) ? fails(detection)
		    : !!detection;
		};

		var normalize = isForced.normalize = function (string) {
		  return String(string).replace(replacement, '.').toLowerCase();
		};

		var data = isForced.data = {};
		var NATIVE = isForced.NATIVE = 'N';
		var POLYFILL = isForced.POLYFILL = 'P';

		isForced_1 = isForced;
		return isForced_1;
	}

	var _export;
	var hasRequired_export;

	function require_export () {
		if (hasRequired_export) return _export;
		hasRequired_export = 1;
		var globalThis = requireGlobalThis();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();
		var copyConstructorProperties = requireCopyConstructorProperties();
		var isForced = requireIsForced();
		var isObject = requireIsObject();

		/*
		  options.target          - name of the target object
		  options.global          - target is the global object
		  options.stat            - export as static methods of target
		  options.proto           - export as prototype methods of target
		  options.real            - real prototype method for the `pure` version
		  options.forced          - export even if the native feature is available
		  options.bind            - bind methods to the target, required for the `pure` version
		  options.wrap            - wrap constructors to preventing global pollution, required for the `pure` version
		  options.constructor     - the export is a constructor with a non-writable .prototype, otherwise .prototype is set to undefined
		  options.unsafe          - use the simple assignment of property instead of defineProperty
		  options.sham            - add a flag to not completely full polyfills
		  options.enumerable      - export as enumerable property
		  options.nonConfigurable - export as non-configurable property
		  options.nonWritable     - export as non-writable property
		  options.dontCallGetSet  - prevent calling a getter on target
		  options.name            - the .name of the function if it does not match the key
		  options.arity           - the .length of the function if it does not match its parameters
		*/
		_export = function (options, source) {
		  var TARGET = options.target;
		  var GLOBAL = options.global;
		  var STATIC = options.stat;
		  var FORCED, target, key, targetProperty, sourceProperty, descriptor;
		  if (GLOBAL) {
		    target = globalThis;
		  } else if (STATIC) {
		    target = globalThis[TARGET] || defineGlobalProperty(TARGET, {});
		  } else {
		    target = globalThis[TARGET] && globalThis[TARGET].prototype;
		  }
		  if (target) for (key in source) {
		    sourceProperty = source[key];
		    if (options.dontCallGetSet) {
		      descriptor = getOwnPropertyDescriptor(target, key);
		      targetProperty = descriptor && descriptor.value;
		    } else targetProperty = target[key];
		    FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? '.' : '#') + key, options.forced);
		    // contained in target
		    if (!FORCED && targetProperty !== undefined) {
		      if (typeof sourceProperty == typeof targetProperty) continue;
		      if (isObject(sourceProperty) && isObject(targetProperty)) copyConstructorProperties(sourceProperty, targetProperty);
		    }
		    // add a flag to not completely full polyfills
		    if (options.sham || (targetProperty && targetProperty.sham)) {
		      createNonEnumerableProperty(sourceProperty, 'sham', true);
		    }
		    defineBuiltIn(target, key, sourceProperty, options);
		  }
		};
		return _export;
	}

	var objectDefineProperties = {};

	var objectKeys;
	var hasRequiredObjectKeys;

	function requireObjectKeys () {
		if (hasRequiredObjectKeys) return objectKeys;
		hasRequiredObjectKeys = 1;
		var DESCRIPTORS = requireDescriptors();
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();

		// `Object.keys` method
		// https://tc39.es/ecma262/#sec-object.keys
		// Without descriptors, hidden metadata keys are enumerable, so do not reuse a pre-existing
		// `Object.keys` (for example from another `core-js` copy or a third-party shim) that cannot hide ours.
		// eslint-disable-next-line es/no-object-keys -- safe
		objectKeys = (DESCRIPTORS && Object.keys) || function keys(O) {
		  return internalObjectKeys(O, enumBugKeys);
		};
		return objectKeys;
	}

	var hasRequiredObjectDefineProperties;

	function requireObjectDefineProperties () {
		if (hasRequiredObjectDefineProperties) return objectDefineProperties;
		hasRequiredObjectDefineProperties = 1;
		var DESCRIPTORS = requireDescriptors();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var definePropertyModule = requireObjectDefineProperty();
		var anObject = requireAnObject();
		var toIndexedObject = requireToIndexedObject();
		var objectKeys = requireObjectKeys();

		// `Object.defineProperties` method
		// https://tc39.es/ecma262/#sec-object.defineproperties
		// eslint-disable-next-line es/no-object-defineproperties -- safe
		objectDefineProperties.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
		  anObject(O);
		  var props = toIndexedObject(Properties);
		  var keys = objectKeys(Properties);
		  var length = keys.length;
		  var index = 0;
		  var key;
		  while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
		  return O;
		};
		return objectDefineProperties;
	}

	var html;
	var hasRequiredHtml;

	function requireHtml () {
		if (hasRequiredHtml) return html;
		hasRequiredHtml = 1;
		var getBuiltIn = requireGetBuiltIn();

		html = getBuiltIn('document', 'documentElement');
		return html;
	}

	var objectCreate;
	var hasRequiredObjectCreate;

	function requireObjectCreate () {
		if (hasRequiredObjectCreate) return objectCreate;
		hasRequiredObjectCreate = 1;
		/* global ActiveXObject -- old IE, WSH */
		var anObject = requireAnObject();
		var definePropertiesModule = requireObjectDefineProperties();
		var enumBugKeys = requireEnumBugKeys();
		var hiddenKeys = requireHiddenKeys();
		var html = requireHtml();
		var documentCreateElement = requireDocumentCreateElement();
		var sharedKey = requireSharedKey();

		var GT = '>';
		var LT = '<';
		var PROTOTYPE = 'prototype';
		var SCRIPT = 'script';
		var IE_PROTO = sharedKey('IE_PROTO');

		var EmptyConstructor = function () { /* empty */ };

		var scriptTag = function (content) {
		  return LT + SCRIPT + GT + content + LT + '/' + SCRIPT + GT;
		};

		// Create object with fake `null` prototype: use ActiveX Object with cleared prototype
		var NullProtoObjectViaActiveX = function (activeXDocument) {
		  activeXDocument.write(scriptTag(''));
		  activeXDocument.close();
		  var temp = activeXDocument.parentWindow.Object;
		  // eslint-disable-next-line no-useless-assignment -- avoid memory leak
		  activeXDocument = null;
		  return temp;
		};

		// Create object with fake `null` prototype: use iframe Object with cleared prototype
		var NullProtoObjectViaIFrame = function () {
		  // Thrash, waste and sodomy: IE GC bug
		  var iframe = documentCreateElement('iframe');
		  var JS = 'java' + SCRIPT + ':';
		  var iframeDocument;
		  iframe.style.display = 'none';
		  html.appendChild(iframe);
		  // https://github.com/zloirock/core-js/issues/475
		  iframe.src = String(JS);
		  iframeDocument = iframe.contentWindow.document;
		  iframeDocument.open();
		  iframeDocument.write(scriptTag('document.F=Object'));
		  iframeDocument.close();
		  return iframeDocument.F;
		};

		// Check for document.domain and active x support
		// No need to use active x approach when document.domain is not set
		// see https://github.com/es-shims/es5-shim/issues/150
		// variation of https://github.com/es-shims/es5-shim/commit/4f738ac066346
		// avoid IE GC bug
		var activeXDocument;
		var NullProtoObject = function () {
		  try {
		    activeXDocument = new ActiveXObject('htmlfile');
		  } catch (error) { /* ignore */ }
		  NullProtoObject = typeof document == 'undefined' || document.domain && activeXDocument
		    ? NullProtoObjectViaActiveX(activeXDocument) // old IE, WSH
		    : NullProtoObjectViaIFrame();
		  var length = enumBugKeys.length;
		  while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
		  return NullProtoObject();
		};

		hiddenKeys[IE_PROTO] = true;

		// `Object.create` method
		// https://tc39.es/ecma262/#sec-object.create
		// eslint-disable-next-line es/no-object-create -- safe
		objectCreate = Object.create || function create(O, Properties) {
		  var result;
		  if (O !== null) {
		    EmptyConstructor[PROTOTYPE] = anObject(O);
		    result = new EmptyConstructor();
		    EmptyConstructor[PROTOTYPE] = null;
		    // add "__proto__" for Object.getPrototypeOf polyfill
		    result[IE_PROTO] = O;
		  } else result = NullProtoObject();
		  return Properties === undefined ? result : definePropertiesModule.f(result, Properties);
		};
		return objectCreate;
	}

	var addToUnscopables;
	var hasRequiredAddToUnscopables;

	function requireAddToUnscopables () {
		if (hasRequiredAddToUnscopables) return addToUnscopables;
		hasRequiredAddToUnscopables = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var create = requireObjectCreate();
		var defineProperty = requireObjectDefineProperty().f;

		var UNSCOPABLES = wellKnownSymbol('unscopables');
		var ArrayPrototype = Array.prototype;

		var UNSCOPABLE = {
		  configurable: true,
		  enumerable: true,
		  writable: true,
		  value: true
		};

		// Array.prototype[@@unscopables]
		// https://tc39.es/ecma262/#sec-array.prototype-%symbol.unscopables%
		if (ArrayPrototype[UNSCOPABLES] === undefined) {
		  defineProperty(ArrayPrototype, UNSCOPABLES, {
		    configurable: true,
		    value: create(null)
		  });
		}

		// add a key to Array.prototype[@@unscopables]
		// defineProperty keeps it in V8 fast properties mode across repeated keyed writes
		addToUnscopables = function (key) {
		  defineProperty(ArrayPrototype[UNSCOPABLES], key, UNSCOPABLE);
		};
		return addToUnscopables;
	}

	var hasRequiredEs_array_includes;

	function requireEs_array_includes () {
		if (hasRequiredEs_array_includes) return es_array_includes;
		hasRequiredEs_array_includes = 1;
		var $ = require_export();
		var $includes = requireArrayIncludes().includes;
		var fails = requireFails();
		var addToUnscopables = requireAddToUnscopables();

		var FORCED = fails(function () {
		  // FF99-101 bug
		  // eslint-disable-next-line no-useless-call -- keep SWC from rewriting `Array(1)` to `[,]`, which hides the Firefox bug
		  return !Array.call(null, 1).includes()
		    // Safari 26.4- bug
		    // eslint-disable-next-line no-sparse-arrays, es/no-array-prototype-includes -- detection
		    || [, 1].includes(undefined, 1)
		    // Third-party shims (e.g. `array-includes`) convert `fromIndex` on an empty array
		    // eslint-disable-next-line no-throw-literal, es/no-array-prototype-includes, unicorn/no-unnecessary-boolean-comparison -- expect false
		    || [].includes(0, { valueOf: function () { throw 1; } }) !== false;
		});

		// `Array.prototype.includes` method
		// https://tc39.es/ecma262/#sec-array.prototype.includes
		$({ target: 'Array', proto: true, forced: FORCED }, {
		  includes: function includes(el /* , fromIndex = 0 */) {
		    return $includes(this, el, arguments.length > 1 ? arguments[1] : undefined);
		  }
		});

		// https://tc39.es/ecma262/#sec-array.prototype-%symbol.unscopables%
		addToUnscopables('includes');
		return es_array_includes;
	}

	requireEs_array_includes();

	var es_array_push = {};

	var isArray;
	var hasRequiredIsArray;

	function requireIsArray () {
		if (hasRequiredIsArray) return isArray;
		hasRequiredIsArray = 1;
		var classof = requireClassofRaw();

		// `IsArray` abstract operation
		// https://tc39.es/ecma262/#sec-isarray
		// eslint-disable-next-line es/no-array-isarray -- safe
		isArray = Array.isArray || function isArray(argument) {
		  return classof(argument) === 'Array';
		};
		return isArray;
	}

	var arraySetLength;
	var hasRequiredArraySetLength;

	function requireArraySetLength () {
		if (hasRequiredArraySetLength) return arraySetLength;
		hasRequiredArraySetLength = 1;
		var DESCRIPTORS = requireDescriptors();
		var isArray = requireIsArray();

		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Safari < 13 does not throw an error in this case
		var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
		  // makes no sense without proper strict mode support
		  if (this !== undefined) return true;
		  try {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty([], 'length', { writable: false }).length = 1;
		  } catch (error) {
		    return error instanceof TypeError;
		  }
		}();

		arraySetLength = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
		  if (isArray(O) && !getOwnPropertyDescriptor(O, 'length').writable) {
		    throw new $TypeError('Cannot set read only .length');
		  } return O.length = length;
		} : function (O, length) {
		  return O.length = length;
		};
		return arraySetLength;
	}

	var doesNotExceedSafeInteger;
	var hasRequiredDoesNotExceedSafeInteger;

	function requireDoesNotExceedSafeInteger () {
		if (hasRequiredDoesNotExceedSafeInteger) return doesNotExceedSafeInteger;
		hasRequiredDoesNotExceedSafeInteger = 1;
		var $TypeError = TypeError;
		var MAX_SAFE_INTEGER = 0x1FFFFFFFFFFFFF; // 2 ** 53 - 1 == 9007199254740991

		doesNotExceedSafeInteger = function (it) {
		  if (it > MAX_SAFE_INTEGER) throw new $TypeError('Maximum allowed index exceeded');
		  return it;
		};
		return doesNotExceedSafeInteger;
	}

	var hasRequiredEs_array_push;

	function requireEs_array_push () {
		if (hasRequiredEs_array_push) return es_array_push;
		hasRequiredEs_array_push = 1;
		var $ = require_export();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var setArrayLength = requireArraySetLength();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var fails = requireFails();

		// V8 ~ Chrome < 48, FF < 55, IE and Rhino 1.7.13
		var INCORRECT_TO_LENGTH = fails(function () {
		  return [].push.call({ length: 0x100000000 }, 1) !== 4294967297;
		});

		// V8 <= 121, Safari 14.1 - 15.x and Rhino; FF < 23 throws InternalError
		// https://issues.chromium.org/issues/42202623
		// https://github.com/mozilla/rhino/issues/2591
		var properErrorOnNonWritableLength = function () {
		  try {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty([], 'length', { writable: false }).push();
		  } catch (error) {
		    return error instanceof TypeError;
		  }
		};

		var FORCED = INCORRECT_TO_LENGTH || !properErrorOnNonWritableLength();

		// `Array.prototype.push` method
		// https://tc39.es/ecma262/#sec-array.prototype.push
		$({ target: 'Array', proto: true, arity: 1, forced: FORCED }, {
		  // eslint-disable-next-line no-unused-vars -- required for `.length`
		  push: function push(item) {
		    var O = toObject(this);
		    var len = lengthOfArrayLike(O);
		    var argCount = arguments.length;
		    doesNotExceedSafeInteger(len + argCount);
		    for (var i = 0; i < argCount; i++) {
		      O[len] = arguments[i];
		      len++;
		    }
		    setArrayLength(O, len);
		    return len;
		  }
		});
		return es_array_push;
	}

	requireEs_array_push();

	var es_array_splice = {};

	var functionApply;
	var hasRequiredFunctionApply;

	function requireFunctionApply () {
		if (hasRequiredFunctionApply) return functionApply;
		hasRequiredFunctionApply = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var FunctionPrototype = Function.prototype;
		var apply = FunctionPrototype.apply;
		var call = FunctionPrototype.call;

		// eslint-disable-next-line es/no-function-prototype-bind, es/no-reflect -- safe
		functionApply = typeof Reflect == 'object' && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
		  return call.apply(apply, arguments);
		});
		return functionApply;
	}

	var correctPrototypeGetter;
	var hasRequiredCorrectPrototypeGetter;

	function requireCorrectPrototypeGetter () {
		if (hasRequiredCorrectPrototypeGetter) return correctPrototypeGetter;
		hasRequiredCorrectPrototypeGetter = 1;
		var fails = requireFails();

		correctPrototypeGetter = !fails(function () {
		  var F = function () { /* empty */ };
		  F.prototype.constructor = null;
		  // eslint-disable-next-line es/no-object-getprototypeof -- required for testing
		  return Object.getPrototypeOf(new F()) !== F.prototype;
		});
		return correctPrototypeGetter;
	}

	var objectGetPrototypeOf;
	var hasRequiredObjectGetPrototypeOf;

	function requireObjectGetPrototypeOf () {
		if (hasRequiredObjectGetPrototypeOf) return objectGetPrototypeOf;
		hasRequiredObjectGetPrototypeOf = 1;
		var hasOwn = requireHasOwnProperty();
		var isCallable = requireIsCallable();
		var toObject = requireToObject();
		var sharedKey = requireSharedKey();
		var CORRECT_PROTOTYPE_GETTER = requireCorrectPrototypeGetter();

		var IE_PROTO = sharedKey('IE_PROTO');
		var $Object = Object;
		var ObjectPrototype = $Object.prototype;

		// `Object.getPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.getprototypeof
		// eslint-disable-next-line es/no-object-getprototypeof -- safe
		objectGetPrototypeOf = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
		  var object = toObject(O);
		  if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
		  var constructor = object.constructor;
		  if (isCallable(constructor) && object instanceof constructor) {
		    return constructor.prototype;
		  } return object instanceof $Object ? ObjectPrototype : null;
		};
		return objectGetPrototypeOf;
	}

	var toStringTagSupport;
	var hasRequiredToStringTagSupport;

	function requireToStringTagSupport () {
		if (hasRequiredToStringTagSupport) return toStringTagSupport;
		hasRequiredToStringTagSupport = 1;
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var test = {};
		// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		test[TO_STRING_TAG] = 'z';

		toStringTagSupport = String(test) === '[object z]';
		return toStringTagSupport;
	}

	var classof;
	var hasRequiredClassof;

	function requireClassof () {
		if (hasRequiredClassof) return classof;
		hasRequiredClassof = 1;
		var TO_STRING_TAG_SUPPORT = requireToStringTagSupport();
		var isCallable = requireIsCallable();
		var classofRaw = requireClassofRaw();
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var $Object = Object;

		// ES3 wrong here
		var CORRECT_ARGUMENTS = classofRaw(function () { return arguments; }()) === 'Arguments';

		// fallback for IE11 Script Access Denied error
		var tryGet = function (it, key) {
		  try {
		    return it[key];
		  } catch (error) { /* empty */ }
		};

		// getting tag from ES6+ `Object.prototype.toString`
		classof = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
		  var O, tag, result;
		  return it === undefined ? 'Undefined' : it === null ? 'Null'
		    // @@toStringTag case
		    : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == 'string' ? tag
		    // builtinTag case
		    : CORRECT_ARGUMENTS ? classofRaw(O)
		    // ES3 arguments fallback
		    : (result = classofRaw(O)) === 'Object' && isCallable(O.callee) ? 'Arguments' : result;
		};
		return classof;
	}

	var isConstructor;
	var hasRequiredIsConstructor;

	function requireIsConstructor () {
		if (hasRequiredIsConstructor) return isConstructor;
		hasRequiredIsConstructor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var classof = requireClassof();
		var getBuiltIn = requireGetBuiltIn();
		var inspectSource = requireInspectSource();

		var noop = function () { /* empty */ };
		var constructTarget = noop;
		var construct = getBuiltIn('Reflect', 'construct');
		var constructorRegExp = /^\s*(?:class|function)\b/;
		var exec = uncurryThis(constructorRegExp.exec);
		var INCORRECT_TO_STRING = !constructorRegExp.test(noop);

		var isConstructorModern = function isConstructor(argument) {
		  if (!isCallable(argument)) return false;
		  try {
		    construct(constructTarget, [], argument);
		    return true;
		  } catch (error) {
		    return false;
		  }
		};

		var isConstructorLegacy = function isConstructor(argument) {
		  if (!isCallable(argument)) return false;
		  switch (classof(argument)) {
		    case 'AsyncFunction':
		    case 'GeneratorFunction':
		    case 'AsyncGeneratorFunction': return false;
		  }
		  try {
		    // we can't check .prototype since constructors produced by .bind haven't it
		    // `Function#toString` throws on some built-it function in some legacy engines
		    // (for example, `DOMQuad` and similar in FF41-)
		    return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
		  } catch (error) {
		    return true;
		  }
		};

		isConstructorLegacy.sham = true;

		// `IsConstructor` abstract operation
		// https://tc39.es/ecma262/#sec-isconstructor
		isConstructor = !construct || fails(function () {
		  var called;
		  var Proxy = getBuiltIn('Proxy');
		  // a construct trap avoids reading the new target's .prototype
		  if (Proxy) constructTarget = new Proxy(noop, { construct: function () { return {}; } });
		  return isConstructorModern(isConstructorModern.call)
		    || !isConstructorModern(Object)
		    || !isConstructorModern(function () { called = true; })
		    || called;
		}) ? isConstructorLegacy : isConstructorModern;
		return isConstructor;
	}

	var arraySpeciesConstructor;
	var hasRequiredArraySpeciesConstructor;

	function requireArraySpeciesConstructor () {
		if (hasRequiredArraySpeciesConstructor) return arraySpeciesConstructor;
		hasRequiredArraySpeciesConstructor = 1;
		var isArray = requireIsArray();
		var isConstructor = requireIsConstructor();
		var isObject = requireIsObject();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var wellKnownSymbol = requireWellKnownSymbol();

		var SPECIES = wellKnownSymbol('species');
		var $Array = Array;
		var ArrayPrototype = $Array.prototype;

		// `%Array%` of another realm: its `.prototype` is an array of that realm with `.constructor` pointing back
		var isForeignArrayConstructor = function (C) {
		  var prototype = C.prototype;
		  return isArray(prototype) && prototype.constructor === C && !isPrototypeOf(ArrayPrototype, prototype);
		};

		// a part of `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesConstructor = function (originalArray) {
		  var C;
		  if (isArray(originalArray)) {
		    C = originalArray.constructor;
		    if (C !== $Array && isConstructor(C) && isForeignArrayConstructor(C)) C = undefined;
		    else if (isObject(C)) {
		      C = C[SPECIES];
		      if (C === null) C = undefined;
		    }
		  } return C === undefined ? $Array : C;
		};
		return arraySpeciesConstructor;
	}

	var arraySpeciesCreate;
	var hasRequiredArraySpeciesCreate;

	function requireArraySpeciesCreate () {
		if (hasRequiredArraySpeciesCreate) return arraySpeciesCreate;
		hasRequiredArraySpeciesCreate = 1;
		var arraySpeciesConstructor = requireArraySpeciesConstructor();

		// `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesCreate = function (originalArray, length) {
		  return new (arraySpeciesConstructor(originalArray))(length);
		};
		return arraySpeciesCreate;
	}

	var createProperty;
	var hasRequiredCreateProperty;

	function requireCreateProperty () {
		if (hasRequiredCreateProperty) return createProperty;
		hasRequiredCreateProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();

		createProperty = function (object, key, value) {
		  if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
		  else object[key] = value;
		};
		return createProperty;
	}

	var deletePropertyOrThrow;
	var hasRequiredDeletePropertyOrThrow;

	function requireDeletePropertyOrThrow () {
		if (hasRequiredDeletePropertyOrThrow) return deletePropertyOrThrow;
		hasRequiredDeletePropertyOrThrow = 1;
		var tryToString = requireTryToString();

		var $TypeError = TypeError;

		deletePropertyOrThrow = function (O, P) {
		  if (!delete O[P]) throw new $TypeError('Cannot delete property ' + tryToString(P) + ' of ' + tryToString(O));
		};
		return deletePropertyOrThrow;
	}

	var environmentIsCloudflareOrGas;
	var hasRequiredEnvironmentIsCloudflareOrGas;

	function requireEnvironmentIsCloudflareOrGas () {
		if (hasRequiredEnvironmentIsCloudflareOrGas) return environmentIsCloudflareOrGas;
		hasRequiredEnvironmentIsCloudflareOrGas = 1;
		var ENVIRONMENT = requireEnvironment();

		environmentIsCloudflareOrGas = ENVIRONMENT === 'CLOUDFLARE' || ENVIRONMENT === 'GAS';
		return environmentIsCloudflareOrGas;
	}

	var arrayMethodHasSpeciesSupport;
	var hasRequiredArrayMethodHasSpeciesSupport;

	function requireArrayMethodHasSpeciesSupport () {
		if (hasRequiredArrayMethodHasSpeciesSupport) return arrayMethodHasSpeciesSupport;
		hasRequiredArrayMethodHasSpeciesSupport = 1;
		var fails = requireFails();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IS_CLOUDFLARE_OR_GAS = requireEnvironmentIsCloudflareOrGas();
		var V8_VERSION = requireEnvironmentV8Version();

		var SPECIES = wellKnownSymbol('species');

		arrayMethodHasSpeciesSupport = function (METHOD_NAME) {
		  // We can't use this feature detection in V8 since it causes
		  // deoptimization and serious performance degradation
		  // https://github.com/zloirock/core-js/issues/677
		  return (V8_VERSION ? V8_VERSION >= 51 : IS_CLOUDFLARE_OR_GAS) || !fails(function () {
		    var array = [1];
		    var constructor = array.constructor = {};
		    constructor[SPECIES] = function (length) {
		      // Rhino 1.9.0 - 1.9.2 passes 0 to the species constructor even when slice copies or splice deletes elements.
		      // https://github.com/mozilla/rhino/blob/ae05f8160ee90d23e67e38fb5d4005771a2ace3f/rhino/src/main/java/org/mozilla/javascript/NativeArray.java#L1317-L1335
		      // https://github.com/mozilla/rhino/blob/ae05f8160ee90d23e67e38fb5d4005771a2ace3f/rhino/src/main/java/org/mozilla/javascript/NativeArray.java#L1560
		      // With no arguments, splice also discards the species result.
		      // https://github.com/mozilla/rhino/issues/2589
		      return { foo: METHOD_NAME === 'slice' || METHOD_NAME === 'splice' ? length : 1 };
		    };
		    return array[METHOD_NAME](Boolean).foo !== 1;
		  });
		};
		return arrayMethodHasSpeciesSupport;
	}

	var functionUncurryThisAccessor;
	var hasRequiredFunctionUncurryThisAccessor;

	function requireFunctionUncurryThisAccessor () {
		if (hasRequiredFunctionUncurryThisAccessor) return functionUncurryThisAccessor;
		hasRequiredFunctionUncurryThisAccessor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var aCallable = requireACallable();

		functionUncurryThisAccessor = function (object, key, method) {
		  try {
		    // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		    return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
		  } catch (error) { /* empty */ }
		};
		return functionUncurryThisAccessor;
	}

	var isPossiblePrototype;
	var hasRequiredIsPossiblePrototype;

	function requireIsPossiblePrototype () {
		if (hasRequiredIsPossiblePrototype) return isPossiblePrototype;
		hasRequiredIsPossiblePrototype = 1;
		var isObject = requireIsObject();

		isPossiblePrototype = function (argument) {
		  return isObject(argument) || argument === null;
		};
		return isPossiblePrototype;
	}

	var aPossiblePrototype;
	var hasRequiredAPossiblePrototype;

	function requireAPossiblePrototype () {
		if (hasRequiredAPossiblePrototype) return aPossiblePrototype;
		hasRequiredAPossiblePrototype = 1;
		var isPossiblePrototype = requireIsPossiblePrototype();

		var $String = String;
		var $TypeError = TypeError;

		aPossiblePrototype = function (argument) {
		  if (isPossiblePrototype(argument)) return argument;
		  throw new $TypeError("Can't set " + $String(argument) + ' as a prototype');
		};
		return aPossiblePrototype;
	}

	var objectSetPrototypeOf;
	var hasRequiredObjectSetPrototypeOf;

	function requireObjectSetPrototypeOf () {
		if (hasRequiredObjectSetPrototypeOf) return objectSetPrototypeOf;
		hasRequiredObjectSetPrototypeOf = 1;
		/* eslint-disable no-proto -- safe */
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();
		var isObject = requireIsObject();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var aPossiblePrototype = requireAPossiblePrototype();

		// `Object.setPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.setprototypeof
		// Works with __proto__ only. Old v8 can't work with null proto objects.
		// eslint-disable-next-line es/no-object-setprototypeof -- safe
		objectSetPrototypeOf = Object.setPrototypeOf || ('__proto__' in {} ? function () {
		  var CORRECT_SETTER = false;
		  var test = {};
		  var setter;
		  try {
		    setter = uncurryThisAccessor(Object.prototype, '__proto__', 'set');
		    setter(test, []);
		    CORRECT_SETTER = test instanceof Array;
		  } catch (error) { /* empty */ }
		  return function setPrototypeOf(O, proto) {
		    requireObjectCoercible(O);
		    aPossiblePrototype(proto);
		    if (!isObject(O)) return O;
		    if (CORRECT_SETTER) setter(O, proto);
		    else O.__proto__ = proto;
		    return O;
		  };
		}() : undefined);
		return objectSetPrototypeOf;
	}

	var arrayMethodSetsPositiveLength;
	var hasRequiredArrayMethodSetsPositiveLength;

	function requireArrayMethodSetsPositiveLength () {
		if (hasRequiredArrayMethodSetsPositiveLength) return arrayMethodSetsPositiveLength;
		hasRequiredArrayMethodSetsPositiveLength = 1;
		var apply = requireFunctionApply();
		var setPrototypeOf = requireObjectSetPrototypeOf();
		var wellKnownSymbol = requireWellKnownSymbol();

		var SPECIES = wellKnownSymbol('species');

		// whether a native array method gives the species constructor a count and its result a `length` that are +0 or
		// positive, not -0 and not skipped. The receiver has an element: some V8 versions keep -0 only while elements follow
		// the start. It gets `constructor` through its prototype when possible: an own one would reset the V8 species
		// protector, while IE <= 10 has no `setPrototypeOf`.
		arrayMethodSetsPositiveLength = function (method, args) {
		  var count;
		  var Constructor = function () { /* empty */ };
		  Constructor[SPECIES] = function (length) {
		    count = length;
		    return {};
		  };
		  var array = [1];
		  if (setPrototypeOf) setPrototypeOf(array, { constructor: Constructor });
		  else array.constructor = Constructor;
		  var result = apply(method, array, args);
		  return 1 / count > 0 && 1 / result.length > 0;
		};
		return arrayMethodSetsPositiveLength;
	}

	var mayTruncateToNegativeZero;
	var hasRequiredMayTruncateToNegativeZero;

	function requireMayTruncateToNegativeZero () {
		if (hasRequiredMayTruncateToNegativeZero) return mayTruncateToNegativeZero;
		hasRequiredMayTruncateToNegativeZero = 1;
		// -0, -0.5 and alike; anything but a number or `undefined` could turn into them only through its conversion
		mayTruncateToNegativeZero = function (argument) {
		  return typeof argument == 'number' ? argument > -1 && 1 / argument < 0 : argument !== undefined;
		};
		return mayTruncateToNegativeZero;
	}

	var arraySpliceTestObject;
	var hasRequiredArraySpliceTestObject;

	function requireArraySpliceTestObject () {
		if (hasRequiredArraySpliceTestObject) return arraySpliceTestObject;
		hasRequiredArraySpliceTestObject = 1;
		var call = requireFunctionCall();
		var defineProperty = requireObjectDefineProperty().f;

		var stop = function () { throw new Error('Unexpected index access'); };
		var guard = { get: stop, set: stop };

		arraySpliceTestObject = function (method, start) {
		  // Reject shims that copy skipped indices before trying a large length.
		  var O = {};
		  var length = 2;
		  var reads = 0;
		  O[1] = O;
		  defineProperty(O, 'length', {
		    get: function () { reads++; return length; },
		    set: function (value) { length = value; }
		  });
		  defineProperty(O, 0, guard);
		  var result = call(method, O, start, 1);
		  if (reads !== 1 || length !== 2 - start || result.length !== 1 || result[0] !== O) stop();
		  length = 0x1FFFFFFFFFFFFF;
		  return defineProperty(O, length - 3, guard);
		};
		return arraySpliceTestObject;
	}

	var hasRequiredEs_array_splice;

	function requireEs_array_splice () {
		if (hasRequiredEs_array_splice) return es_array_splice;
		hasRequiredEs_array_splice = 1;
		var $ = require_export();
		var apply = requireFunctionApply();
		var hasIndex = requireArrayHasIndex();
		var hasOwn = requireHasOwnProperty();
		var isArray = requireIsArray();
		var toObject = requireToObject();
		var toAbsoluteIndex = requireToAbsoluteIndex();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var setArrayLength = requireArraySetLength();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var arraySpeciesCreate = requireArraySpeciesCreate();
		var createProperty = requireCreateProperty();
		var deletePropertyOrThrow = requireDeletePropertyOrThrow();
		var arrayMethodHasSpeciesSupport = requireArrayMethodHasSpeciesSupport();
		var arrayMethodSetsPositiveLength = requireArrayMethodSetsPositiveLength();
		var mayTruncateToNegativeZero = requireMayTruncateToNegativeZero();
		var createSpliceTestObject = requireArraySpliceTestObject();

		var ArrayPrototype = Array.prototype;
		var nativeSplice = ArrayPrototype.splice;
		var max = Math.max;
		var min = Math.min;
		var NATIVE_ON_ARRAYS;
		var NATIVE_WITH_FEW_ITEMS;
		var NEGATIVE_ZERO_COUNT;

		var rejectsOverflow = function () {
		  var O = createSpliceTestObject(nativeSplice, 1);
		  var length = O.length;
		  try {
		    apply(nativeSplice, O, arguments);
		  } catch (error) {
		    return error instanceof TypeError && O.length === length && !(length - 1 in O) && !(length in O);
		  }
		};

		// V8 < 6.8, Firefox < 55, Safari < 14, Chakra and Hermes 0.12 - 0.13 miss the length limit.
		// V8 7.1+ rounds length + insertCount before subtracting actualDeleteCount.
		// https://issues.chromium.org/issues/42210878
		// https://issues.chromium.org/issues/42210878#comment18
		var FORCED = function () {
		  if (typeof nativeSplice != 'function' || !arrayMethodHasSpeciesSupport('splice')) return true;
		  var keepsLimit = rejectsOverflow(-1, 1, 0, 0);
		  // A deletion count that truncates to -0 is kept as -0: V8 5.1 passes it to the species constructor,
		  // V8 5.1 - 7.0 set it as the `length` of the result, V8 7.1 - 8.1 do both while elements follow the start.
		  // https://issues.chromium.org/issues/42208335
		  // https://github.com/v8/v8/commit/fd334b3216488011b368ec4652819e08c38d0d36
		  // https://issues.chromium.org/issues/42200281
		  NEGATIVE_ZERO_COUNT = !arrayMethodSetsPositiveLength(nativeSplice, [0, -0]);
		  if (keepsLimit && !NEGATIVE_ZERO_COUNT) return false;
		  NATIVE_WITH_FEW_ITEMS = keepsLimit || rejectsOverflow(-1, 0, 0);
		  NATIVE_ON_ARRAYS = true;
		  return true;
		};

		// `Array.prototype.splice` method
		// https://tc39.es/ecma262/#sec-array.prototype.splice
		$({ target: 'Array', proto: true, forced: FORCED }, {
		  splice: function splice(start, deleteCount /* , ...items */) {
		    var argumentsLength = arguments.length;
		    // Keep native species lookup on arrays, unless the native keeps -0 from the deletion count on an array with
		    // another prototype or an own `constructor` (unless `Array.prototype` or `Array` is changed); the check calls no
		    // `constructor` getter, a proxy sees its traps. An array proxy can still report a length above 2^32 - 1.
		    if ((NATIVE_WITH_FEW_ITEMS && (argumentsLength < 4 || deleteCount === 0) || NATIVE_ON_ARRAYS && isArray(this))
		      && !(NEGATIVE_ZERO_COUNT && mayTruncateToNegativeZero(deleteCount) && isArray(this)
		        && (hasOwn(this, 'constructor') || getPrototypeOf(this) !== ArrayPrototype))) {
		      return apply(nativeSplice, this, arguments);
		    }
		    var O = toObject(this);
		    var len = lengthOfArrayLike(O);
		    var actualStart = toAbsoluteIndex(start, len);
		    var insertCount, actualDeleteCount, newLen, A, k, from, to;
		    if (argumentsLength === 0) {
		      insertCount = actualDeleteCount = 0;
		    } else if (argumentsLength === 1) {
		      insertCount = 0;
		      actualDeleteCount = len - actualStart;
		    } else {
		      insertCount = argumentsLength - 2;
		      actualDeleteCount = min(max(toIntegerOrInfinity(deleteCount), 0), len - actualStart);
		    }
		    newLen = doesNotExceedSafeInteger(len - actualDeleteCount + insertCount);
		    A = arraySpeciesCreate(O, actualDeleteCount);
		    for (k = 0; k < actualDeleteCount; k++) {
		      from = actualStart + k;
		      if (hasIndex(O, from)) createProperty(A, k, O[from]);
		    }
		    setArrayLength(A, actualDeleteCount);
		    if (insertCount < actualDeleteCount) {
		      for (k = actualStart; k < len - actualDeleteCount; k++) {
		        from = k + actualDeleteCount;
		        to = k + insertCount;
		        if (hasIndex(O, from)) O[to] = O[from];
		        else deletePropertyOrThrow(O, to);
		      }
		      for (k = len; k > newLen; k--) deletePropertyOrThrow(O, k - 1);
		    } else if (insertCount > actualDeleteCount) {
		      for (k = len - actualDeleteCount; k > actualStart; k--) {
		        from = k + actualDeleteCount - 1;
		        to = k + insertCount - 1;
		        if (hasIndex(O, from)) O[to] = O[from];
		        else deletePropertyOrThrow(O, to);
		      }
		    }
		    for (k = 0; k < insertCount; k++) {
		      O[k + actualStart] = arguments[k + 2];
		    }
		    setArrayLength(O, newLen);
		    return A;
		  }
		});
		return es_array_splice;
	}

	requireEs_array_splice();

	var es_iterator_constructor = {};

	var anInstance;
	var hasRequiredAnInstance;

	function requireAnInstance () {
		if (hasRequiredAnInstance) return anInstance;
		hasRequiredAnInstance = 1;
		var isPrototypeOf = requireObjectIsPrototypeOf();

		var $TypeError = TypeError;

		anInstance = function (it, Prototype) {
		  if (isPrototypeOf(Prototype, it)) return it;
		  throw new $TypeError('Incorrect invocation');
		};
		return anInstance;
	}

	var defineBuiltInAccessor;
	var hasRequiredDefineBuiltInAccessor;

	function requireDefineBuiltInAccessor () {
		if (hasRequiredDefineBuiltInAccessor) return defineBuiltInAccessor;
		hasRequiredDefineBuiltInAccessor = 1;
		var makeBuiltIn = requireMakeBuiltIn();
		var defineProperty = requireObjectDefineProperty();

		defineBuiltInAccessor = function (target, name, descriptor) {
		  if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
		  if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
		  return defineProperty.f(target, name, descriptor);
		};
		return defineBuiltInAccessor;
	}

	var iteratorsCore;
	var hasRequiredIteratorsCore;

	function requireIteratorsCore () {
		if (hasRequiredIteratorsCore) return iteratorsCore;
		hasRequiredIteratorsCore = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var create = requireObjectCreate();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var defineBuiltIn = requireDefineBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IS_PURE = requireIsPure();

		var ITERATOR = wellKnownSymbol('iterator');
		var BUGGY_SAFARI_ITERATORS = false;

		// `%IteratorPrototype%` object
		// https://tc39.es/ecma262/#sec-%iterator.prototype%-object
		var IteratorPrototype, PrototypeOfArrayIteratorPrototype, arrayIterator;

		/* eslint-disable es/no-array-prototype-keys -- safe */
		if ([].keys) {
		  arrayIterator = [].keys();
		  // Safari 8 has buggy iterators w/o `next`
		  if (!('next' in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
		  else {
		    PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
		    if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
		  }
		}

		var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function () {
		  var test = {};
		  // FF44- legacy iterators case
		  return IteratorPrototype[ITERATOR].call(test) !== test;
		});

		if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};
		else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);

		// `%IteratorPrototype%[@@iterator]()` method
		// https://tc39.es/ecma262/#sec-iterator.prototype-%symbol.iterator%
		if (!isCallable(IteratorPrototype[ITERATOR])) {
		  defineBuiltIn(IteratorPrototype, ITERATOR, function () {
		    return this;
		  });
		}

		iteratorsCore = {
		  IteratorPrototype: IteratorPrototype,
		  BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
		};
		return iteratorsCore;
	}

	var hasRequiredEs_iterator_constructor;

	function requireEs_iterator_constructor () {
		if (hasRequiredEs_iterator_constructor) return es_iterator_constructor;
		hasRequiredEs_iterator_constructor = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var anInstance = requireAnInstance();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var createProperty = requireCreateProperty();
		var fails = requireFails();
		var hasOwn = requireHasOwnProperty();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var DESCRIPTORS = requireDescriptors();
		var IS_PURE = requireIsPure();

		var CONSTRUCTOR = 'constructor';
		var ITERATOR = 'Iterator';
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');

		var $TypeError = TypeError;
		var NativeIterator = globalThis[ITERATOR];

		// FF56- have non-standard global helper `Iterator`
		var FORCED = IS_PURE
		  || !isCallable(NativeIterator)
		  || NativeIterator.prototype !== IteratorPrototype
		  // FF44- non-standard `Iterator` passes previous tests
		  || !fails(function () { NativeIterator({}); });

		var IteratorConstructor = function Iterator() {
		  anInstance(this, IteratorPrototype);
		  if (getPrototypeOf(this) === IteratorPrototype) throw new $TypeError('Abstract class Iterator not directly constructable');
		};

		var defineIteratorPrototypeAccessor = function (key, value) {
		  if (DESCRIPTORS) {
		    defineBuiltInAccessor(IteratorPrototype, key, {
		      configurable: true,
		      get: function () {
		        return value;
		      },
		      set: function (replacement) {
		        anObject(this);
		        if (this === IteratorPrototype) throw new $TypeError("You can't redefine this property");
		        if (hasOwn(this, key)) this[key] = replacement;
		        else createProperty(this, key, replacement);
		      }
		    });
		  } else IteratorPrototype[key] = value;
		};

		// the first V8 iterator helpers (Chrome 117-118) have data properties instead of the accessors
		var HAS_ACCESSORS = (getOwnPropertyDescriptor(IteratorPrototype, TO_STRING_TAG) || {}).get;

		if (!HAS_ACCESSORS) defineIteratorPrototypeAccessor(TO_STRING_TAG, ITERATOR);

		if (FORCED || !HAS_ACCESSORS || !hasOwn(IteratorPrototype, CONSTRUCTOR) || IteratorPrototype[CONSTRUCTOR] === Object) {
		  defineIteratorPrototypeAccessor(CONSTRUCTOR, FORCED ? IteratorConstructor : NativeIterator);
		}

		IteratorConstructor.prototype = IteratorPrototype;

		// `Iterator` constructor
		// https://tc39.es/ecma262/#sec-iterator
		$({ global: true, constructor: true, forced: FORCED }, {
		  Iterator: IteratorConstructor
		});
		return es_iterator_constructor;
	}

	requireEs_iterator_constructor();

	var es_iterator_filter = {};

	var getIteratorDirect;
	var hasRequiredGetIteratorDirect;

	function requireGetIteratorDirect () {
		if (hasRequiredGetIteratorDirect) return getIteratorDirect;
		hasRequiredGetIteratorDirect = 1;
		// `GetIteratorDirect(obj)` abstract operation
		// https://tc39.es/ecma262/#sec-getiteratordirect
		getIteratorDirect = function (obj) {
		  return {
		    iterator: obj,
		    next: obj.next,
		    done: false
		  };
		};
		return getIteratorDirect;
	}

	var defineBuiltIns;
	var hasRequiredDefineBuiltIns;

	function requireDefineBuiltIns () {
		if (hasRequiredDefineBuiltIns) return defineBuiltIns;
		hasRequiredDefineBuiltIns = 1;
		var defineBuiltIn = requireDefineBuiltIn();

		defineBuiltIns = function (target, src, options) {
		  for (var key in src) defineBuiltIn(target, key, src[key], options);
		  return target;
		};
		return defineBuiltIns;
	}

	var setToStringTag;
	var hasRequiredSetToStringTag;

	function requireSetToStringTag () {
		if (hasRequiredSetToStringTag) return setToStringTag;
		hasRequiredSetToStringTag = 1;
		var defineProperty = requireObjectDefineProperty().f;
		var hasOwn = requireHasOwnProperty();
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');

		setToStringTag = function (target, TAG, STATIC) {
		  if (target && !STATIC) target = target.prototype;
		  if (target && !hasOwn(target, TO_STRING_TAG)) {
		    defineProperty(target, TO_STRING_TAG, { configurable: true, value: TAG });
		  }
		};
		return setToStringTag;
	}

	var createIterResultObject;
	var hasRequiredCreateIterResultObject;

	function requireCreateIterResultObject () {
		if (hasRequiredCreateIterResultObject) return createIterResultObject;
		hasRequiredCreateIterResultObject = 1;
		// `CreateIterResultObject` abstract operation
		// https://tc39.es/ecma262/#sec-createiterresultobject
		createIterResultObject = function (value, done) {
		  return { value: value, done: done };
		};
		return createIterResultObject;
	}

	var iteratorClose;
	var hasRequiredIteratorClose;

	function requireIteratorClose () {
		if (hasRequiredIteratorClose) return iteratorClose;
		hasRequiredIteratorClose = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var getMethod = requireGetMethod();

		iteratorClose = function (iterator, kind, value) {
		  var innerResult, innerError;
		  anObject(iterator);
		  try {
		    innerResult = getMethod(iterator, 'return');
		    if (innerResult === undefined) {
		      if (kind === 'throw') throw value;
		      return value;
		    }
		    innerResult = call(innerResult, iterator);
		  } catch (error) {
		    innerError = true;
		    innerResult = error;
		  }
		  if (kind === 'throw') throw value;
		  if (innerError) throw innerResult;
		  anObject(innerResult);
		  return value;
		};
		return iteratorClose;
	}

	var iteratorCloseAll;
	var hasRequiredIteratorCloseAll;

	function requireIteratorCloseAll () {
		if (hasRequiredIteratorCloseAll) return iteratorCloseAll;
		hasRequiredIteratorCloseAll = 1;
		var iteratorClose = requireIteratorClose();

		iteratorCloseAll = function (iters, kind, value) {
		  for (var i = iters.length - 1; i >= 0; i--) {
		    if (iters[i] === undefined) continue;
		    try {
		      value = iteratorClose(iters[i].iterator, kind, value);
		    } catch (error) {
		      kind = 'throw';
		      value = error;
		    }
		  }
		  if (kind === 'throw') throw value;
		  return value;
		};
		return iteratorCloseAll;
	}

	var iteratorCleanupState;
	var hasRequiredIteratorCleanupState;

	function requireIteratorCleanupState () {
		if (hasRequiredIteratorCleanupState) return iteratorCleanupState;
		hasRequiredIteratorCleanupState = 1;
		// release references held by exhausted / closed iterator helpers to allow GC of the source chain
		iteratorCleanupState = function (state) {
		  state.iterator = state.next = state.nextHandler = state.mapper = state.predicate = state.inner =
		    state.iterables = state.iters = state.openIters = state.padding = state.finishResults = state.buffer = null;
		};
		return iteratorCleanupState;
	}

	var iteratorCreateProxy;
	var hasRequiredIteratorCreateProxy;

	function requireIteratorCreateProxy () {
		if (hasRequiredIteratorCreateProxy) return iteratorCreateProxy;
		hasRequiredIteratorCreateProxy = 1;
		var call = requireFunctionCall();
		var create = requireObjectCreate();
		var defineBuiltIns = requireDefineBuiltIns();
		var setToStringTag = requireSetToStringTag();
		var InternalStateModule = requireInternalState();
		var getMethod = requireGetMethod();
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var createIterResultObject = requireCreateIterResultObject();
		var iteratorClose = requireIteratorClose();
		var iteratorCloseAll = requireIteratorCloseAll();
		var cleanupState = requireIteratorCleanupState();

		var $TypeError = TypeError;
		var ITERATOR_HELPER = 'IteratorHelper';
		var WRAP_FOR_VALID_ITERATOR = 'WrapForValidIterator';
		var NORMAL = 'normal';
		var THROW = 'throw';
		var GENERATOR_IS_RUNNING = 'Generator is already running';
		var setInternalState = InternalStateModule.set;

		var createIteratorProxyPrototype = function (IS_ITERATOR) {
		  var getInternalState = InternalStateModule.getterFor(IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER);

		  return defineBuiltIns(create(IteratorPrototype), {
		    next: function next() {
		      var state = getInternalState(this);
		      // for simplification:
		      //   for `%WrapForValidIteratorPrototype%.next` or with `state.returnHandlerResult` our `nextHandler` returns `IterResultObject`
		      //   for `%IteratorHelperPrototype%.next` - just a value
		      if (IS_ITERATOR) return state.nextHandler();
		      if (state.running) throw new $TypeError(GENERATOR_IS_RUNNING);
		      if (state.done) return createIterResultObject(undefined, true);
		      state.running = state.started = true;
		      try {
		        var result = state.nextHandler();
		        if (state.done) cleanupState(state);
		        return state.returnHandlerResult ? result : createIterResultObject(result, state.done);
		      } catch (error) {
		        state.done = true;
		        cleanupState(state);
		        throw error;
		      } finally {
		        state.running = false;
		      }
		    },
		    'return': function () {
		      var state = getInternalState(this);
		      if (!IS_ITERATOR && state.running) throw new $TypeError(GENERATOR_IS_RUNNING);
		      var iterator = state.iterator;
		      var inner = state.inner;
		      var openIters = state.openIters;
		      var done = state.done;
		      state.done = true;
		      if (IS_ITERATOR) {
		        var returnMethod = getMethod(iterator, 'return');
		        return returnMethod !== undefined ? call(returnMethod, iterator) : createIterResultObject(undefined, true);
		      }
		      cleanupState(state);
		      if (done) return createIterResultObject(undefined, true);
		      // closing a started helper resumes it, so it can't be re-entered meanwhile
		      state.running = !!state.started;
		      try {
		        if (inner) try {
		          iteratorClose(inner.iterator, NORMAL);
		        } catch (error) {
		          return iteratorClose(iterator, THROW, error);
		        }
		        if (openIters) try {
		          iteratorCloseAll(openIters, NORMAL);
		        } catch (error) {
		          if (iterator) return iteratorClose(iterator, THROW, error);
		          throw error;
		        }
		        if (iterator) iteratorClose(iterator, NORMAL);
		      } finally {
		        state.running = false;
		      }
		      return createIterResultObject(undefined, true);
		    }
		  });
		};

		var WrapForValidIteratorPrototype = createIteratorProxyPrototype(true);
		var IteratorHelperPrototype = createIteratorProxyPrototype(false);

		setToStringTag(IteratorHelperPrototype, 'Iterator Helper', true);

		iteratorCreateProxy = function (nextHandler, IS_ITERATOR, RETURN_HANDLER_RESULT) {
		  var IteratorProxy = function Iterator(record, state) {
		    if (state) {
		      state.iterator = record.iterator;
		      state.next = record.next;
		    } else state = record;
		    state.type = IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER;
		    state.returnHandlerResult = !!RETURN_HANDLER_RESULT;
		    state.nextHandler = nextHandler;
		    state.counter = 0;
		    state.done = false;
		    setInternalState(this, state);
		  };

		  IteratorProxy.prototype = IS_ITERATOR ? WrapForValidIteratorPrototype : IteratorHelperPrototype;

		  return IteratorProxy;
		};
		return iteratorCreateProxy;
	}

	var callWithSafeIterationClosing;
	var hasRequiredCallWithSafeIterationClosing;

	function requireCallWithSafeIterationClosing () {
		if (hasRequiredCallWithSafeIterationClosing) return callWithSafeIterationClosing;
		hasRequiredCallWithSafeIterationClosing = 1;
		var anObject = requireAnObject();
		var iteratorClose = requireIteratorClose();

		// call something on iterator step with safe closing on error
		callWithSafeIterationClosing = function (iterator, fn, value, ENTRIES) {
		  try {
		    return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
		  } catch (error) {
		    iteratorClose(iterator, 'throw', error);
		  }
		};
		return callWithSafeIterationClosing;
	}

	var iteratorHelperThrowsOnInvalidIterator;
	var hasRequiredIteratorHelperThrowsOnInvalidIterator;

	function requireIteratorHelperThrowsOnInvalidIterator () {
		if (hasRequiredIteratorHelperThrowsOnInvalidIterator) return iteratorHelperThrowsOnInvalidIterator;
		hasRequiredIteratorHelperThrowsOnInvalidIterator = 1;
		// Should throw an error on invalid iterator
		// https://issues.chromium.org/issues/336839115
		iteratorHelperThrowsOnInvalidIterator = function (methodName, argument) {
		  // eslint-disable-next-line es/no-iterator -- required for testing
		  var method = typeof Iterator == 'function' && Iterator.prototype[methodName];
		  if (method) try {
		    method.call({ next: null }, argument).next();
		  } catch (error) {
		    return true;
		  }
		};
		return iteratorHelperThrowsOnInvalidIterator;
	}

	var iteratorHelperWithoutClosingOnEarlyError;
	var hasRequiredIteratorHelperWithoutClosingOnEarlyError;

	function requireIteratorHelperWithoutClosingOnEarlyError () {
		if (hasRequiredIteratorHelperWithoutClosingOnEarlyError) return iteratorHelperWithoutClosingOnEarlyError;
		hasRequiredIteratorHelperWithoutClosingOnEarlyError = 1;
		var globalThis = requireGlobalThis();

		// https://github.com/tc39/ecma262/pull/3467
		iteratorHelperWithoutClosingOnEarlyError = function (METHOD_NAME, ExpectedError) {
		  var Iterator = globalThis.Iterator;
		  var IteratorPrototype = Iterator && Iterator.prototype;
		  var method = IteratorPrototype && IteratorPrototype[METHOD_NAME];

		  var CLOSED = false;

		  if (method) try {
		    method.call({
		      next: function () { return { done: true }; },
		      'return': function () { CLOSED = true; }
		    }, -1);
		  } catch (error) {
		    // https://bugs.webkit.org/show_bug.cgi?id=291195
		    if (!(error instanceof ExpectedError)) CLOSED = false;
		  }

		  if (!CLOSED) return method;
		};
		return iteratorHelperWithoutClosingOnEarlyError;
	}

	var hasRequiredEs_iterator_filter;

	function requireEs_iterator_filter () {
		if (hasRequiredEs_iterator_filter) return es_iterator_filter;
		hasRequiredEs_iterator_filter = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var createIteratorProxy = requireIteratorCreateProxy();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var IS_PURE = requireIsPure();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperThrowsOnInvalidIterator = requireIteratorHelperThrowsOnInvalidIterator();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator('filter', function () { /* empty */ });
		var filterWithoutClosingOnEarlyError = !IS_PURE && !FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR
		  && iteratorHelperWithoutClosingOnEarlyError('filter', TypeError);

		var FORCED = IS_PURE || FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR || filterWithoutClosingOnEarlyError;

		var IteratorProxy = createIteratorProxy(function () {
		  var iterator = this.iterator;
		  var predicate = this.predicate;
		  var next = this.next;
		  var result, done, value;
		  while (true) {
		    result = anObject(call(next, iterator));
		    done = this.done = !!result.done;
		    if (done) return;
		    value = result.value;
		    if (callWithSafeIterationClosing(iterator, predicate, [value, this.counter++], true)) return value;
		  }
		});

		// `Iterator.prototype.filter` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.filter
		$({ target: 'Iterator', proto: true, real: true, forced: FORCED }, {
		  filter: function filter(predicate) {
		    anObject(this);
		    try {
		      aCallable(predicate);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (filterWithoutClosingOnEarlyError) return call(filterWithoutClosingOnEarlyError, this, predicate);

		    return new IteratorProxy(getIteratorDirect(this), {
		      predicate: predicate
		    });
		  }
		});
		return es_iterator_filter;
	}

	requireEs_iterator_filter();

	var es_iterator_forEach = {};

	var functionUncurryThisClause;
	var hasRequiredFunctionUncurryThisClause;

	function requireFunctionUncurryThisClause () {
		if (hasRequiredFunctionUncurryThisClause) return functionUncurryThisClause;
		hasRequiredFunctionUncurryThisClause = 1;
		var classofRaw = requireClassofRaw();
		var uncurryThis = requireFunctionUncurryThis();

		functionUncurryThisClause = function (fn) {
		  // Nashorn bug:
		  //   https://github.com/zloirock/core-js/issues/1128
		  //   https://github.com/zloirock/core-js/issues/1130
		  if (classofRaw(fn) === 'Function') return uncurryThis(fn);
		};
		return functionUncurryThisClause;
	}

	var functionBindContext;
	var hasRequiredFunctionBindContext;

	function requireFunctionBindContext () {
		if (hasRequiredFunctionBindContext) return functionBindContext;
		hasRequiredFunctionBindContext = 1;
		var uncurryThis = requireFunctionUncurryThisClause();
		var aCallable = requireACallable();
		var NATIVE_BIND = requireFunctionBindNative();

		var bind = uncurryThis(uncurryThis.bind);

		// optional / simple context binding
		functionBindContext = function (fn, that) {
		  aCallable(fn);
		  return that === undefined ? fn : NATIVE_BIND ? bind(fn, that) : function (/* ...args */) {
		    return fn.apply(that, arguments);
		  };
		};
		return functionBindContext;
	}

	var iterators;
	var hasRequiredIterators;

	function requireIterators () {
		if (hasRequiredIterators) return iterators;
		hasRequiredIterators = 1;
		iterators = Object.create ? Object.create(null) : {};
		return iterators;
	}

	var isArrayIteratorMethod;
	var hasRequiredIsArrayIteratorMethod;

	function requireIsArrayIteratorMethod () {
		if (hasRequiredIsArrayIteratorMethod) return isArrayIteratorMethod;
		hasRequiredIsArrayIteratorMethod = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var Iterators = requireIterators();

		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayPrototype = Array.prototype;

		// check on default Array iterator
		isArrayIteratorMethod = function (it) {
		  return it !== undefined && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
		};
		return isArrayIteratorMethod;
	}

	var getIteratorMethodInternal;
	var hasRequiredGetIteratorMethodInternal;

	function requireGetIteratorMethodInternal () {
		if (hasRequiredGetIteratorMethodInternal) return getIteratorMethodInternal;
		hasRequiredGetIteratorMethodInternal = 1;
		var classof = requireClassofRaw();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var getMethod = requireGetMethod();
		var wellKnownSymbol = requireWellKnownSymbol();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayPrototype = Array.prototype;

		getIteratorMethodInternal = function (it) {
		  if (!isNullOrUndefined(it)) {
		    var method = getMethod(it, ITERATOR);
		    if (method !== undefined) return method;
		    // the string key replaces the symbol only in engines without native symbols
		    if (!USE_SYMBOL_AS_UID) method = getMethod(it, '@@iterator');
		    return method !== undefined ? method : (classof(it) === 'Arguments' ? ArrayPrototype[ITERATOR] : undefined);
		  }
		};
		return getIteratorMethodInternal;
	}

	var getIteratorInternal;
	var hasRequiredGetIteratorInternal;

	function requireGetIteratorInternal () {
		if (hasRequiredGetIteratorInternal) return getIteratorInternal;
		hasRequiredGetIteratorInternal = 1;
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var getIteratorMethod = requireGetIteratorMethodInternal();

		var $TypeError = TypeError;

		getIteratorInternal = function (argument, usingIterator) {
		  var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
		  if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
		  throw new $TypeError(tryToString(argument) + ' is not iterable');
		};
		return getIteratorInternal;
	}

	var iterate;
	var hasRequiredIterate;

	function requireIterate () {
		if (hasRequiredIterate) return iterate;
		hasRequiredIterate = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var getIterator = requireGetIteratorInternal();
		var getIteratorMethod = requireGetIteratorMethodInternal();
		var iteratorClose = requireIteratorClose();

		var $TypeError = TypeError;

		var Result = function (stopped, result) {
		  this.stopped = stopped;
		  this.result = result;
		};

		var ResultPrototype = Result.prototype;

		iterate = function (iterable, unboundFunction, options) {
		  var that = options && options.that;
		  var AS_ENTRIES = !!(options && options.AS_ENTRIES);
		  var IS_RECORD = !!(options && options.IS_RECORD);
		  var IS_ITERATOR = !!(options && options.IS_ITERATOR);
		  var INTERRUPTED = !!(options && options.INTERRUPTED);
		  var fn = bind(unboundFunction, that);
		  var iterator, iterFn, index, result, next, step;

		  var stop = function (condition) {
		    var $iterator = iterator;
		    iterator = undefined;
		    if ($iterator) iteratorClose($iterator, 'normal');
		    return new Result(true, condition);
		  };

		  var callFn = function (value) {
		    if (AS_ENTRIES) {
		      anObject(value);
		      return INTERRUPTED ? fn(value[0], value[1], stop) : fn(value[0], value[1]);
		    } return INTERRUPTED ? fn(value, stop) : fn(value);
		  };

		  if (IS_RECORD) {
		    iterator = iterable.iterator;
		  } else if (IS_ITERATOR) {
		    iterator = iterable;
		  } else {
		    iterFn = getIteratorMethod(iterable);
		    if (iterFn === undefined) throw new $TypeError(tryToString(iterable) + ' is not iterable');
		    // optimisation for array iterators
		    if (isArrayIteratorMethod(iterFn)) {
		      for (index = 0; lengthOfArrayLike(iterable) > index; index++) {
		        result = callFn(iterable[index]);
		        if (result && isPrototypeOf(ResultPrototype, result)) return result;
		      } return new Result(false);
		    }
		    iterator = getIterator(iterable, iterFn);
		  }

		  next = IS_RECORD ? iterable.next : iterator.next;
		  while (!(step = anObject(call(next, iterator))).done) {
		    // `IteratorValue` errors should propagate without closing the iterator
		    var value = step.value;
		    try {
		      result = callFn(value);
		    } catch (error) {
		      if (iterator) iteratorClose(iterator, 'throw', error);
		      else throw error;
		    }
		    if (typeof result == 'object' && result && isPrototypeOf(ResultPrototype, result)) return result;
		  } return new Result(false);
		};
		return iterate;
	}

	var hasRequiredEs_iterator_forEach;

	function requireEs_iterator_forEach () {
		if (hasRequiredEs_iterator_forEach) return es_iterator_forEach;
		hasRequiredEs_iterator_forEach = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var iterate = requireIterate();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var forEachWithoutClosingOnEarlyError = iteratorHelperWithoutClosingOnEarlyError('forEach', TypeError);

		// `Iterator.prototype.forEach` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.foreach
		$({ target: 'Iterator', proto: true, real: true, forced: forEachWithoutClosingOnEarlyError }, {
		  forEach: function forEach(fn) {
		    anObject(this);
		    try {
		      aCallable(fn);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (forEachWithoutClosingOnEarlyError) return call(forEachWithoutClosingOnEarlyError, this, fn);

		    var record = getIteratorDirect(this);
		    var counter = 0;
		    iterate(record, function (value) {
		      fn(value, counter++);
		    }, { IS_RECORD: true });
		  }
		});
		return es_iterator_forEach;
	}

	requireEs_iterator_forEach();

	var es_iterator_map = {};

	var hasRequiredEs_iterator_map;

	function requireEs_iterator_map () {
		if (hasRequiredEs_iterator_map) return es_iterator_map;
		hasRequiredEs_iterator_map = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var createIteratorProxy = requireIteratorCreateProxy();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperThrowsOnInvalidIterator = requireIteratorHelperThrowsOnInvalidIterator();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();
		var IS_PURE = requireIsPure();

		var MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator('map', function () { /* empty */ });
		var mapWithoutClosingOnEarlyError = !IS_PURE && !MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR
		  && iteratorHelperWithoutClosingOnEarlyError('map', TypeError);

		var FORCED = IS_PURE || MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR || mapWithoutClosingOnEarlyError;

		var IteratorProxy = createIteratorProxy(function () {
		  var iterator = this.iterator;
		  var result = anObject(call(this.next, iterator));
		  var done = this.done = !!result.done;
		  if (!done) return callWithSafeIterationClosing(iterator, this.mapper, [result.value, this.counter++], true);
		});

		// `Iterator.prototype.map` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.map
		$({ target: 'Iterator', proto: true, real: true, forced: FORCED }, {
		  map: function map(mapper) {
		    anObject(this);
		    try {
		      aCallable(mapper);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (mapWithoutClosingOnEarlyError) return call(mapWithoutClosingOnEarlyError, this, mapper);

		    return new IteratorProxy(getIteratorDirect(this), {
		      mapper: mapper
		    });
		  }
		});
		return es_iterator_map;
	}

	requireEs_iterator_map();

	var es_json_stringify = {};

	var nativeRawJson;
	var hasRequiredNativeRawJson;

	function requireNativeRawJson () {
		if (hasRequiredNativeRawJson) return nativeRawJson;
		hasRequiredNativeRawJson = 1;
		/* eslint-disable es/no-json -- safe */
		var fails = requireFails();
		var enforceInternalState = requireInternalState().enforce;

		nativeRawJson = !fails(function () {
		  var unsafeInt = '9007199254740993';
		  // eslint-disable-next-line es/no-json-rawjson -- feature detection
		  var raw = JSON.rawJSON(unsafeInt);
		  // eslint-disable-next-line es/no-json-israwjson -- feature detection
		  if (!JSON.isRawJSON(raw) || JSON.stringify(raw) !== unsafeInt) return true;
		  // JavaScriptCore in Bun 1.1.43 - 1.2.2 frees the structure of raw JSON objects on a GC that finds no such object alive,
		  // the next raw JSON object is broken or crashes the engine, https://bugs.webkit.org/show_bug.cgi?id=286154
		  // so the checked object stays alive in the state of `JSON`
		  enforceInternalState(JSON).raw = raw;
		});
		return nativeRawJson;
	}

	var isRawJson;
	var hasRequiredIsRawJson;

	function requireIsRawJson () {
		if (hasRequiredIsRawJson) return isRawJson;
		hasRequiredIsRawJson = 1;
		var getBuiltIn = requireGetBuiltIn();
		var isObject = requireIsObject();
		var getInternalState = requireInternalState().get;
		var NATIVE_RAW_JSON = requireNativeRawJson();

		// only a native `JSON.isRawJSON` sees the internal slot of native raw JSON objects
		isRawJson = NATIVE_RAW_JSON ? getBuiltIn('JSON', 'isRawJSON') : function isRawJSON(O) {
		  if (!isObject(O)) return false;
		  var state = getInternalState(O);
		  return !!state && state.type === 'RawJSON';
		};
		return isRawJson;
	}

	var thisNumberValue;
	var hasRequiredThisNumberValue;

	function requireThisNumberValue () {
		if (hasRequiredThisNumberValue) return thisNumberValue;
		hasRequiredThisNumberValue = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// `thisNumberValue` abstract operation
		// https://tc39.es/ecma262/#sec-thisnumbervalue
		thisNumberValue = uncurryThis(1.1.valueOf);
		return thisNumberValue;
	}

	var toString;
	var hasRequiredToString;

	function requireToString () {
		if (hasRequiredToString) return toString;
		hasRequiredToString = 1;
		var fails = requireFails();
		var isObject = requireIsObject();
		var isSymbol = requireIsSymbol();
		var toPrimitive = requireToPrimitive();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		var $Object = Object;
		var $String = String;
		var $TypeError = TypeError;

		// ChakraCore converts `Object(Symbol())` via `String()` without calling `ToPrimitive`
		var BROKEN_BOXED_SYMBOL = USE_SYMBOL_AS_UID && !fails(function () {
		  // eslint-disable-next-line es/no-symbol -- guarded by USE_SYMBOL_AS_UID
		  $String($Object(Symbol('toString detection')));
		});

		toString = function (argument) {
		  if (typeof argument == 'string') return argument;
		  if (BROKEN_BOXED_SYMBOL && isObject(argument)) argument = toPrimitive(argument, 'string');
		  if (isSymbol(argument)) throw new $TypeError('Cannot convert a Symbol value to a string');
		  return $String(argument);
		};
		return toString;
	}

	var hasRequiredEs_json_stringify;

	function requireEs_json_stringify () {
		if (hasRequiredEs_json_stringify) return es_json_stringify;
		hasRequiredEs_json_stringify = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isArray = requireIsArray();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var create = requireObjectCreate();
		var isRawJSON = requireIsRawJson();
		var isSymbol = requireIsSymbol();
		var classof = requireClassofRaw();
		var thisNumberValue = requireThisNumberValue();
		var includes = requireArrayIncludes().includes;
		var hasOwn = requireHasOwnProperty();
		var toString = requireToString();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var uid = requireUid();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var NATIVE_RAW_JSON = requireNativeRawJson();

		var $String = String;
		var $TypeError = TypeError;
		var $stringify = getBuiltIn('JSON', 'stringify');
		var $BigInt = getBuiltIn('BigInt');
		var stringValueOf = uncurryThis(''.valueOf);
		var booleanValueOf = uncurryThis(true.valueOf);
		var bigIntValueOf = $BigInt && uncurryThis($BigInt.prototype.valueOf);
		var exec = uncurryThis(/./.exec);
		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var replace = uncurryThis(''.replace);
		var slice = uncurryThis(''.slice);
		var split = uncurryThis(''.split);
		var stringIndexOf = uncurryThis(''.indexOf);
		var join = uncurryThis([].join);
		var push = uncurryThis([].push);
		var pop = uncurryThis([].pop);
		var numberToString = uncurryThis(1.1.toString);

		var surrogate = /[\uD800-\uDFFF]/;
		var surrogates = /[\uD800-\uDFFF]/g;
		var leadingSurrogates = /^[\uD800-\uDBFF]$/;
		var trailingSurrogates = /^[\uDC00-\uDFFF]$/;
		var digits = /^\d+$/;

		// a placeholder of a raw JSON value
		var RAW_MARK = uid();
		// a prefix of keys of a reordered object, see `createOrderedObject`
		var KEY_MARK = uid();
		// the last key of a reordered object, marks the end of its serialization
		var END_MARK = uid();

		var WRONG_SYMBOLS_CONVERSION = !NATIVE_SYMBOL || fails(function () {
		  var symbol = getBuiltIn('Symbol')('stringify detection');
		  // MS Edge converts symbol values to JSON as {}
		  return $stringify([symbol]) !== '[null]'
		    // WebKit converts symbol values to JSON as null
		    || $stringify({ a: symbol }) !== '{}'
		    // V8 throws on boxed symbols
		    || $stringify(Object(symbol)) !== '{}';
		});

		// https://github.com/tc39/proposal-well-formed-stringify
		var ILL_FORMED_UNICODE = fails(function () {
		  return $stringify('\uDF06\uD834') !== '"\\udf06\\ud834"'
		    || $stringify('\uDEAD') !== '"\\udead"';
		});

		var stringifyWithProperSymbolsConversion = WRONG_SYMBOLS_CONVERSION ? function (it, replacer, space) {
		  return $stringify(it, function (key, value) {
		    var replaced = call(replacer, this, key, value);
		    if (!isSymbol(replaced)) return replaced;
		  }, space);
		} : $stringify;

		var fixIllFormedJSON = function (match, offset, string) {
		  var prev = charAt(string, offset - 1);
		  var next = charAt(string, offset + 1);
		  if (
		    (exec(leadingSurrogates, match) && !exec(trailingSurrogates, next)) ||
		    (exec(trailingSurrogates, match) && !exec(leadingSurrogates, prev))
		  ) {
		    return '\\u' + numberToString(charCodeAt(match, 0), 16);
		  } return match;
		};

		// `PropertyList` of `JSON.stringify`
		// https://tc39.es/ecma262/#sec-json.stringify
		var getPropertyList = function (replacer) {
		  if (!isArray(replacer)) return;
		  var rawLength = lengthOfArrayLike(replacer);
		  var propertyList = [];
		  // A null-prototype set keeps deduplication linear. Prefix keys since Safari <= 5.1 reports
		  // `__proto__` as own before insertion, while Chrome < 28 and NodeJS 0.10 ignore the assignment of `true`.
		  var addedKeys = create(null);
		  for (var i = 0; i < rawLength; i++) {
		    var element = replacer[i];
		    var key;
		    if (typeof element == 'string') key = element;
		    else if (typeof element == 'number' || classof(element) === 'Number' || classof(element) === 'String') key = toString(element);
		    else continue;
		    var addedKey = '$' + key;
		    if (!hasOwn(addedKeys, addedKey)) {
		      addedKeys[addedKey] = true;
		      push(propertyList, key);
		    }
		  }
		  return propertyList;
		};

		// values with such an internal slot are unwrapped by `SerializeJSONProperty` instead of being serialized as objects
		var hasInternalSlot = function (valueOf, it) {
		  try {
		    valueOf(it);
		    return true;
		  } catch (error) {
		    return false;
		  }
		};

		// the slot check is expensive, so it's performed only for the kind reported by the value itself -
		// a value lying about its kind via `Symbol.toStringTag` is serialized as an ordinary object
		var isBoxedPrimitive = function (it) {
		  var kind = classof(it);
		  return (kind === 'Number' && hasInternalSlot(thisNumberValue, it))
		    || (kind === 'String' && hasInternalSlot(stringValueOf, it))
		    || (kind === 'Boolean' && hasInternalSlot(booleanValueOf, it))
		    || (!!bigIntValueOf && kind === 'BigInt' && hasInternalSlot(bigIntValueOf, it));
		};

		// only objects serialized by `SerializeJSONObject` are affected by the property list
		var isSerializedAsObject = function (it) {
		  if (!isObject(it) || isCallable(it) || isArray(it)) return false;
		  try {
		    // polyfilled symbols are objects, but they should be serialized as symbols
		    return !isBoxedPrimitive(it) && !isSymbol(it);
		  // `classof` reads `Symbol.toStringTag` and `isSymbol` could read the prototype, so a proxy could throw -
		  // it has no internal slots and it's not a symbol anyway
		  } catch (error) {
		    return true;
		  }
		};

		// the engine unwraps it in the same order as it would read the original property,
		// so the property is read lazily and `toJSON` is called once and with the original key
		var createElementHolder = function (holder, key) {
		  return {
		    toJSON: function () {
		      var element = holder[key];
		      if (isObject(element) || typeof element == 'bigint') {
		        var elementToJSON = element.toJSON;
		        if (isCallable(elementToJSON)) element = call(elementToJSON, element, key);
		      } return element;
		    }
		  };
		};

		// own keys of objects are sorted - integer-like keys are moved to the beginning, and some old engines
		// skip the own `__proto__` key of a null prototype object in the enumeration (like Firefox < 39)
		// or treat it as the prototype setter, so such keys should be marked and restored in the serialized string
		var getKeyPrefix = function (propertyList) {
		  for (var i = 0, length = propertyList.length; i < length; i++) {
		    var key = propertyList[i];
		    if (key === '__proto__' || exec(digits, key)) return KEY_MARK;
		  } return '';
		};

		// `SerializeJSONObject` iterates the property list, so the value is replaced with an object with keys in this order
		var createOrderedObject = function (value, propertyList, keyPrefix) {
		  // keys are not marked if the property list has neither integer-like keys nor `__proto__`,
		  // so `Object.prototype` with a setter or a non-writable property should not intercept the assignment
		  var ordered = create(null);
		  for (var i = 0, length = propertyList.length; i < length; i++) {
		    var key = propertyList[i];
		    ordered[keyPrefix + key] = createElementHolder(value, key);
		  }
		  ordered[END_MARK] = null;
		  return ordered;
		};

		// `JSON.stringify` method
		// https://tc39.es/ecma262/#sec-json.stringify
		// https://github.com/tc39/proposal-json-parse-with-source
		if ($stringify) $({ target: 'JSON', stat: true, arity: 3, forced: WRONG_SYMBOLS_CONVERSION || ILL_FORMED_UNICODE || !NATIVE_RAW_JSON }, {
		  stringify: function stringify(text, replacer, space) {
		    var replacerFunction = isCallable(replacer) ? replacer : undefined;
		    var propertyList = replacerFunction ? undefined : getPropertyList(replacer);
		    var keyPrefix = propertyList && getKeyPrefix(propertyList);
		    var rawStrings = [];
		    var openObjects = [];
		    var marked = false;
		    var root = true;
		    var rootValue;
		    var gap;

		    // lone surrogates are fixed below in the whole result, so a gap with them is replaced by a control char,
		    // which is escaped everywhere else, and put back after the fix; a boxed string is converted only here
		    if (ILL_FORMED_UNICODE) {
		      if (isObject(space) && hasInternalSlot(stringValueOf, space)) space = $String(space);
		      if (typeof space == 'string' && exec(surrogate, space)) {
		        gap = slice(space, 0, 10);
		        space = '\u0001';
		      }
		    }

		    var json = stringifyWithProperSymbolsConversion(text, function (key, value) {
		      // some old implementations (like WebKit) could pass numbers as keys
		      key = $String(key);

		      if (propertyList) {
		        if (key === END_MARK) {
		          pop(openObjects);
		          return;
		        }
		        // only host objects with an unusual `typeof` could be serialized as objects without reordering,
		        // like `document.all` in IE11
		        if (typeof this != 'object' && !includes(propertyList, key)) return;
		      } else if (replacerFunction) value = call(replacerFunction, this, key, value);

		      if (root) {
		        root = false;
		        rootValue = value;
		      }

		      if (isRawJSON(value)) {
		        if (NATIVE_RAW_JSON) return value;
		        marked = true;
		        return RAW_MARK + (push(rawStrings, value.rawJSON) - 1);
		      }

		      if (propertyList && isSerializedAsObject(value)) {
		        // reordered objects are new each time, so cycles should be detected before the engine does it
		        if (includes(openObjects, value)) throw new $TypeError('Converting circular structure to JSON');
		        var ordered = createOrderedObject(value, propertyList, keyPrefix);
		        push(openObjects, value);
		        if (keyPrefix) marked = true;
		        return ordered;
		      }

		      return value;
		    }, space);

		    // IE8 returns a string instead of `undefined` when the root, after `toJSON` and the replacer, is not serializable
		    if (rootValue === undefined || isSymbol(rootValue) || isCallable(rootValue)) return;

		    if (typeof json != 'string') return json;

		    if (ILL_FORMED_UNICODE) {
		      json = replace(json, surrogates, fixIllFormedJSON);
		      if (gap) json = join(split(json, '\u0001'), gap);
		    }

		    if (!marked) return json;

		    // marks are unique and the serialization doesn't escape them, so they are found as substrings -
		    // the result is not parsed since the gap could contain anything, quotes included
		    var parts = split(join(split(json, KEY_MARK), ''), '"' + RAW_MARK);
		    var result = parts[0];

		    for (var i = 1, length = parts.length; i < length; i++) {
		      var end = stringIndexOf(parts[i], '"');
		      result += rawStrings[slice(parts[i], 0, end)] + slice(parts[i], end + 1);
		    }

		    return result;
		  }
		});
		return es_json_stringify;
	}

	requireEs_json_stringify();

	var es_map_getOrInsert = {};

	var mapHelpers;
	var hasRequiredMapHelpers;

	function requireMapHelpers () {
		if (hasRequiredMapHelpers) return mapHelpers;
		hasRequiredMapHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-map -- safe
		var MapPrototype = Map.prototype;

		mapHelpers = {
		  // eslint-disable-next-line es/no-map -- safe
		  Map: Map,
		  set: uncurryThis(MapPrototype.set),
		  get: uncurryThis(MapPrototype.get),
		  has: uncurryThis(MapPrototype.has),
		  remove: uncurryThis(MapPrototype['delete']),
		  proto: MapPrototype
		};
		return mapHelpers;
	}

	var hasRequiredEs_map_getOrInsert;

	function requireEs_map_getOrInsert () {
		if (hasRequiredEs_map_getOrInsert) return es_map_getOrInsert;
		hasRequiredEs_map_getOrInsert = 1;
		var $ = require_export();
		var MapHelpers = requireMapHelpers();
		var IS_PURE = requireIsPure();

		var get = MapHelpers.get;
		var has = MapHelpers.has;
		var set = MapHelpers.set;

		// `Map.prototype.getOrInsert` method
		// https://tc39.es/ecma262/#sec-map.prototype.getorinsert
		$({ target: 'Map', proto: true, real: true, forced: IS_PURE }, {
		  getOrInsert: function getOrInsert(key, value) {
		    if (has(this, key)) return get(this, key);
		    set(this, key, value);
		    return value;
		  }
		});
		return es_map_getOrInsert;
	}

	requireEs_map_getOrInsert();

	var es_map_getOrInsertComputed = {};

	var hasRequiredEs_map_getOrInsertComputed;

	function requireEs_map_getOrInsertComputed () {
		if (hasRequiredEs_map_getOrInsertComputed) return es_map_getOrInsertComputed;
		hasRequiredEs_map_getOrInsertComputed = 1;
		var $ = require_export();
		var aCallable = requireACallable();
		var MapHelpers = requireMapHelpers();
		var IS_PURE = requireIsPure();

		var get = MapHelpers.get;
		var has = MapHelpers.has;
		var set = MapHelpers.set;

		// `Map.prototype.getOrInsertComputed` method
		// https://tc39.es/ecma262/#sec-map.prototype.getorinsertcomputed
		$({ target: 'Map', proto: true, real: true, forced: IS_PURE }, {
		  getOrInsertComputed: function getOrInsertComputed(key, callbackfn) {
		    var hasKey = has(this, key);
		    aCallable(callbackfn);
		    if (hasKey) return get(this, key);
		    // CanonicalizeKeyedCollectionKey
		    if (key === 0 && 1 / key === -Infinity) key = 0;
		    var value = callbackfn(key);
		    set(this, key, value);
		    return value;
		  }
		});
		return es_map_getOrInsertComputed;
	}

	requireEs_map_getOrInsertComputed();

	var es_regexp_flags = {};

	var regexpFlagsDetection;
	var hasRequiredRegexpFlagsDetection;

	function requireRegexpFlagsDetection () {
		if (hasRequiredRegexpFlagsDetection) return regexpFlagsDetection;
		hasRequiredRegexpFlagsDetection = 1;
		var globalThis = requireGlobalThis();
		var fails = requireFails();

		// babel-minify and Closure Compiler transpiles RegExp('.', 'd') -> /./d and it causes SyntaxError
		var RegExp = globalThis.RegExp;

		var FLAGS_GETTER_IS_CORRECT = !fails(function () {
		  var INDICES_SUPPORT = true;
		  try {
		    RegExp('.', 'd');
		  } catch (error) {
		    INDICES_SUPPORT = false;
		  }

		  var O = {};
		  // modern V8 bug
		  var calls = '';
		  var expected = INDICES_SUPPORT ? 'dgimsy' : 'gimsy';

		  var addGetter = function (key, chr) {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty(O, key, { get: function () {
		      calls += chr;
		      return true;
		    } });
		  };

		  var pairs = {
		    dotAll: 's',
		    global: 'g',
		    ignoreCase: 'i',
		    multiline: 'm',
		    sticky: 'y'
		  };

		  if (INDICES_SUPPORT) pairs.hasIndices = 'd';

		  for (var key in pairs) addGetter(key, pairs[key]);

		  // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		  var result = Object.getOwnPropertyDescriptor(RegExp.prototype, 'flags').get.call(O);

		  return result !== expected || calls !== expected;
		});

		regexpFlagsDetection = { correct: FLAGS_GETTER_IS_CORRECT };
		return regexpFlagsDetection;
	}

	var regexpFlags;
	var hasRequiredRegexpFlags;

	function requireRegexpFlags () {
		if (hasRequiredRegexpFlags) return regexpFlags;
		hasRequiredRegexpFlags = 1;
		var anObject = requireAnObject();

		// `RegExp.prototype.flags` getter implementation
		// https://tc39.es/ecma262/#sec-get-regexp.prototype.flags
		regexpFlags = function () {
		  var that = anObject(this);
		  var result = '';
		  if (that.hasIndices) result += 'd';
		  if (that.global) result += 'g';
		  if (that.ignoreCase) result += 'i';
		  if (that.multiline) result += 'm';
		  if (that.dotAll) result += 's';
		  if (that.unicode) result += 'u';
		  if (that.unicodeSets) result += 'v';
		  if (that.sticky) result += 'y';
		  return result;
		};
		return regexpFlags;
	}

	var hasRequiredEs_regexp_flags;

	function requireEs_regexp_flags () {
		if (hasRequiredEs_regexp_flags) return es_regexp_flags;
		hasRequiredEs_regexp_flags = 1;
		var DESCRIPTORS = requireDescriptors();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var regExpFlagsDetection = requireRegexpFlagsDetection();
		var regExpFlagsGetterImplementation = requireRegexpFlags();

		// `RegExp.prototype.flags` getter
		// https://tc39.es/ecma262/#sec-get-regexp.prototype.flags
		if (DESCRIPTORS && !regExpFlagsDetection.correct) {
		  defineBuiltInAccessor(RegExp.prototype, 'flags', {
		    configurable: true,
		    get: regExpFlagsGetterImplementation
		  });

		  regExpFlagsDetection.correct = true;
		}
		return es_regexp_flags;
	}

	requireEs_regexp_flags();

	var es_set_difference_v2 = {};

	var setHelpers;
	var hasRequiredSetHelpers;

	function requireSetHelpers () {
		if (hasRequiredSetHelpers) return setHelpers;
		hasRequiredSetHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-set -- safe
		var SetPrototype = Set.prototype;

		setHelpers = {
		  // eslint-disable-next-line es/no-set -- safe
		  Set: Set,
		  add: uncurryThis(SetPrototype.add),
		  has: uncurryThis(SetPrototype.has),
		  remove: uncurryThis(SetPrototype['delete']),
		  proto: SetPrototype
		};
		return setHelpers;
	}

	var aSet;
	var hasRequiredASet;

	function requireASet () {
		if (hasRequiredASet) return aSet;
		hasRequiredASet = 1;
		var has = requireSetHelpers().has;

		// Perform ? RequireInternalSlot(M, [[SetData]])
		aSet = function (it) {
		  has(it);
		  return it;
		};
		return aSet;
	}

	var iterateSimple;
	var hasRequiredIterateSimple;

	function requireIterateSimple () {
		if (hasRequiredIterateSimple) return iterateSimple;
		hasRequiredIterateSimple = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();

		iterateSimple = function (record, fn, ITERATOR_INSTEAD_OF_RECORD) {
		  var iterator = ITERATOR_INSTEAD_OF_RECORD ? record : record.iterator;
		  var next = record.next;
		  var step, result;
		  while (!(step = anObject(call(next, iterator))).done) {
		    result = fn(step.value);
		    if (result !== undefined) return result;
		  }
		};
		return iterateSimple;
	}

	var setIterate;
	var hasRequiredSetIterate;

	function requireSetIterate () {
		if (hasRequiredSetIterate) return setIterate;
		hasRequiredSetIterate = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var iterateSimple = requireIterateSimple();
		var SetHelpers = requireSetHelpers();

		var Set = SetHelpers.Set;
		var SetPrototype = SetHelpers.proto;
		var forEach = uncurryThis(SetPrototype.forEach);
		var keys = uncurryThis(SetPrototype.keys);
		var next = keys(new Set()).next;

		setIterate = function (set, fn, interruptible) {
		  return interruptible ? iterateSimple({ iterator: keys(set), next: next }, fn) : forEach(set, fn);
		};
		return setIterate;
	}

	var setClone;
	var hasRequiredSetClone;

	function requireSetClone () {
		if (hasRequiredSetClone) return setClone;
		hasRequiredSetClone = 1;
		var SetHelpers = requireSetHelpers();
		var iterate = requireSetIterate();

		var Set = SetHelpers.Set;
		var add = SetHelpers.add;

		setClone = function (set) {
		  var result = new Set();
		  iterate(set, function (it) {
		    add(result, it);
		  });
		  return result;
		};
		return setClone;
	}

	var setSize;
	var hasRequiredSetSize;

	function requireSetSize () {
		if (hasRequiredSetSize) return setSize;
		hasRequiredSetSize = 1;
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();
		var SetHelpers = requireSetHelpers();

		setSize = uncurryThisAccessor(SetHelpers.proto, 'size', 'get') || function (set) {
		  return set.size;
		};
		return setSize;
	}

	var getSetRecord;
	var hasRequiredGetSetRecord;

	function requireGetSetRecord () {
		if (hasRequiredGetSetRecord) return getSetRecord;
		hasRequiredGetSetRecord = 1;
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var call = requireFunctionCall();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var getIteratorDirect = requireGetIteratorDirect();

		var INVALID_SIZE = 'Invalid size';
		var $RangeError = RangeError;
		var $TypeError = TypeError;

		var SetRecord = function (set, intSize) {
		  this.set = set;
		  this.size = intSize;
		  this.has = aCallable(set.has);
		  this.keys = aCallable(set.keys);
		};

		SetRecord.prototype = {
		  getIterator: function () {
		    return getIteratorDirect(anObject(call(this.keys, this.set)));
		  },
		  includes: function (it) {
		    return call(this.has, this.set, it);
		  }
		};

		// `GetSetRecord` abstract operation
		// https://tc39.es/ecma262/#sec-getsetrecord
		getSetRecord = function (obj) {
		  anObject(obj);
		  var numSize = +obj.size;
		  // NOTE: If size is undefined, then numSize will be NaN
		  // eslint-disable-next-line no-self-compare -- NaN check
		  if (numSize !== numSize) throw new $TypeError(INVALID_SIZE);
		  var intSize = toIntegerOrInfinity(numSize);
		  if (intSize < 0) throw new $RangeError(INVALID_SIZE);
		  return new SetRecord(obj, intSize);
		};
		return getSetRecord;
	}

	var setDifference;
	var hasRequiredSetDifference;

	function requireSetDifference () {
		if (hasRequiredSetDifference) return setDifference;
		hasRequiredSetDifference = 1;
		var aSet = requireASet();
		var SetHelpers = requireSetHelpers();
		var clone = requireSetClone();
		var size = requireSetSize();
		var getSetRecord = requireGetSetRecord();
		var iterateSet = requireSetIterate();
		var iterateSimple = requireIterateSimple();

		var has = SetHelpers.has;
		var remove = SetHelpers.remove;

		// `Set.prototype.difference` method
		// https://tc39.es/ecma262/#sec-set.prototype.difference
		setDifference = function difference(other) {
		  var O = aSet(this);
		  var otherRec = getSetRecord(other);
		  var result = clone(O);
		  if (size(result) <= otherRec.size) iterateSet(result, function (e) {
		    if (otherRec.includes(e)) remove(result, e);
		  });
		  else iterateSimple(otherRec.getIterator(), function (e) {
		    if (has(result, e)) remove(result, e);
		  });
		  return result;
		};
		return setDifference;
	}

	var setMethodAcceptSetLike;
	var hasRequiredSetMethodAcceptSetLike;

	function requireSetMethodAcceptSetLike () {
		if (hasRequiredSetMethodAcceptSetLike) return setMethodAcceptSetLike;
		hasRequiredSetMethodAcceptSetLike = 1;
		/* eslint-disable unicorn/no-collection-bracket-access -- call the Set method under test by name */
		var getBuiltIn = requireGetBuiltIn();

		var createSetLike = function (size) {
		  return {
		    size: size,
		    has: function () {
		      return false;
		    },
		    keys: function () {
		      return {
		        next: function () {
		          return { done: true };
		        }
		      };
		    }
		  };
		};

		// a method using `keys` of a set-like object calls it without arguments and throws on a primitive result of its `next`
		// WebKit ~ Safari 26.2 - 26.6 and Bun 1.2.23 - 1.3.11 accept a primitive result of `keys().next()`
		// https://bugs.webkit.org/show_bug.cgi?id=309961
		// WebKit ~ Safari < 18.4 and Bun < 1.1.31 pass an argument to `keys`
		// https://bugs.webkit.org/show_bug.cgi?id=280952
		var keysProtocolIsCorrect = function (Set, name) {
		  var keysArguments = -1;
		  var nextCalls = 0;
		  try {
		    new Set([1])[name]({
		      size: 0,
		      has: function () {
		        return false;
		      },
		      keys: function () {
		        keysArguments = arguments.length;
		        return {
		          next: function () {
		            return nextCalls++ ? { done: true } : 1;
		          }
		        };
		      }
		    });
		  } catch (error) {
		    return !keysArguments && nextCalls === 1;
		  }
		  return false;
		};

		setMethodAcceptSetLike = function (name, callback) {
		  var Set = getBuiltIn('Set');
		  try {
		    new Set()[name](createSetLike(0));
		    try {
		      // late spec change, early WebKit ~ Safari 17 implementation does not pass it
		      // https://github.com/tc39/proposal-set-methods/pull/88
		      // also covered engines with
		      // https://bugs.webkit.org/show_bug.cgi?id=272679
		      new Set()[name](createSetLike(-1));
		      return false;
		    } catch (error2) {
		      // `isSubsetOf` does not use `keys`
		      if (name !== 'isSubsetOf' && !keysProtocolIsCorrect(Set, name)) return false;
		      if (!callback) return true;
		      // V8 ~ Chrome < 128 and NodeJS < 22.10 convert an infinite size of a set-like object to int32
		      // https://issues.chromium.org/issues/351332634
		      // V8 ~ Chrome < 130 and NodeJS < 24.0 convert a finite size of a set-like object to int32
		      // https://issues.chromium.org/issues/365705851
		      return callback(new Set([1, 2])[name]({
		        // 2 ** 32, converted to 0 like `Infinity` in V8 ~ Chrome < 128
		        size: 4294967296,
		        has: function () {
		          return true;
		        },
		        keys: function () {
		          throw new Error('e');
		        }
		      }));
		    }
		  } catch (error) {
		    return false;
		  }
		};
		return setMethodAcceptSetLike;
	}

	var hasRequiredEs_set_difference_v2;

	function requireEs_set_difference_v2 () {
		if (hasRequiredEs_set_difference_v2) return es_set_difference_v2;
		hasRequiredEs_set_difference_v2 = 1;
		var $ = require_export();
		var difference = requireSetDifference();
		var fails = requireFails();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var SET_LIKE_INCORRECT_BEHAVIOR = !setMethodAcceptSetLike('difference', function (result) {
		  return result.size === 0;
		});

		var FORCED = SET_LIKE_INCORRECT_BEHAVIOR || fails(function () {
		  // https://bugs.webkit.org/show_bug.cgi?id=288595
		  var setLike = {
		    size: 1,
		    has: function () { return true; },
		    keys: function () {
		      var index = 0;
		      return {
		        next: function () {
		          var done = index++ > 1;
		          if (baseSet.has(1)) baseSet.clear();
		          return { done: done, value: 2 };
		        }
		      };
		    }
		  };
		  // eslint-disable-next-line es/no-set, unicorn/no-invalid-argument-count -- testing
		  var baseSet = new Set([1, 2, 3, 4]);
		  // eslint-disable-next-line es/no-set-prototype-difference -- testing
		  return baseSet.difference(setLike).size !== 3;
		}) || fails(function () {
		  // V8 < 13.1 and some polyfills iterate the receiver instead of its copy in the `has` branch
		  // https://issues.chromium.org/issues/364871808
		  // eslint-disable-next-line es/no-set, unicorn/no-invalid-argument-count -- testing
		  var baseSet = new Set([1, 2, 3]);
		  var calls = 0;
		  // eslint-disable-next-line es/no-set-prototype-difference -- testing
		  return baseSet.difference({
		    size: 10,
		    has: function () {
		      calls++;
		      baseSet.clear();
		      return false;
		    },
		    keys: function () { /* empty */ }
		  }).size !== 3 || calls !== 3;
		});

		// `Set.prototype.difference` method
		// https://tc39.es/ecma262/#sec-set.prototype.difference
		$({ target: 'Set', proto: true, real: true, forced: FORCED }, {
		  difference: difference
		});
		return es_set_difference_v2;
	}

	requireEs_set_difference_v2();

	var es_set_intersection_v2 = {};

	var setIntersection;
	var hasRequiredSetIntersection;

	function requireSetIntersection () {
		if (hasRequiredSetIntersection) return setIntersection;
		hasRequiredSetIntersection = 1;
		var aSet = requireASet();
		var SetHelpers = requireSetHelpers();
		var size = requireSetSize();
		var getSetRecord = requireGetSetRecord();
		var iterateSet = requireSetIterate();
		var iterateSimple = requireIterateSimple();

		var Set = SetHelpers.Set;
		var add = SetHelpers.add;
		var has = SetHelpers.has;

		// `Set.prototype.intersection` method
		// https://tc39.es/ecma262/#sec-set.prototype.intersection
		setIntersection = function intersection(other) {
		  var O = aSet(this);
		  var otherRec = getSetRecord(other);
		  var result = new Set();

		  if (size(O) > otherRec.size) {
		    iterateSimple(otherRec.getIterator(), function (e) {
		      if (has(O, e)) add(result, e);
		    });
		  } else {
		    iterateSet(O, function (e) {
		      if (otherRec.includes(e)) add(result, e);
		    });
		  }

		  return result;
		};
		return setIntersection;
	}

	var hasRequiredEs_set_intersection_v2;

	function requireEs_set_intersection_v2 () {
		if (hasRequiredEs_set_intersection_v2) return es_set_intersection_v2;
		hasRequiredEs_set_intersection_v2 = 1;
		var $ = require_export();
		var fails = requireFails();
		var intersection = requireSetIntersection();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var INCORRECT = !setMethodAcceptSetLike('intersection', function (result) {
		  return result.size === 2 && result.has(1) && result.has(2);
		}) || fails(function () {
		  // eslint-disable-next-line es/no-array-from, es/no-set, es/no-set-prototype-intersection, unicorn/no-invalid-argument-count -- testing
		  return String(Array.from(new Set([1, 2, 3]).intersection(new Set([3, 2])))) !== '3,2';
		});

		// `Set.prototype.intersection` method
		// https://tc39.es/ecma262/#sec-set.prototype.intersection
		$({ target: 'Set', proto: true, real: true, forced: INCORRECT }, {
		  intersection: intersection
		});
		return es_set_intersection_v2;
	}

	requireEs_set_intersection_v2();

	var es_set_isDisjointFrom_v2 = {};

	var setIsDisjointFrom;
	var hasRequiredSetIsDisjointFrom;

	function requireSetIsDisjointFrom () {
		if (hasRequiredSetIsDisjointFrom) return setIsDisjointFrom;
		hasRequiredSetIsDisjointFrom = 1;
		var aSet = requireASet();
		var has = requireSetHelpers().has;
		var size = requireSetSize();
		var getSetRecord = requireGetSetRecord();
		var iterateSet = requireSetIterate();
		var iterateSimple = requireIterateSimple();
		var iteratorClose = requireIteratorClose();

		// `Set.prototype.isDisjointFrom` method
		// https://tc39.es/ecma262/#sec-set.prototype.isdisjointfrom
		setIsDisjointFrom = function isDisjointFrom(other) {
		  var O = aSet(this);
		  var otherRec = getSetRecord(other);
		  if (size(O) <= otherRec.size) return iterateSet(O, function (e) {
		    if (otherRec.includes(e)) return false;
		  }, true) !== false;
		  var iterator = otherRec.getIterator();
		  return iterateSimple(iterator, function (e) {
		    if (has(O, e)) return iteratorClose(iterator.iterator, 'normal', false);
		  }) !== false;
		};
		return setIsDisjointFrom;
	}

	var hasRequiredEs_set_isDisjointFrom_v2;

	function requireEs_set_isDisjointFrom_v2 () {
		if (hasRequiredEs_set_isDisjointFrom_v2) return es_set_isDisjointFrom_v2;
		hasRequiredEs_set_isDisjointFrom_v2 = 1;
		var $ = require_export();
		var isDisjointFrom = requireSetIsDisjointFrom();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var INCORRECT = !setMethodAcceptSetLike('isDisjointFrom', function (result) {
		  return !result;
		});

		// `Set.prototype.isDisjointFrom` method
		// https://tc39.es/ecma262/#sec-set.prototype.isdisjointfrom
		$({ target: 'Set', proto: true, real: true, forced: INCORRECT }, {
		  isDisjointFrom: isDisjointFrom
		});
		return es_set_isDisjointFrom_v2;
	}

	requireEs_set_isDisjointFrom_v2();

	var es_set_isSubsetOf_v2 = {};

	var setIsSubsetOf;
	var hasRequiredSetIsSubsetOf;

	function requireSetIsSubsetOf () {
		if (hasRequiredSetIsSubsetOf) return setIsSubsetOf;
		hasRequiredSetIsSubsetOf = 1;
		var aSet = requireASet();
		var size = requireSetSize();
		var iterate = requireSetIterate();
		var getSetRecord = requireGetSetRecord();

		// `Set.prototype.isSubsetOf` method
		// https://tc39.es/ecma262/#sec-set.prototype.issubsetof
		setIsSubsetOf = function isSubsetOf(other) {
		  var O = aSet(this);
		  var otherRec = getSetRecord(other);
		  if (size(O) > otherRec.size) return false;
		  return iterate(O, function (e) {
		    if (!otherRec.includes(e)) return false;
		  }, true) !== false;
		};
		return setIsSubsetOf;
	}

	var hasRequiredEs_set_isSubsetOf_v2;

	function requireEs_set_isSubsetOf_v2 () {
		if (hasRequiredEs_set_isSubsetOf_v2) return es_set_isSubsetOf_v2;
		hasRequiredEs_set_isSubsetOf_v2 = 1;
		var $ = require_export();
		var isSubsetOf = requireSetIsSubsetOf();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var INCORRECT = !setMethodAcceptSetLike('isSubsetOf', function (result) {
		  return result;
		});

		// `Set.prototype.isSubsetOf` method
		// https://tc39.es/ecma262/#sec-set.prototype.issubsetof
		$({ target: 'Set', proto: true, real: true, forced: INCORRECT }, {
		  isSubsetOf: isSubsetOf
		});
		return es_set_isSubsetOf_v2;
	}

	requireEs_set_isSubsetOf_v2();

	var es_set_isSupersetOf_v2 = {};

	var setIsSupersetOf;
	var hasRequiredSetIsSupersetOf;

	function requireSetIsSupersetOf () {
		if (hasRequiredSetIsSupersetOf) return setIsSupersetOf;
		hasRequiredSetIsSupersetOf = 1;
		var aSet = requireASet();
		var has = requireSetHelpers().has;
		var size = requireSetSize();
		var getSetRecord = requireGetSetRecord();
		var iterateSimple = requireIterateSimple();
		var iteratorClose = requireIteratorClose();

		// `Set.prototype.isSupersetOf` method
		// https://tc39.es/ecma262/#sec-set.prototype.issupersetof
		setIsSupersetOf = function isSupersetOf(other) {
		  var O = aSet(this);
		  var otherRec = getSetRecord(other);
		  if (size(O) < otherRec.size) return false;
		  var iterator = otherRec.getIterator();
		  return iterateSimple(iterator, function (e) {
		    if (!has(O, e)) return iteratorClose(iterator.iterator, 'normal', false);
		  }) !== false;
		};
		return setIsSupersetOf;
	}

	var hasRequiredEs_set_isSupersetOf_v2;

	function requireEs_set_isSupersetOf_v2 () {
		if (hasRequiredEs_set_isSupersetOf_v2) return es_set_isSupersetOf_v2;
		hasRequiredEs_set_isSupersetOf_v2 = 1;
		var $ = require_export();
		var isSupersetOf = requireSetIsSupersetOf();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var INCORRECT = !setMethodAcceptSetLike('isSupersetOf', function (result) {
		  return !result;
		});

		// `Set.prototype.isSupersetOf` method
		// https://tc39.es/ecma262/#sec-set.prototype.issupersetof
		$({ target: 'Set', proto: true, real: true, forced: INCORRECT }, {
		  isSupersetOf: isSupersetOf
		});
		return es_set_isSupersetOf_v2;
	}

	requireEs_set_isSupersetOf_v2();

	var es_set_symmetricDifference_v2 = {};

	var setSymmetricDifference;
	var hasRequiredSetSymmetricDifference;

	function requireSetSymmetricDifference () {
		if (hasRequiredSetSymmetricDifference) return setSymmetricDifference;
		hasRequiredSetSymmetricDifference = 1;
		var aSet = requireASet();
		var SetHelpers = requireSetHelpers();
		var clone = requireSetClone();
		var getSetRecord = requireGetSetRecord();
		var iterateSimple = requireIterateSimple();

		var add = SetHelpers.add;
		var has = SetHelpers.has;
		var remove = SetHelpers.remove;

		// `Set.prototype.symmetricDifference` method
		// https://tc39.es/ecma262/#sec-set.prototype.symmetricdifference
		setSymmetricDifference = function symmetricDifference(other) {
		  var O = aSet(this);
		  var keysIter = getSetRecord(other).getIterator();
		  var result = clone(O);
		  iterateSimple(keysIter, function (e) {
		    if (has(O, e)) remove(result, e);
		    else add(result, e);
		  });
		  return result;
		};
		return setSymmetricDifference;
	}

	var setMethodGetKeysBeforeCloningDetection;
	var hasRequiredSetMethodGetKeysBeforeCloningDetection;

	function requireSetMethodGetKeysBeforeCloningDetection () {
		if (hasRequiredSetMethodGetKeysBeforeCloningDetection) return setMethodGetKeysBeforeCloningDetection;
		hasRequiredSetMethodGetKeysBeforeCloningDetection = 1;
		// Should get iterator record of a set-like object before cloning this
		// https://bugs.webkit.org/show_bug.cgi?id=289430
		// https://issues.chromium.org/issues/352690887
		setMethodGetKeysBeforeCloningDetection = function (METHOD_NAME) {
		  try {
		    // eslint-disable-next-line es/no-set -- needed for test
		    var baseSet = new Set();
		    var setLike = {
		      size: 0,
		      has: function () { return true; },
		      keys: function () {
		        // eslint-disable-next-line es/no-object-defineproperty -- needed for test
		        return Object.defineProperty({}, 'next', {
		          get: function () {
		            baseSet.clear();
		            baseSet.add(4);
		            return function () {
		              return { done: true };
		            };
		          }
		        });
		      }
		    };
		    var result = baseSet[METHOD_NAME](setLike);

		    return result.size === 1 && result.values().next().value === 4;
		  } catch (error) {
		    return false;
		  }
		};
		return setMethodGetKeysBeforeCloningDetection;
	}

	var hasRequiredEs_set_symmetricDifference_v2;

	function requireEs_set_symmetricDifference_v2 () {
		if (hasRequiredEs_set_symmetricDifference_v2) return es_set_symmetricDifference_v2;
		hasRequiredEs_set_symmetricDifference_v2 = 1;
		var $ = require_export();
		var symmetricDifference = requireSetSymmetricDifference();
		var setMethodGetKeysBeforeCloning = requireSetMethodGetKeysBeforeCloningDetection();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var FORCED = !setMethodAcceptSetLike('symmetricDifference') || !setMethodGetKeysBeforeCloning('symmetricDifference');

		// `Set.prototype.symmetricDifference` method
		// https://tc39.es/ecma262/#sec-set.prototype.symmetricdifference
		$({ target: 'Set', proto: true, real: true, forced: FORCED }, {
		  symmetricDifference: symmetricDifference
		});
		return es_set_symmetricDifference_v2;
	}

	requireEs_set_symmetricDifference_v2();

	var es_set_union_v2 = {};

	var setUnion;
	var hasRequiredSetUnion;

	function requireSetUnion () {
		if (hasRequiredSetUnion) return setUnion;
		hasRequiredSetUnion = 1;
		var aSet = requireASet();
		var add = requireSetHelpers().add;
		var clone = requireSetClone();
		var getSetRecord = requireGetSetRecord();
		var iterateSimple = requireIterateSimple();

		// `Set.prototype.union` method
		// https://tc39.es/ecma262/#sec-set.prototype.union
		setUnion = function union(other) {
		  var O = aSet(this);
		  var keysIter = getSetRecord(other).getIterator();
		  var result = clone(O);
		  iterateSimple(keysIter, function (it) {
		    add(result, it);
		  });
		  return result;
		};
		return setUnion;
	}

	var hasRequiredEs_set_union_v2;

	function requireEs_set_union_v2 () {
		if (hasRequiredEs_set_union_v2) return es_set_union_v2;
		hasRequiredEs_set_union_v2 = 1;
		var $ = require_export();
		var union = requireSetUnion();
		var setMethodGetKeysBeforeCloning = requireSetMethodGetKeysBeforeCloningDetection();
		var setMethodAcceptSetLike = requireSetMethodAcceptSetLike();

		var FORCED = !setMethodAcceptSetLike('union') || !setMethodGetKeysBeforeCloning('union');

		// `Set.prototype.union` method
		// https://tc39.es/ecma262/#sec-set.prototype.union
		$({ target: 'Set', proto: true, real: true, forced: FORCED }, {
		  union: union
		});
		return es_set_union_v2;
	}

	requireEs_set_union_v2();

	var es_string_replace = {};

	var es_regexp_exec = {};

	var regexpNativeSource;
	var hasRequiredRegexpNativeSource;

	function requireRegexpNativeSource () {
		if (hasRequiredRegexpNativeSource) return regexpNativeSource;
		hasRequiredRegexpNativeSource = 1;
		var DESCRIPTORS = requireDescriptors();
		var defineProperty = requireObjectDefineProperty().f;
		var fails = requireFails();
		var uncurryThis = requireFunctionUncurryThis();
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();

		var RegExpPrototype = RegExp.prototype;
		var getSource = uncurryThisAccessor(RegExpPrototype, 'source', 'get');
		var toSource;

		// Rhino accepts an own getter, and its native toSource still reads the current matcher after compile.
		if (!getSource && DESCRIPTORS && !fails(function () {
		  var re = /a/;
		  defineProperty(re, 'source', { configurable: true, get: function () { return 'b'; } });
		  // eslint-disable-next-line es/no-nonstandard-regexp-prototype-properties -- Rhino's native matcher
		  toSource = uncurryThis(RegExpPrototype.toSource);
		  return re.source !== 'b' || toSource(re) !== '/a/';
		})) {
		  var slice = uncurryThis(''.slice);
		  var lastIndexOf = uncurryThis(''.lastIndexOf);
		  getSource = function (re) {
		    var literal = toSource(re);
		    return slice(literal, 1, lastIndexOf(literal, '/'));
		  };
		}

		regexpNativeSource = getSource;
		return regexpNativeSource;
	}

	var regexpGetSource;
	var hasRequiredRegexpGetSource;

	function requireRegexpGetSource () {
		if (hasRequiredRegexpGetSource) return regexpGetSource;
		hasRequiredRegexpGetSource = 1;
		var getInternalState = requireInternalState().get;
		var nativeSource = requireRegexpNativeSource();

		var RegExpPrototype = RegExp.prototype;

		// The native matcher only knows the translated pattern when named groups are emulated.
		regexpGetSource = function (it) {
		  var rawSource = getInternalState(it).rawSource;
		  if (rawSource) return rawSource;
		  if (nativeSource && it !== RegExpPrototype) try {
		    return nativeSource(it);
		  } catch (error) { /* RegExp-like object */ }
		  return it.source;
		};
		return regexpGetSource;
	}

	var regexpStickyHelpers;
	var hasRequiredRegexpStickyHelpers;

	function requireRegexpStickyHelpers () {
		if (hasRequiredRegexpStickyHelpers) return regexpStickyHelpers;
		hasRequiredRegexpStickyHelpers = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('a', 'y') -> /a/y and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		var UNSUPPORTED_Y = fails(function () {
		  var re = $RegExp('a', 'y');
		  re.lastIndex = 2;
		  return re.exec('abcd') !== null;
		});

		// UC Browser bug
		// https://github.com/zloirock/core-js/issues/1008
		var MISSED_STICKY = UNSUPPORTED_Y || fails(function () {
		  return !$RegExp('a', 'y').sticky;
		});

		var BROKEN_CARET = UNSUPPORTED_Y || fails(function () {
		  // https://bugzilla.mozilla.org/show_bug.cgi?id=773687
		  var re = $RegExp('^r', 'gy');
		  re.lastIndex = 2;
		  if (re.exec('str') !== null) return true;
		  // older core-js sticky emulation matched empty patterns past the end of the string
		  re = $RegExp('(?:)', 'gy');
		  re.lastIndex = 2;
		  return re.exec('a') !== null;
		});

		regexpStickyHelpers = {
		  BROKEN_CARET: BROKEN_CARET,
		  MISSED_STICKY: MISSED_STICKY,
		  UNSUPPORTED_Y: UNSUPPORTED_Y
		};
		return regexpStickyHelpers;
	}

	var regexpUnsupportedDotAll;
	var hasRequiredRegexpUnsupportedDotAll;

	function requireRegexpUnsupportedDotAll () {
		if (hasRequiredRegexpUnsupportedDotAll) return regexpUnsupportedDotAll;
		hasRequiredRegexpUnsupportedDotAll = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('.', 's') -> /./s and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		regexpUnsupportedDotAll = fails(function () {
		  var re = $RegExp('.', 's');
		  return !(re.dotAll && re.test('\n') && re.flags === 's');
		});
		return regexpUnsupportedDotAll;
	}

	var regexpUnsupportedNcg;
	var hasRequiredRegexpUnsupportedNcg;

	function requireRegexpUnsupportedNcg () {
		if (hasRequiredRegexpUnsupportedNcg) return regexpUnsupportedNcg;
		hasRequiredRegexpUnsupportedNcg = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('(?<a>b)', 'g') -> /(?<a>b)/g and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		regexpUnsupportedNcg = fails(function () {
		  var re = $RegExp('(?<a>b)', 'g');
		  return re.exec('b').groups.a !== 'b' ||
		    'b'.replace(re, '$<a>c') !== 'bc';
		});
		return regexpUnsupportedNcg;
	}

	var regexpExec;
	var hasRequiredRegexpExec;

	function requireRegexpExec () {
		if (hasRequiredRegexpExec) return regexpExec;
		hasRequiredRegexpExec = 1;
		/* eslint-disable regexp/no-empty-capturing-group, regexp/no-empty-group, regexp/no-lazy-ends -- testing */
		/* eslint-disable regexp/no-useless-quantifier -- testing */
		var globalThis = requireGlobalThis();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var classof = requireClassofRaw();
		var fails = requireFails();
		var toLength = requireToLength();
		var toString = requireToString();
		var regexpFlags = requireRegexpFlags();
		var getRegExpSource = requireRegexpGetSource();
		var stickyHelpers = requireRegexpStickyHelpers();
		var shared = requireShared();
		var create = requireObjectCreate();
		var createProperty = requireCreateProperty();
		var getOwnPropertyDescriptorModule = requireObjectGetOwnPropertyDescriptor();
		var InternalStateModule = requireInternalState();
		var UNSUPPORTED_DOT_ALL = requireRegexpUnsupportedDotAll();
		var UNSUPPORTED_NCG = requireRegexpUnsupportedNcg();

		var enforceInternalState = InternalStateModule.enforce;
		var getInternalState = InternalStateModule.get;
		var nativeReplace = shared('native-string-replace', String.prototype.replace);
		var nativeExec = RegExp.prototype.exec;
		var patchedExec = nativeExec;
		var charAt = uncurryThis(''.charAt);
		var indexOf = uncurryThis(''.indexOf);
		var replace = uncurryThis(''.replace);
		var stringSlice = uncurryThis(''.slice);

		var UPDATES_LAST_INDEX_WRONG = (function () {
		  var re1 = /a/;
		  var re2 = /b*/g;
		  call(nativeExec, re1, 'a');
		  call(nativeExec, re2, 'a');
		  return re1.lastIndex !== 0 || re2.lastIndex !== 0;
		})();

		var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;

		// nonparticipating capturing group, copied from es5-shim's String#split patch.
		var NPCG_INCLUDED = /()??/.exec('')[1] !== undefined;

		var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;

		var setGroups = function (re, groups) {
		  var object = re.groups = create(null);
		  for (var i = 0; i < groups.length; i++) {
		    var group = groups[i];
		    var name = group[0];
		    // Assignment to `__proto__` loses the capture in Safari <= 5.1, Chrome < 28 and NodeJS 0.10.
		    // Chrome 25-27 also forbids redefining `__proto__`, so the capture is still lost there.
		    if (name !== '__proto__' || !getOwnPropertyDescriptorModule.f(object, name)) {
		      createProperty(object, name, re[group[1]]);
		    }
		  }
		};

		var nativeExecState = getInternalState(nativeExec);

		// reuse an already-installed compatible core-js wrapper; upgrade an older core-js wrapper even if feature probes pass
		if ((PATCH || nativeExecState.source) && !nativeExecState.patchedRegExpExec) {
		  // V8 4.9-5.6 and Rhino 1.7.15-1.8.1 can skip ahead with `$`, Safari 10-11.0 with alternatives of different lengths.
		  var BROKEN_STICKY_POSITION = !UNSUPPORTED_Y && fails(function () {
		    var $RegExp = globalThis.RegExp;
		    return call(nativeExec, $RegExp('$', 'y'), 'ab') !== null ||
		      call(nativeExec, $RegExp('a|bc', 'y'), 'xa') !== null;
		  });

		  // Keep the original RegExp receiver check across copies of core-js.
		  shared('native-regexp-exec', nativeExec);
		  // returns `false` (instead of `null`) when an unanchored search exhausted the remainder of the string
		  var execInternal = function (re, string) {
		    var state = getInternalState(re);
		    var str = toString(string);
		    var raw = state.raw;
		    var result, reCopy, lastIndex, source, prev;

		    if (raw) {
		      raw.lastIndex = re.lastIndex;
		      result = execInternal(raw, str);
		      // only a global or sticky regexp writes `lastIndex`, so a frozen one without these flags keeps working
		      // the state covers UC Browser, where a working native `y` flag is not observable via `.sticky`
		      if (raw.global || raw.sticky || state.sticky) re.lastIndex = raw.lastIndex;

		      if (result && state.groups) setGroups(result, state.groups);

		      return result;
		    }

		    var sticky = UNSUPPORTED_Y && re.sticky;
		    var flags = call(regexpFlags, re);
		    var strCopy = str;

		    if (sticky || NPCG_INCLUDED) source = getRegExpSource(re);
		    if (sticky) {
		      if (re.lastIndex > str.length) {
		        re.lastIndex = 0;
		        return null;
		      }
		      flags = replace(flags, 'y', '');
		      if (indexOf(flags, 'g') === -1) {
		        flags += 'g';
		      }

		      strCopy = stringSlice(str, re.lastIndex);
		      // the previous character keeps the left context of the position for `^`, `\b` and `\B`
		      if (re.lastIndex > 0) {
		        prev = charAt(str, re.lastIndex - 1);
		        source = '[\\s\\S](?:' + source + ')';
		        // replace a leading surrogate so it does not pair with a trailing one at `lastIndex` under the `u` flag
		        strCopy = (prev >= '\uD800' && prev <= '\uDBFF' ? ' ' : prev) + strCopy;
		      }
		      // ^(? + rx + ) is needed, in combination with some str slicing, to
		      // simulate the 'y' flag.
		      reCopy = new RegExp('^(?:' + source + ')', flags);
		    }

		    if (NPCG_INCLUDED) {
		      reCopy = new RegExp('^' + source + '$(?!\\s)', flags);
		    }
		    var checkPosition = BROKEN_STICKY_POSITION && indexOf(flags, 'y') !== -1;
		    if (checkPosition) {
		      // Convert an object only once, before the native exec reads lastIndex.
		      var rawLastIndex = re.lastIndex;
		      lastIndex = toLength(rawLastIndex);
		      if (lastIndex !== rawLastIndex && classof(re) === 'RegExp') re.lastIndex = lastIndex;
		    } else if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;

		    var match = call(nativeExec, sticky ? reCopy : re, strCopy);

		    // Under `u`, a match can start before lastIndex if it points into a surrogate pair.
		    if (checkPosition && match && match.index > lastIndex) {
		      re.lastIndex = 0;
		      return null;
		    }
		    if (sticky) {
		      // with the `m` flag, the leading `^` matches also at the start of later lines
		      if (match && match.index > 0) match = null;
		      if (match) {
		        match.input = str;
		        match[0] = stringSlice(match[0], prev ? 1 : 0);
		        match.index = re.lastIndex;
		        re.lastIndex += match[0].length;
		      } else re.lastIndex = 0;
		    } else if (UPDATES_LAST_INDEX_WRONG && match) {
		      re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
		    }
		    if (NPCG_INCLUDED && match && match.length > 1) {
		      // Fix browsers whose `exec` methods don't consistently return `undefined`
		      // for NPCG, like IE8. NOTE: This doesn't work for /(.?)?/
		      call(nativeReplace, match[0], reCopy, function () {
		        for (var i = 1; i < arguments.length - 2; i++) {
		          if (arguments[i] === undefined) match[i] = undefined;
		        }
		      });
		    }

		    if (match && state.groups) setGroups(match, state.groups);

		    return match || (UNSUPPORTED_Y && !sticky ? false : null);
		  };
		  patchedExec = function exec(string) {
		    return execInternal(this, string) || null;
		  };
		  var execState = enforceInternalState(patchedExec);
		  execState.patchedRegExpExec = execInternal;
		  execState.skipsLastIndex = BROKEN_STICKY_POSITION;
		}

		regexpExec = patchedExec;
		return regexpExec;
	}

	var hasRequiredEs_regexp_exec;

	function requireEs_regexp_exec () {
		if (hasRequiredEs_regexp_exec) return es_regexp_exec;
		hasRequiredEs_regexp_exec = 1;
		var $ = require_export();
		var exec = requireRegexpExec();
		var isCallable = requireIsCallable();
		var getInternalState = requireInternalState().get;

		var current = /./.exec;

		var FORCED = current !== exec && !(isCallable(current) && getInternalState(current).patchedRegExpExec);

		// `RegExp.prototype.exec` method
		// https://tc39.es/ecma262/#sec-regexp.prototype.exec
		// do not overwrite a compatible core-js wrapper installed after `internals/regexp-exec` was cached
		$({ target: 'RegExp', proto: true, forced: FORCED }, {
		  exec: exec
		});
		return es_regexp_exec;
	}

	var regexpExecAbstract = {exports: {}};

	var hasRequiredRegexpExecAbstract;

	function requireRegexpExecAbstract () {
		if (hasRequiredRegexpExecAbstract) return regexpExecAbstract.exports;
		hasRequiredRegexpExecAbstract = 1;
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var classof = requireClassofRaw();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var getInternalState = requireInternalState().get;
		var regexpExec = requireRegexpExec();

		var $TypeError = TypeError;
		var RegExpPrototype = RegExp.prototype;
		var IS_PATCHED = !!getInternalState(regexpExec).patchedRegExpExec;
		var indexOf = uncurryThis(''.indexOf);

		var isSharedLegacyExec = function (exec, state) {
		  if (!IS_PATCHED || !isCallable(exec)) return false;
		  state = state || getInternalState(exec);
		  return !state.patchedRegExpExec &&
		    typeof state.source == 'string' &&
		    indexOf(state.source, 'function exec(') !== -1 &&
		    (getOwnPropertyDescriptor(RegExpPrototype, 'exec') || {}).value === exec;
		};

		// `RegExpExec` abstract operation
		// https://tc39.es/ecma262/#sec-regexpexec
		// when `stopOnGlobalNull` is truthy, returns `false` if our built-in `exec` exhausted a non-sticky search
		var regExpExec = regexpExecAbstract.exports = function (R, S, stopOnGlobalNull) {
		  var exec = R.exec;
		  if (!isCallable(exec)) {
		    if (classof(R) !== 'RegExp') throw new $TypeError('RegExp#exec called on incompatible receiver');
		    exec = regexpExec;
		  } else if (exec !== regexpExec && isSharedLegacyExec(exec) && !hasOwn(R, 'exec')) {
		    // if an older core-js copy (>= 3.7.0, or without WeakMap) replaced `RegExp.prototype.exec`, run ours instead
		    exec = regexpExec;
		  }
		  var internal = stopOnGlobalNull && getInternalState(exec).patchedRegExpExec;
		  if (isCallable(internal)) return internal(R, S);
		  var result = call(exec, R, S);
		  if (result !== null) anObject(result);
		  return result;
		};

		regExpExec.isSharedLegacyExec = isSharedLegacyExec;
		return regexpExecAbstract.exports;
	}

	var fixRegexpWellKnownSymbolLogic;
	var hasRequiredFixRegexpWellKnownSymbolLogic;

	function requireFixRegexpWellKnownSymbolLogic () {
		if (hasRequiredFixRegexpWellKnownSymbolLogic) return fixRegexpWellKnownSymbolLogic;
		hasRequiredFixRegexpWellKnownSymbolLogic = 1;
		// TODO: Remove from `core-js@4` since it's moved to entry points
		requireEs_regexp_exec();
		var call = requireFunctionCall();
		var defineBuiltIn = requireDefineBuiltIn();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var hasOwn = requireHasOwnProperty();
		var hasInternalState = requireInternalState().has;
		var isSharedLegacyExec = requireRegexpExecAbstract().isSharedLegacyExec;
		var UNSUPPORTED_Y = requireRegexpStickyHelpers().UNSUPPORTED_Y;
		var fails = requireFails();
		var wellKnownSymbol = requireWellKnownSymbol();

		var SPECIES = wellKnownSymbol('species');
		var RegExpPrototype = RegExp.prototype;
		// read the installed wrapper after `es.regexp.exec` so a pre-cached `internals/regexp-exec` does not diverge
		var regexpExec = RegExpPrototype.exec;

		// Firefox 49-52 accepts a symbol in the RegExpCreate fallback of match and search.
		// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
		function hasCorrectSymbolFallback(method, symbol) {
		  '@babel/helpers - typeof';
		  if (typeof symbol != 'symbol') return true;
		  try {
		    ''[method](symbol);
		  } catch (error) {
		    return error instanceof TypeError;
		  }
		  return false;
		}

		fixRegexpWellKnownSymbolLogic = function (KEY, exec, FORCED, STRING_FORCED, REGEXP_FORCED) {
		  var SYMBOL = wellKnownSymbol(KEY);

		  var DELEGATES_TO_SYMBOL = !fails(function () {
		    // String methods call symbol-named RegExp methods
		    var O = {};
		    // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		    O[SYMBOL] = function () { return 7; };
		    return ''[KEY](O) !== 7;
		  });

		  var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function () {
		    // Symbol-named RegExp methods call .exec
		    var execCalled = false;
		    var re = /a/;

		    if (KEY === 'split') {
		      // We can't use real regex here since it causes deoptimization
		      // and serious performance degradation in V8
		      // https://github.com/zloirock/core-js/issues/306
		      // RegExp[@@split] doesn't call the regex's exec method, but first creates
		      // a new one. We need to return the patched regex when creating the new one.
		      var constructor = {};
		      // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		      constructor[SPECIES] = function () { return re; };
		      re = { constructor: constructor, flags: '' };
		      // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		      re[SYMBOL] = /./[SYMBOL];
		    }

		    re.exec = function () {
		      execCalled = true;
		      return null;
		    };

		    re[SYMBOL]('');
		    return !execCalled;
		  });

		  FORCED = !DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || FORCED;

		  // V8 5.0-6.3 (match, search), V8 5.0-5.9 (split, replace), Firefox 49 (search, split, replace),
		  // and Safari 10-13 (replace) call `null` well-known symbol methods instead of treating them as `undefined`.
		  var NULL_METHOD_BUG = !FORCED && fails(function () {
		    var O = {};
		    // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		    O[SYMBOL] = null;
		    ''[KEY](O);
		  });

		  var SYMBOL_FALLBACK_BUG = !FORCED && (KEY === 'match' || KEY === 'search') && !hasCorrectSymbolFallback(KEY, SYMBOL);

		  var REPLACE_STRING = FORCED || STRING_FORCED || NULL_METHOD_BUG || SYMBOL_FALLBACK_BUG;
		  var REPLACE_REGEXP = FORCED || REGEXP_FORCED;

		  if (REPLACE_STRING || REPLACE_REGEXP) {
		    var nativeRegExpMethod = /./[SYMBOL];
		    var methods = exec(SYMBOL, ''[KEY], function (nativeMethod, regexp, str, arg2) {
		      var $exec = regexp.exec;
		      if (DELEGATES_TO_EXEC) {
		        // The native String method would delegate back to this polyfill.
		        if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
		          return { done: true, value: call(nativeRegExpMethod, regexp, str, arg2) };
		        }
		      } else if (
		        ($exec === regexpExec || (isSharedLegacyExec($exec) && !hasOwn(regexp, 'exec'))) &&
		        !hasInternalState(regexp) &&
		        (UNSUPPORTED_Y || !regexp.sticky)
		      ) {
		        // a native method that skips `exec` runs the engine matcher, so a regexp with the state of the emulated
		        // `dotAll`, `sticky` or named groups, a patched `RegExp.prototype.exec` and a native sticky regexp,
		        // whose `lastIndex` old engines ignore here, take the full path; an inherited older core-js wrapper
		        // with shared `internal-state` keeps the fast path for plain regexps
		        var value = DELEGATES_TO_SYMBOL ? call(nativeRegExpMethod, regexp, str, arg2) : call(nativeMethod, str, regexp, arg2);
		        return { done: true, value: value };
		      }
		      return { done: false };
		    }, !DELEGATES_TO_SYMBOL, !REPLACE_REGEXP && !NULL_METHOD_BUG && !SYMBOL_FALLBACK_BUG, DELEGATES_TO_EXEC);

		    // Keep the working half of the protocol when only one method is broken.
		    if (REPLACE_STRING) defineBuiltIn(String.prototype, KEY, methods[0]);
		    if (REPLACE_REGEXP) defineBuiltIn(RegExpPrototype, SYMBOL, methods[1], {
		      // In Rhino 1.7.13-1.9.3, redefining a symbol method with defineProperty can prevent later assignments.
		      unsafe: REGEXP_FORCED && (getOwnPropertyDescriptor(RegExpPrototype, SYMBOL) || {}).writable
		    });
		  }
		};
		return fixRegexpWellKnownSymbolLogic;
	}

	var regexpHasMatcher;
	var hasRequiredRegexpHasMatcher;

	function requireRegexpHasMatcher () {
		if (hasRequiredRegexpHasMatcher) return regexpHasMatcher;
		hasRequiredRegexpHasMatcher = 1;
		var call = requireFunctionCall();
		var isObject = requireIsObject();
		var getNativeSource = requireRegexpNativeSource();
		var shared = requireShared();

		var RegExpPrototype = RegExp.prototype;

		var legacyMatcher = function (method) {
		  var STOP = { toString: function () { throw STOP; } };
		  var check = function (it) {
		    try {
		      call(method, it, STOP);
		    } catch (error) {
		      if (error === STOP) return true;
		    }
		  };
		  var re = /./g;
		  re.lastIndex = 1;
		  // Old V8 compile converts the input on a non-RegExp. PhantomJS and Safari < 10 exec resets lastIndex on error.
		  if (method && !check({}) && check(re) && re.lastIndex === 1) return check;
		};

		var check = getNativeSource || legacyMatcher(shared('native-regexp-exec', RegExpPrototype.exec))
		  // eslint-disable-next-line es/no-regexp-prototype-compile -- fallback for legacy exec
		  || legacyMatcher(RegExpPrototype.compile);

		regexpHasMatcher = check && function (it) {
		  if (isObject(it) && it !== RegExpPrototype) try {
		    return check(it) !== undefined;
		  } catch (error) { /* incompatible receiver */ }
		  return false;
		};
		return regexpHasMatcher;
	}

	var stringMultibyte;
	var hasRequiredStringMultibyte;

	function requireStringMultibyte () {
		if (hasRequiredStringMultibyte) return stringMultibyte;
		hasRequiredStringMultibyte = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();

		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var stringSlice = uncurryThis(''.slice);

		var createMethod = function (CONVERT_TO_STRING) {
		  return function ($this, pos) {
		    var S = toString(requireObjectCoercible($this));
		    var position = toIntegerOrInfinity(pos);
		    var size = S.length;
		    var first, second;
		    if (position < 0 || position >= size) return CONVERT_TO_STRING ? '' : undefined;
		    first = charCodeAt(S, position);
		    return first < 0xD800 || first > 0xDBFF || position + 1 === size
		      || (second = charCodeAt(S, position + 1)) < 0xDC00 || second > 0xDFFF
		        ? CONVERT_TO_STRING
		          ? charAt(S, position)
		          : first
		        : CONVERT_TO_STRING
		          ? stringSlice(S, position, position + 2)
		          : (first - 0xD800 << 10) + (second - 0xDC00) + 0x10000;
		  };
		};

		stringMultibyte = {
		  // `String.prototype.codePointAt` method
		  // https://tc39.es/ecma262/#sec-string.prototype.codepointat
		  codeAt: createMethod(false),
		  // `String.prototype.at` method
		  // https://github.com/mathiasbynens/String.prototype.at
		  charAt: createMethod(true)
		};
		return stringMultibyte;
	}

	var advanceStringIndex;
	var hasRequiredAdvanceStringIndex;

	function requireAdvanceStringIndex () {
		if (hasRequiredAdvanceStringIndex) return advanceStringIndex;
		hasRequiredAdvanceStringIndex = 1;
		var charAt = requireStringMultibyte().charAt;

		// `AdvanceStringIndex` abstract operation
		// https://tc39.es/ecma262/#sec-advancestringindex
		advanceStringIndex = function (S, index, unicode) {
		  return index + (unicode ? charAt(S, index).length || 1 : 1);
		};
		return advanceStringIndex;
	}

	var getSubstitution;
	var hasRequiredGetSubstitution;

	function requireGetSubstitution () {
		if (hasRequiredGetSubstitution) return getSubstitution;
		hasRequiredGetSubstitution = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toObject = requireToObject();
		var toString = requireToString();

		var charAt = uncurryThis(''.charAt);
		var indexOf = uncurryThis(''.indexOf);
		var stringSlice = uncurryThis(''.slice);

		// `GetSubstitution` abstract operation
		// https://tc39.es/ecma262/#sec-getsubstitution
		// the template is parsed without a regexp - it would be observable via a patched `RegExp.prototype.exec`
		// and the legacy static `RegExp` properties
		getSubstitution = function (matched, str, position, captures, namedCaptures, replacement) {
		  var m = captures.length;
		  var result = '';
		  var index = 0;
		  var start, ch, next, n, end, capture;
		  if (namedCaptures !== undefined) namedCaptures = toObject(namedCaptures);
		  while ((start = indexOf(replacement, '$', index)) !== -1) {
		    if (start > index) result += stringSlice(replacement, index, start);
		    ch = charAt(replacement, start + 1);
		    index = start + 2;
		    if (ch === '$') result += '$';
		    else if (ch === '&') result += matched;
		    else if (ch === '`') result += stringSlice(str, 0, position);
		    else if (ch === "'") result += stringSlice(str, position + matched.length);
		    else if (ch === '<' && namedCaptures !== undefined) {
		      end = indexOf(replacement, '>', index);
		      if (end === -1) {
		        // without a closing bracket, the rest of the template has no named references
		        namedCaptures = undefined;
		        result += '$<';
		      } else {
		        capture = namedCaptures[stringSlice(replacement, index, end)];
		        index = end + 1;
		        if (capture !== undefined) result += toString(capture);
		      }
		    } else if (ch >= '0' && ch <= '9') {
		      n = +ch;
		      // two digits exceeding the number of captures are one digit followed by a literal digit
		      if (n * 10 <= m) {
		        next = charAt(replacement, index);
		        if (next >= '0' && next <= '9' && n * 10 + +next <= m) {
		          n = n * 10 + +next;
		          ch += next;
		          index++;
		        }
		      }
		      if (n === 0 || n > m) result += '$' + ch;
		      else if (captures[n - 1] !== undefined) result += captures[n - 1];
		    } else {
		      result += '$';
		      index = start + 1;
		    }
		  }
		  if (index < replacement.length) result += index ? stringSlice(replacement, index) : replacement;
		  return result;
		};
		return getSubstitution;
	}

	var regexpGetFlags;
	var hasRequiredRegexpGetFlags;

	function requireRegexpGetFlags () {
		if (hasRequiredRegexpGetFlags) return regexpGetFlags;
		hasRequiredRegexpGetFlags = 1;
		var call = requireFunctionCall();
		var hasOwn = requireHasOwnProperty();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var regExpFlagsDetection = requireRegexpFlagsDetection();
		var regExpFlagsGetterImplementation = requireRegexpFlags();

		var RegExpPrototype = RegExp.prototype;

		regexpGetFlags = regExpFlagsDetection.correct ? function (it) {
		  return it.flags;
		} : function (it) {
		  return (!regExpFlagsDetection.correct && isPrototypeOf(RegExpPrototype, it) && !hasOwn(it, 'flags'))
		    ? call(regExpFlagsGetterImplementation, it)
		    : it.flags;
		};
		return regexpGetFlags;
	}

	var hasRequiredEs_string_replace;

	function requireEs_string_replace () {
		if (hasRequiredEs_string_replace) return es_string_replace;
		hasRequiredEs_string_replace = 1;
		var globalThis = requireGlobalThis();
		var apply = requireFunctionApply();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();
		var fixRegExpWellKnownSymbolLogic = requireFixRegexpWellKnownSymbolLogic();
		var fails = requireFails();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var classof = requireClassofRaw();
		var hasRegExpMatcher = requireRegexpHasMatcher();
		var isObject = requireIsObject();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toLength = requireToLength();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var advanceStringIndex = requireAdvanceStringIndex();
		var getMethod = requireGetMethod();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var getSubstitution = requireGetSubstitution();
		var getRegExpFlags = requireRegexpGetFlags();
		var regExpExec = requireRegexpExecAbstract();
		var wellKnownSymbol = requireWellKnownSymbol();

		var REPLACE = wellKnownSymbol('replace');
		// babel-minify and Closure Compiler can turn RegExp('(?=.)', 'gu') into /(?=.)/gu, a SyntaxError in engines without `u`.
		var $RegExp = globalThis.RegExp;
		var max = Math.max;
		var min = Math.min;
		var concat = uncurryThis([].concat);
		var push = uncurryThis([].push);
		var stringIndexOf = uncurryThis(''.indexOf);
		var stringLastIndexOf = uncurryThis(''.lastIndexOf);
		var stringSlice = uncurryThis(''.slice);

		var maybeToString = function (it) {
		  return it === undefined ? it : toString(it);
		};

		// IE <= 11 replaces $0 with the whole match, as if it was $&
		// https://stackoverflow.com/questions/6024666/getting-ie-to-replace-a-regex-with-the-literal-string-0
		var REPLACE_KEEPS_$0 = (function () {
		  // eslint-disable-next-line regexp/prefer-escape-replacement-dollar-char -- required for testing
		  return 'a'.replace(/./, '$0') === '$0';
		})();

		// Safari <= 13.0.3(?) substitutes nth capture where n>m with an empty string
		var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = (function () {
		  if (/./[REPLACE]) {
		    return /./[REPLACE]('a', '$0') === '';
		  }
		  return false;
		})();

		// ChakraCore ignores the `u` flag in `AdvanceStringIndex` in both `String#replace` and `RegExp#@@replace`;
		// JSC ignores it in `String#replace` before Safari 16.5 / Bun 0.7.1 (https://commits.webkit.org/264365@main).
		// This probe misses empty replacements in Safari 16.5-17.6 and Bun 0.7.1-1.1.0 (WebKit 276031@main).
		// Avoid an empty match at the end of the string. Older core-js polyfills can loop there.
		var unicodeRe;
		try {
		  unicodeRe = $RegExp('(?=.)', 'gu');
		} catch (error) { /* no native u flag */ }
		var UNICODE_STRING_BUG = unicodeRe && fails(function () {
		  return '\uD83D\uDE00'.replace(unicodeRe, '-') !== '-\uD83D\uDE00';
		});
		var UNICODE_REPLACE_BUG = UNICODE_STRING_BUG && fails(function () {
		  return unicodeRe[REPLACE]('\uD83D\uDE00', '-') !== '-\uD83D\uDE00';
		});

		// Reuse the named groups probe to check that an empty Unicode match advances past the end.
		// core-js < 3.49 can loop here after another copy replaces `exec`. Stop on the second call
		// and avoid delegating back to the broken @@replace.
		var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function () {
		  var re = unicodeRe || /./;
		  var calls = 0;
		  re.exec = function () {
		    if (calls++) {
		      if (this.lastIndex === 0) UNICODE_REPLACE_BUG = true;
		      return null;
		    }
		    var result = [''];
		    result.groups = { a: '7' };
		    return result;
		  };
		  return ''.replace(re, '$<a>') !== '7';
		});

		// Safari and Bun < 1.4.0 ignore lastIndex for a non-global sticky RegExp in String#replace.
		// https://bugs.webkit.org/show_bug.cgi?id=297193
		var stickyRe, globalStickyRe;
		if (!UNICODE_REPLACE_BUG) try {
		  stickyRe = $RegExp('a', 'y');
		  globalStickyRe = $RegExp('a', 'gy');
		} catch (error) { /* no native y flag */ }
		var STICKY_STRING_BUG = stickyRe && fails(function () {
		  stickyRe.lastIndex = 1;
		  return 'aa'.replace(stickyRe, 'b') !== 'ab' || stickyRe.lastIndex !== 2;
		});
		var REPLACE_BUGS = !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 ||
		  REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE || UNICODE_REPLACE_BUG;
		// Rhino 1.9.1-1.9.3 starts a global sticky replacement at lastIndex instead of 0.
		var STICKY_REPLACE_BUG = !REPLACE_BUGS && globalStickyRe && fails(function () {
		  globalStickyRe.lastIndex = 1;
		  return globalStickyRe[REPLACE]('aa', 'b') !== 'bb' || globalStickyRe.lastIndex !== 0;
		});

		// @@replace logic
		fixRegExpWellKnownSymbolLogic('replace', function (_, nativeReplace, maybeCallNative, nonDelegating, onlyStringForced, delegatesToExec) {
		  // IE, EdgeHTML, V8 < 5.0, Firefox < 49 and Safari < 10 handle RegExp
		  // without `@@replace`, even when an older core-js adds symbol delegation.
		  var FALLBACK_TO_REGEXP = nonDelegating || !fails(function () {
		    var re = /a/;
		    re[REPLACE] = undefined;
		    return call(nativeReplace, 'a', re, 'b') !== 'b';
		  });
		  var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? '$' : '$0';
		  var ObjectPrototype = Object.prototype;
		  var RegExpPrototype = $RegExp.prototype;
		  var nativeRegExpReplace = RegExpPrototype[REPLACE];
		  var toSource = RegExpPrototype.toSource;
		  var $nativeReplace = uncurryThis(nativeReplace);
		  var getGlobal = uncurryThisAccessor(RegExpPrototype, 'global', 'get');
		  var getSticky = uncurryThisAccessor(RegExpPrototype, 'sticky', 'get');

		  return [
		    // `String.prototype.replace` method
		    // https://tc39.es/ecma262/#sec-string.prototype.replace
		    function replace(searchValue, replaceValue) {
		      var O = requireObjectCoercible(this);
		      var isObjectSearch = isObject(searchValue);
		      // Older JSC also needs the Unicode workaround, even if coercion changes the flags.
		      if (onlyStringForced && !UNICODE_STRING_BUG && getGlobal && getSticky) {
		        var buggy = false;
		        if (isObjectSearch) try {
		          // Avoid throwing on plain objects, but include RegExp subclasses.
		          buggy = getPrototypeOf(searchValue) !== ObjectPrototype && getSticky(searchValue) && !getGlobal(searchValue);
		        } catch (error) { /* non-RegExp or Proxy without internal slot */ }
		        if (!buggy) return $nativeReplace(this, searchValue, replaceValue);
		      }
		      var replacer = isObjectSearch ? getMethod(searchValue, REPLACE) : undefined;
		      if (replacer !== undefined) return call(replacer, searchValue, O, replaceValue);
		      var S = toString(O);
		      // A foreign RegExp can lack `@@replace`. An explicit null disables it.
		      if (
		        FALLBACK_TO_REGEXP && isObjectSearch &&
		        (hasRegExpMatcher ? hasRegExpMatcher(searchValue) : classof(searchValue) === 'RegExp') &&
		        !(REPLACE in searchValue)
		      ) return call(nativeReplace, S, searchValue, replaceValue);
		      // Node 0.12 and 4 skip replacement coercion if the search fails.
		      return call(nativeReplace, S, toString(searchValue), isCallable(replaceValue) ? replaceValue : toString(replaceValue));
		    },
		    // `RegExp.prototype[@@replace]` method
		    // https://tc39.es/ecma262/#sec-regexp.prototype-%symbol.replace%
		    function (string, replaceValue) {
		      var rx = anObject(this);
		      var S = toString(string);

		      var functionalReplace = isCallable(replaceValue);
		      if (!functionalReplace) replaceValue = toString(replaceValue);
		      // Keep Rhino's native handling of negative lastIndex outside gy. Its toSource
		      // exposes the matcher's flags without invoking the flags getter twice.
		      if (STICKY_REPLACE_BUG && delegatesToExec && isCallable(toSource)) {
		        var literal;
		        try {
		          literal = call(toSource, rx);
		        } catch (error) { /* generic receiver */ }
		        var start = literal ? stringLastIndexOf(literal, '/') + 1 : 0;
		        if (!literal || !~stringIndexOf(literal, 'g', start) || !~stringIndexOf(literal, 'y', start)) {
		          return call(nativeRegExpReplace, rx, S, replaceValue);
		        }
		      }
		      var flags = toString(getRegExpFlags(rx));

		      if (
		        // On ChakraCore a previous core-js wrapper would read `exec` again, even without `u`.
		        !UNICODE_REPLACE_BUG && !STICKY_REPLACE_BUG &&
		        typeof replaceValue == 'string' &&
		        !~stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) &&
		        !~stringIndexOf(replaceValue, '$<') &&
		        !~stringIndexOf(flags, 'y')
		      ) {
		        var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
		        if (res.done) return res.value;
		      }

		      var global = !!~stringIndexOf(flags, 'g');
		      var fullUnicode;
		      if (global) {
		        fullUnicode = !!~stringIndexOf(flags, 'u') || !!~stringIndexOf(flags, 'v');
		        rx.lastIndex = 0;
		      }

		      var results = [];
		      var result;
		      while (true) {
		        result = regExpExec(rx, S);
		        if (result === null) break;

		        push(results, result);
		        if (!global) break;

		        var matchStr = toString(result[0]);
		        if (matchStr === '') rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
		      }

		      var accumulatedResult = '';
		      var nextSourcePosition = 0;
		      for (var i = 0; i < results.length; i++) {
		        result = results[i];

		        var resultLength = toLength(result.length);
		        var matched = toString(result[0]);
		        var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
		        var captures = [];
		        var replacement;
		        // NOTE: This is equivalent to
		        //   captures = result.slice(1).map(maybeToString)
		        // but for some reason `nativeSlice.call(result, 1, result.length)` (called in
		        // the slice polyfill when slicing native arrays) "doesn't work" in safari 9 and
		        // causes a crash (https://pastebin.com/N21QzeQA) when trying to debug it.
		        for (var j = 1; j < resultLength; j++) push(captures, maybeToString(result[j]));
		        var namedCaptures = result.groups;
		        if (functionalReplace) {
		          var replacerArgs = concat([matched], captures, position, S);
		          if (namedCaptures !== undefined) push(replacerArgs, namedCaptures);
		          replacement = toString(apply(replaceValue, undefined, replacerArgs));
		        } else {
		          replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
		        }
		        if (position >= nextSourcePosition) {
		          accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
		          nextSourcePosition = position + matched.length;
		        }
		      }

		      return accumulatedResult + stringSlice(S, nextSourcePosition);
		    }
		  ];
		}, REPLACE_BUGS, UNICODE_STRING_BUG || STICKY_STRING_BUG, STICKY_REPLACE_BUG);
		return es_string_replace;
	}

	requireEs_string_replace();

	var es_weakMap_getOrInsert = {};

	var weakMapHelpers;
	var hasRequiredWeakMapHelpers;

	function requireWeakMapHelpers () {
		if (hasRequiredWeakMapHelpers) return weakMapHelpers;
		hasRequiredWeakMapHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-weak-map -- safe
		var WeakMapPrototype = WeakMap.prototype;

		weakMapHelpers = {
		  // eslint-disable-next-line es/no-weak-map -- safe
		  WeakMap: WeakMap,
		  set: uncurryThis(WeakMapPrototype.set),
		  get: uncurryThis(WeakMapPrototype.get),
		  has: uncurryThis(WeakMapPrototype.has),
		  remove: uncurryThis(WeakMapPrototype['delete'])
		};
		return weakMapHelpers;
	}

	var hasRequiredEs_weakMap_getOrInsert;

	function requireEs_weakMap_getOrInsert () {
		if (hasRequiredEs_weakMap_getOrInsert) return es_weakMap_getOrInsert;
		hasRequiredEs_weakMap_getOrInsert = 1;
		var $ = require_export();
		var WeakMapHelpers = requireWeakMapHelpers();
		var IS_PURE = requireIsPure();

		var get = WeakMapHelpers.get;
		var has = WeakMapHelpers.has;
		var set = WeakMapHelpers.set;

		// `WeakMap.prototype.getOrInsert` method
		// https://tc39.es/ecma262/#sec-weakmap.prototype.getorinsert
		$({ target: 'WeakMap', proto: true, real: true, forced: IS_PURE }, {
		  getOrInsert: function getOrInsert(key, value) {
		    if (has(this, key)) return get(this, key);
		    set(this, key, value);
		    return value;
		  }
		});
		return es_weakMap_getOrInsert;
	}

	requireEs_weakMap_getOrInsert();

	var es_weakMap_getOrInsertComputed = {};

	var aWeakMap;
	var hasRequiredAWeakMap;

	function requireAWeakMap () {
		if (hasRequiredAWeakMap) return aWeakMap;
		hasRequiredAWeakMap = 1;
		var has = requireWeakMapHelpers().has;

		// Perform ? RequireInternalSlot(M, [[WeakMapData]])
		aWeakMap = function (it) {
		  has(it);
		  return it;
		};
		return aWeakMap;
	}

	var aWeakKey;
	var hasRequiredAWeakKey;

	function requireAWeakKey () {
		if (hasRequiredAWeakKey) return aWeakKey;
		hasRequiredAWeakKey = 1;
		var WeakMapHelpers = requireWeakMapHelpers();

		var weakmap = new WeakMapHelpers.WeakMap();
		var set = WeakMapHelpers.set;
		var remove = WeakMapHelpers.remove;

		aWeakKey = function (key) {
		  set(weakmap, key, 1);
		  remove(weakmap, key);
		  return key;
		};
		return aWeakKey;
	}

	var hasRequiredEs_weakMap_getOrInsertComputed;

	function requireEs_weakMap_getOrInsertComputed () {
		if (hasRequiredEs_weakMap_getOrInsertComputed) return es_weakMap_getOrInsertComputed;
		hasRequiredEs_weakMap_getOrInsertComputed = 1;
		var $ = require_export();
		var aCallable = requireACallable();
		var aWeakMap = requireAWeakMap();
		var aWeakKey = requireAWeakKey();
		var WeakMapHelpers = requireWeakMapHelpers();
		var IS_PURE = requireIsPure();

		var get = WeakMapHelpers.get;
		var has = WeakMapHelpers.has;
		var set = WeakMapHelpers.set;

		var FORCED = IS_PURE || !function () {
		  try {
		    // eslint-disable-next-line es/no-weak-map, no-throw-literal -- testing
		    if (WeakMap.prototype.getOrInsertComputed) new WeakMap().getOrInsertComputed(1, function () { throw 1; });
		  } catch (error) {
		    // FF144 Nightly - Beta 3 bug
		    // https://bugzilla.mozilla.org/show_bug.cgi?id=1988369
		    return error instanceof TypeError;
		  }
		}();

		// `WeakMap.prototype.getOrInsertComputed` method
		// https://tc39.es/ecma262/#sec-weakmap.prototype.getorinsertcomputed
		$({ target: 'WeakMap', proto: true, real: true, forced: FORCED }, {
		  getOrInsertComputed: function getOrInsertComputed(key, callbackfn) {
		    if (!IS_PURE) aWeakMap(this);
		    aWeakKey(key);
		    aCallable(callbackfn);
		    if (has(this, key)) return get(this, key);
		    var value = callbackfn(key);
		    set(this, key, value);
		    return value;
		  }
		});
		return es_weakMap_getOrInsertComputed;
	}

	requireEs_weakMap_getOrInsertComputed();

	var web_immediate = {};

	var web_clearImmediate = {};

	var arraySliceSimple;
	var hasRequiredArraySliceSimple;

	function requireArraySliceSimple () {
		if (hasRequiredArraySliceSimple) return arraySliceSimple;
		hasRequiredArraySliceSimple = 1;
		var DESCRIPTORS = requireDescriptors();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();

		var $Array = Array;
		// eslint-disable-next-line es/no-object-defineproperty -- guarded by DESCRIPTORS
		var defineProperty = Object.defineProperty;

		// Dense internal lists with normalized bounds. Avoid Array species and inherited index setters.
		arraySliceSimple = function (list, start, end) {
		  var k = start || 0;
		  var fin = end === undefined ? list.length : end;
		  var result = new $Array(fin > k ? fin - k : 0);
		  for (var n = 0; k < fin; k++, n++) {
		    var value = list[k];
		    if (DESCRIPTORS && n in result) defineProperty(result, n, createPropertyDescriptor(0, value));
		    else result[n] = value;
		  }
		  return result;
		};
		return arraySliceSimple;
	}

	var validateArgumentsLength;
	var hasRequiredValidateArgumentsLength;

	function requireValidateArgumentsLength () {
		if (hasRequiredValidateArgumentsLength) return validateArgumentsLength;
		hasRequiredValidateArgumentsLength = 1;
		var $TypeError = TypeError;

		validateArgumentsLength = function (passed, required) {
		  if (passed < required) throw new $TypeError('Not enough arguments');
		  return passed;
		};
		return validateArgumentsLength;
	}

	var environmentIsIos;
	var hasRequiredEnvironmentIsIos;

	function requireEnvironmentIsIos () {
		if (hasRequiredEnvironmentIsIos) return environmentIsIos;
		hasRequiredEnvironmentIsIos = 1;
		var userAgent = requireEnvironmentUserAgent();

		environmentIsIos = /ipad|iphone|ipod/i.test(userAgent) && /applewebkit/i.test(userAgent);
		return environmentIsIos;
	}

	var environmentIsNode;
	var hasRequiredEnvironmentIsNode;

	function requireEnvironmentIsNode () {
		if (hasRequiredEnvironmentIsNode) return environmentIsNode;
		hasRequiredEnvironmentIsNode = 1;
		var ENVIRONMENT = requireEnvironment();

		environmentIsNode = ENVIRONMENT === 'NODE';
		return environmentIsNode;
	}

	var task;
	var hasRequiredTask;

	function requireTask () {
		if (hasRequiredTask) return task;
		hasRequiredTask = 1;
		var globalThis = requireGlobalThis();
		var apply = requireFunctionApply();
		var bind = requireFunctionBindContext();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var fails = requireFails();
		var html = requireHtml();
		var arraySlice = requireArraySliceSimple();
		var createElement = requireDocumentCreateElement();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var IS_IOS = requireEnvironmentIsIos();
		var IS_NODE = requireEnvironmentIsNode();

		var set = globalThis.setImmediate;
		var clear = globalThis.clearImmediate;
		// A context can have `navigator` of NodeJS without its `process`, like a `vm` context
		var process = IS_NODE && globalThis.process;
		var Dispatch = globalThis.Dispatch;
		var Function = globalThis.Function;
		var MessageChannel = globalThis.MessageChannel;
		var String = globalThis.String;
		var counter = 0;
		var queue = {};
		var ONREADYSTATECHANGE = 'onreadystatechange';
		var $location, defer, channel, port;

		fails(function () {
		  // Deno throws a ReferenceError on `location` access without `--location` flag
		  $location = globalThis.location;
		});

		var run = function (id) {
		  if (hasOwn(queue, id)) {
		    var fn = queue[id];
		    delete queue[id];
		    fn();
		  }
		};

		var runner = function (id) {
		  return function () {
		    run(id);
		  };
		};

		var eventListener = function (event) {
		  run(event.data);
		};

		var globalPostMessageDefer = function (id) {
		  // old engines have not location.origin
		  globalThis.postMessage(String(id), $location.protocol + '//' + $location.host);
		};

		// Node.js 0.9+ & IE10+ has setImmediate, otherwise:
		if (!set || !clear) {
		  set = function setImmediate(handler) {
		    validateArgumentsLength(arguments.length, 1);
		    var fn = isCallable(handler) ? handler : Function(handler);
		    var args = arraySlice(arguments, 1);
		    queue[++counter] = function () {
		      apply(fn, undefined, args);
		    };
		    defer(counter);
		    return counter;
		  };
		  clear = function clearImmediate(id) {
		    delete queue[id];
		  };
		  // Node.js 0.8-
		  if (process && isCallable(process.nextTick)) {
		    defer = function (id) {
		      process.nextTick(runner(id));
		    };
		  // Sphere (JS game engine) Dispatch API
		  } else if (Dispatch && Dispatch.now) {
		    defer = function (id) {
		      Dispatch.now(runner(id));
		    };
		  // Browsers with MessageChannel, includes WebWorkers
		  // except iOS - https://github.com/zloirock/core-js/issues/624
		  // and NodeJS, where an active port keeps the process alive
		  } else if (MessageChannel && !IS_IOS && !IS_NODE) {
		    channel = new MessageChannel();
		    port = channel.port2;
		    channel.port1.onmessage = eventListener;
		    defer = bind(port.postMessage, port);
		  // Browsers with postMessage, skip WebWorkers
		  // IE8 has postMessage, but it's sync & typeof its postMessage is 'object'
		  } else if (
		    globalThis.addEventListener &&
		    isCallable(globalThis.postMessage) &&
		    !globalThis.importScripts &&
		    $location && $location.protocol !== 'file:' &&
		    !fails(globalPostMessageDefer)
		  ) {
		    defer = globalPostMessageDefer;
		    globalThis.addEventListener('message', eventListener, false);
		  // IE8-
		  } else if (ONREADYSTATECHANGE in createElement('script')) {
		    defer = function (id) {
		      html.appendChild(createElement('script'))[ONREADYSTATECHANGE] = function () {
		        html.removeChild(this);
		        run(id);
		      };
		    };
		  // Rest old browsers
		  } else {
		    defer = function (id) {
		      // eslint-disable-next-line no-restricted-globals -- use the host timer as a last resort
		      setTimeout(runner(id), 0);
		    };
		  }
		}

		task = {
		  set: set,
		  clear: clear
		};
		return task;
	}

	var hasRequiredWeb_clearImmediate;

	function requireWeb_clearImmediate () {
		if (hasRequiredWeb_clearImmediate) return web_clearImmediate;
		hasRequiredWeb_clearImmediate = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var clearImmediate = requireTask().clear;

		// `clearImmediate` method
		// http://w3c.github.io/setImmediate/#si-clearImmediate
		$({ global: true, bind: true, enumerable: true, forced: globalThis.clearImmediate !== clearImmediate }, {
		  clearImmediate: clearImmediate
		});
		return web_clearImmediate;
	}

	var web_setImmediate = {};

	var arraySlice;
	var hasRequiredArraySlice;

	function requireArraySlice () {
		if (hasRequiredArraySlice) return arraySlice;
		hasRequiredArraySlice = 1;
		var uncurryThis = requireFunctionUncurryThis();

		arraySlice = uncurryThis([].slice);
		return arraySlice;
	}

	var schedulersFix;
	var hasRequiredSchedulersFix;

	function requireSchedulersFix () {
		if (hasRequiredSchedulersFix) return schedulersFix;
		hasRequiredSchedulersFix = 1;
		var globalThis = requireGlobalThis();
		var apply = requireFunctionApply();
		var isCallable = requireIsCallable();
		var ENVIRONMENT = requireEnvironment();
		var USER_AGENT = requireEnvironmentUserAgent();
		var arraySlice = requireArraySlice();
		var validateArgumentsLength = requireValidateArgumentsLength();

		var Function = globalThis.Function;
		// dirty IE9- and Bun 0.3.0- checks
		// The environment can be detected by a user agent in a context without the global of this runtime, like a `vm` context
		var Bun = ENVIRONMENT === 'BUN' && globalThis.Bun;
		var bunVersion = Bun && Bun.version;
		var WRAP = /MSIE .\./.test(USER_AGENT) || typeof bunVersion == 'string' && (function () {
		  var version = bunVersion.split('.');
		  return version.length < 3 || version[0] === '0' && (version[1] < 3 || version[1] === '3' && version[2] === '0');
		})();

		// IE9- / Bun 0.3.0- setTimeout / setInterval / setImmediate additional parameters fix
		// https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers
		// https://github.com/oven-sh/bun/issues/1633
		schedulersFix = function (scheduler, hasTimeArg) {
		  var firstParamIndex = hasTimeArg ? 2 : 1;
		  return WRAP ? function (handler, timeout /* , ...arguments */) {
		    var boundArgs = validateArgumentsLength(arguments.length, 1) > firstParamIndex;
		    var fn = isCallable(handler) ? handler : Function(handler);
		    var params = boundArgs ? arraySlice(arguments, firstParamIndex) : [];
		    var callback = boundArgs ? function () {
		      apply(fn, this, params);
		    } : fn;
		    return hasTimeArg ? scheduler(callback, timeout) : scheduler(callback);
		  } : scheduler;
		};
		return schedulersFix;
	}

	var hasRequiredWeb_setImmediate;

	function requireWeb_setImmediate () {
		if (hasRequiredWeb_setImmediate) return web_setImmediate;
		hasRequiredWeb_setImmediate = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var setTask = requireTask().set;
		var schedulersFix = requireSchedulersFix();

		// https://github.com/oven-sh/bun/issues/1633
		var setImmediate = globalThis.setImmediate ? schedulersFix(setTask, false) : setTask;

		// `setImmediate` method
		// http://w3c.github.io/setImmediate/#si-setImmediate
		$({ global: true, bind: true, enumerable: true, forced: globalThis.setImmediate !== setImmediate }, {
		  setImmediate: setImmediate
		});
		return web_setImmediate;
	}

	var hasRequiredWeb_immediate;

	function requireWeb_immediate () {
		if (hasRequiredWeb_immediate) return web_immediate;
		hasRequiredWeb_immediate = 1;
		// TODO: Remove this module from `core-js@4` since it's split to modules listed below
		requireWeb_clearImmediate();
		requireWeb_setImmediate();
		return web_immediate;
	}

	requireWeb_immediate();

	var s_min = {};

	/*!
	 * SJS 6.15.1
	 */

	var hasRequiredS_min;

	function requireS_min () {
		if (hasRequiredS_min) return s_min;
		hasRequiredS_min = 1;
		!function(){function e(e,t){return (t||"")+" (SystemJS https://github.com/systemjs/systemjs/blob/main/docs/errors.md#"+e+")"}function t(e,t){if(-1!==e.indexOf("\\")&&(e=e.replace(S,"/")),"/"===e[0]&&"/"===e[1])return t.slice(0,t.indexOf(":")+1)+e;if("."===e[0]&&("/"===e[1]||"."===e[1]&&("/"===e[2]||2===e.length&&(e+="/"))||1===e.length&&(e+="/"))||"/"===e[0]){var r,n=t.slice(0,t.indexOf(":")+1);if(r="/"===t[n.length+1]?"file:"!==n?(r=t.slice(n.length+2)).slice(r.indexOf("/")+1):t.slice(8):t.slice(n.length+("/"===t[n.length])),"/"===e[0])return t.slice(0,t.length-r.length-1)+e;for(var i=r.slice(0,r.lastIndexOf("/")+1)+e,o=[],s=-1,c=0;c<i.length;c++) -1!==s?"/"===i[c]&&(o.push(i.slice(s,c+1)),s=-1):"."===i[c]?"."!==i[c+1]||"/"!==i[c+2]&&c+2!==i.length?"/"===i[c+1]||c+1===i.length?c+=1:s=c:(o.pop(),c+=2):s=c;return  -1!==s&&o.push(i.slice(s)),t.slice(0,t.length-r.length)+o.join("")}}function r(e,r){return t(e,r)||(-1!==e.indexOf(":")?e:t("./"+e,r))}function n(e,r,n,i,o){for(var s in e){var f=t(s,n)||s,a=e[s];if("string"==typeof a){var l=u(i,t(a,n)||a,o);l?r[f]=l:c("W1",s,a);}}}function i(e,t,i){var o;for(o in e.imports&&n(e.imports,i.imports,t,i,null),e.scopes||{}){var s=r(o,t);n(e.scopes[o],i.scopes[s]||(i.scopes[s]={}),t,i,s);}for(o in e.depcache||{})i.depcache[r(o,t)]=e.depcache[o];for(o in e.integrity||{})i.integrity[r(o,t)]=e.integrity[o];}function o(e,t){if(t[e])return e;var r=e.length;do{var n=e.slice(0,r+1);if(n in t)return n}while(-1!==(r=e.lastIndexOf("/",r-1)))}function s(e,t){var r=o(e,t);if(r){var n=t[r];if(null===n)return;if(!(e.length>r.length&&"/"!==n[n.length-1]))return n+e.slice(r.length);c("W2",r,n);}}function c(t,r,n){console.warn(e(t,[n,r].join(", ")));}function u(e,t,r){for(var n=e.scopes,i=r&&o(r,n);i;){var c=s(t,n[i]);if(c)return c;i=o(i.slice(0,i.lastIndexOf("/")),n);}return s(t,e.imports)||-1!==t.indexOf(":")&&t}function f(){this[b]={};}function a(t,r,n,i){var o=t[b][r];if(o)return o;var s=[],c=Object.create(null);j&&Object.defineProperty(c,j,{value:"Module"});var u=Promise.resolve().then((function(){return t.instantiate(r,n,i)})).then((function(n){if(!n)throw Error(e(2,r));var i=n[1]((function(e,t){o.h=true;var r=false;if("string"==typeof e)e in c&&c[e]===t||(c[e]=t,r=true);else {for(var n in e)t=e[n],n in c&&c[n]===t||(c[n]=t,r=true);e&&e.__esModule&&(c.__esModule=e.__esModule);}if(r)for(var i=0;i<s.length;i++){var u=s[i];u&&u(c);}return t}),2===n[1].length?{import:function(e,n){return t.import(e,r,n)},meta:t.createContext(r)}:void 0);return o.e=i.execute||function(){},[n[0],i.setters||[],n[2]||[]]}),(function(e){throw o.e=null,o.er=e,e})),f=u.then((function(e){return Promise.all(e[0].map((function(n,i){var o=e[1][i],s=e[2][i];return Promise.resolve(t.resolve(n,r)).then((function(e){var n=a(t,e,r,s);return Promise.resolve(n.I).then((function(){return o&&(n.i.push(o),!n.h&&n.I||o(n.n)),n}))}))}))).then((function(e){o.d=e;}))}));return o=t[b][r]={id:r,i:s,n:c,m:i,I:u,L:f,h:false,d:void 0,e:void 0,er:void 0,E:void 0,C:void 0,p:void 0}}function l(e,t,r,n){if(!n[t.id])return n[t.id]=true,Promise.resolve(t.L).then((function(){return t.p&&null!==t.p.e||(t.p=r),Promise.all(t.d.map((function(t){return l(e,t,r,n)})))})).catch((function(e){if(t.er)throw e;throw t.e=null,e}))}function h(e,t){return t.C=l(e,t,t,{}).then((function(){return d(e,t,{})})).then((function(){return t.n}))}function d(e,t,r){function n(){try{var e=o.call(I);if(e)return e=e.then((function(){t.C=t.n,t.E=null;}),(function(e){throw t.er=e,t.E=null,e})),t.E=e;t.C=t.n,t.L=t.I=void 0;}catch(r){throw t.er=r,r}}if(!r[t.id]){if(r[t.id]=true,!t.e){if(t.er)throw t.er;return t.E?t.E:void 0}var i,o=t.e;return t.e=null,t.d.forEach((function(n){try{var o=d(e,n,r);o&&(i=i||[]).push(o);}catch(s){throw t.er=s,s}})),i?Promise.all(i).then(n):n()}}function v(){[].forEach.call(document.querySelectorAll("script"),(function(t){if(!t.sp)if("systemjs-module"===t.type){if(t.sp=true,!t.src)return;System.import("import:"===t.src.slice(0,7)?t.src.slice(7):r(t.src,p)).catch((function(e){if(e.message.indexOf("https://github.com/systemjs/systemjs/blob/main/docs/errors.md#3")>-1){var r=document.createEvent("Event");r.initEvent("error",false,false),t.dispatchEvent(r);}return Promise.reject(e)}));}else if("systemjs-importmap"===t.type){t.sp=true;var n=t.src?(System.fetch||fetch)(t.src,{integrity:t.integrity,priority:t.fetchPriority,passThrough:true}).then((function(e){if(!e.ok)throw Error(e.status);return e.text()})).catch((function(r){return r.message=e("W4",t.src)+"\n"+r.message,console.warn(r),"function"==typeof t.onerror&&t.onerror(),"{}"})):t.innerHTML;M=M.then((function(){return n})).then((function(r){!function(t,r,n){var o={};try{o=JSON.parse(r);}catch(s){console.warn(Error(e("W5")));}i(o,n,t);}(R,r,t.src||p);}));}}));}var p,m="undefined"!=typeof Symbol,g="undefined"!=typeof self,y="undefined"!=typeof document,E=g?self:commonjsGlobal;if(y){var w=document.querySelector("base[href]");w&&(p=w.href);}if(!p&&"undefined"!=typeof location){var O=(p=location.href.split("#")[0].split("?")[0]).lastIndexOf("/");-1!==O&&(p=p.slice(0,O+1));}var x,S=/\\/g,j=m&&Symbol.toStringTag,b=m?Symbol():"@",P=f.prototype;P.import=function(e,t,r){var n=this;return t&&"object"==typeof t&&(r=t,t=void 0),Promise.resolve(n.prepareImport()).then((function(){return n.resolve(e,t,r)})).then((function(e){var t=a(n,e,void 0,r);return t.C||h(n,t)}))},P.createContext=function(e){var t=this;return {url:e,resolve:function(r,n){return Promise.resolve(t.resolve(r,n||e))}}},P.register=function(e,t,r){x=[e,t,r];},P.getRegister=function(){var e=x;return x=void 0,e};var I=Object.freeze(Object.create(null));E.System=new f;var L,C,M=Promise.resolve(),R={imports:{},scopes:{},depcache:{},integrity:{}},T=y;if(P.prepareImport=function(e){return (T||e)&&(v(),T=false),M},P.getImportMap=function(){return JSON.parse(JSON.stringify(R))},y&&(v(),window.addEventListener("DOMContentLoaded",v)),P.addImportMap=function(e,t){i(e,t||p,R);},y){window.addEventListener("error",(function(e){J=e.filename,W=e.error;}));var _=location.origin;}P.createScript=function(e){var t=document.createElement("script");t.async=true,e.indexOf(_+"/")&&(t.crossOrigin="anonymous");var r=R.integrity[e];return r&&(t.integrity=r),t.src=e,t};var J,W,q={},N=P.register;P.register=function(e,t){if(y&&"loading"===document.readyState&&"string"!=typeof e){var r=document.querySelectorAll("script[src]"),n=r[r.length-1];if(n){L=e;var i=this;C=setTimeout((function(){q[n.src]=[e,t],i.import(n.src);}));}}else L=void 0;return N.call(this,e,t)},P.instantiate=function(t,r){var n=q[t];if(n)return delete q[t],n;var i=this;return Promise.resolve(P.createScript(t)).then((function(n){return new Promise((function(o,s){n.addEventListener("error",(function(){s(Error(e(3,[t,r].join(", "))));})),n.addEventListener("load",(function(){if(document.head.removeChild(n),J===t)s(W);else {var e=i.getRegister(t);e&&e[0]===L&&clearTimeout(C),o(e);}})),document.head.appendChild(n);}))}))},P.shouldFetch=function(){return  false},"undefined"!=typeof fetch&&(P.fetch=fetch);var k=P.instantiate,A=/^(text|application)\/(x-)?javascript(;|$)/;P.instantiate=function(t,r,n){var i=this;return this.shouldFetch(t,r,n)?this.fetch(t,{credentials:"same-origin",integrity:R.integrity[t],meta:n}).then((function(n){if(!n.ok)throw Error(e(7,[n.status,n.statusText,t,r].join(", ")));var o=n.headers.get("content-type");if(!o||!A.test(o))throw Error(e(4,o));return n.text().then((function(e){return e.indexOf("//# sourceURL=")<0&&(e+="\n//# sourceURL="+t),(0, eval)(e),i.getRegister(t)}))})):k.apply(this,arguments)},P.resolve=function(r,n){return u(R,t(r,n=n||p)||r,n)||function(t,r){throw Error(e(8,[t,r].join(", ")))}(r,n)};var F=P.instantiate;P.instantiate=function(e,t,r){var n=R.depcache[e];if(n)for(var i=0;i<n.length;i++)a(this,this.resolve(n[i],e),e);return F.call(this,e,t,r)},g&&"function"==typeof importScripts&&(P.instantiate=function(e){var t=this;return Promise.resolve().then((function(){return importScripts(e),t.getRegister(e)}))});}();
		
		return s_min;
	}

	requireS_min();

})();
