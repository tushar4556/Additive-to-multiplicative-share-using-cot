/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.KeyExchange = (function() {

    /**
     * Properties of a KeyExchange.
     * @exports IKeyExchange
     * @interface IKeyExchange
     * @property {Uint8Array|null} [publicKey] KeyExchange publicKey
     * @property {number|null} [publicKeyLen] KeyExchange publicKeyLen
     */

    /**
     * Constructs a new KeyExchange.
     * @exports KeyExchange
     * @classdesc Represents a KeyExchange.
     * @implements IKeyExchange
     * @constructor
     * @param {IKeyExchange=} [properties] Properties to set
     */
    function KeyExchange(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * KeyExchange publicKey.
     * @member {Uint8Array} publicKey
     * @memberof KeyExchange
     * @instance
     */
    KeyExchange.prototype.publicKey = $util.newBuffer([]);

    /**
     * KeyExchange publicKeyLen.
     * @member {number} publicKeyLen
     * @memberof KeyExchange
     * @instance
     */
    KeyExchange.prototype.publicKeyLen = 0;

    /**
     * Creates a new KeyExchange instance using the specified properties.
     * @function create
     * @memberof KeyExchange
     * @static
     * @param {IKeyExchange=} [properties] Properties to set
     * @returns {KeyExchange} KeyExchange instance
     */
    KeyExchange.create = function create(properties) {
        return new KeyExchange(properties);
    };

    /**
     * Encodes the specified KeyExchange message. Does not implicitly {@link KeyExchange.verify|verify} messages.
     * @function encode
     * @memberof KeyExchange
     * @static
     * @param {IKeyExchange} message KeyExchange message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    KeyExchange.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.publicKey);
        if (message.publicKeyLen != null && Object.hasOwnProperty.call(message, "publicKeyLen"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.publicKeyLen);
        return writer;
    };

    /**
     * Encodes the specified KeyExchange message, length delimited. Does not implicitly {@link KeyExchange.verify|verify} messages.
     * @function encodeDelimited
     * @memberof KeyExchange
     * @static
     * @param {IKeyExchange} message KeyExchange message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    KeyExchange.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a KeyExchange message from the specified reader or buffer.
     * @function decode
     * @memberof KeyExchange
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {KeyExchange} KeyExchange
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    KeyExchange.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.KeyExchange();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.publicKey = reader.bytes();
                    break;
                }
            case 2: {
                    message.publicKeyLen = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a KeyExchange message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof KeyExchange
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {KeyExchange} KeyExchange
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    KeyExchange.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a KeyExchange message.
     * @function verify
     * @memberof KeyExchange
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    KeyExchange.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.publicKey != null && message.hasOwnProperty("publicKey"))
            if (!(message.publicKey && typeof message.publicKey.length === "number" || $util.isString(message.publicKey)))
                return "publicKey: buffer expected";
        if (message.publicKeyLen != null && message.hasOwnProperty("publicKeyLen"))
            if (!$util.isInteger(message.publicKeyLen))
                return "publicKeyLen: integer expected";
        return null;
    };

    /**
     * Creates a KeyExchange message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof KeyExchange
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {KeyExchange} KeyExchange
     */
    KeyExchange.fromObject = function fromObject(object) {
        if (object instanceof $root.KeyExchange)
            return object;
        var message = new $root.KeyExchange();
        if (object.publicKey != null)
            if (typeof object.publicKey === "string")
                $util.base64.decode(object.publicKey, message.publicKey = $util.newBuffer($util.base64.length(object.publicKey)), 0);
            else if (object.publicKey.length >= 0)
                message.publicKey = object.publicKey;
        if (object.publicKeyLen != null)
            message.publicKeyLen = object.publicKeyLen >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a KeyExchange message. Also converts values to other types if specified.
     * @function toObject
     * @memberof KeyExchange
     * @static
     * @param {KeyExchange} message KeyExchange
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    KeyExchange.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            if (options.bytes === String)
                object.publicKey = "";
            else {
                object.publicKey = [];
                if (options.bytes !== Array)
                    object.publicKey = $util.newBuffer(object.publicKey);
            }
            object.publicKeyLen = 0;
        }
        if (message.publicKey != null && message.hasOwnProperty("publicKey"))
            object.publicKey = options.bytes === String ? $util.base64.encode(message.publicKey, 0, message.publicKey.length) : options.bytes === Array ? Array.prototype.slice.call(message.publicKey) : message.publicKey;
        if (message.publicKeyLen != null && message.hasOwnProperty("publicKeyLen"))
            object.publicKeyLen = message.publicKeyLen;
        return object;
    };

    /**
     * Converts this KeyExchange to JSON.
     * @function toJSON
     * @memberof KeyExchange
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    KeyExchange.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for KeyExchange
     * @function getTypeUrl
     * @memberof KeyExchange
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    KeyExchange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/KeyExchange";
    };

    return KeyExchange;
})();

module.exports = $root;
