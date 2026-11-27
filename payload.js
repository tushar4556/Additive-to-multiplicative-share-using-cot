/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.EncryptedBlob = (function() {

    /**
     * Properties of an EncryptedBlob.
     * @exports IEncryptedBlob
     * @interface IEncryptedBlob
     * @property {Uint8Array|null} [iv] EncryptedBlob iv
     * @property {Uint8Array|null} [tag] EncryptedBlob tag
     * @property {Uint8Array|null} [ct] EncryptedBlob ct
     */

    /**
     * Constructs a new EncryptedBlob.
     * @exports EncryptedBlob
     * @classdesc Represents an EncryptedBlob.
     * @implements IEncryptedBlob
     * @constructor
     * @param {IEncryptedBlob=} [properties] Properties to set
     */
    function EncryptedBlob(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * EncryptedBlob iv.
     * @member {Uint8Array} iv
     * @memberof EncryptedBlob
     * @instance
     */
    EncryptedBlob.prototype.iv = $util.newBuffer([]);

    /**
     * EncryptedBlob tag.
     * @member {Uint8Array} tag
     * @memberof EncryptedBlob
     * @instance
     */
    EncryptedBlob.prototype.tag = $util.newBuffer([]);

    /**
     * EncryptedBlob ct.
     * @member {Uint8Array} ct
     * @memberof EncryptedBlob
     * @instance
     */
    EncryptedBlob.prototype.ct = $util.newBuffer([]);

    /**
     * Creates a new EncryptedBlob instance using the specified properties.
     * @function create
     * @memberof EncryptedBlob
     * @static
     * @param {IEncryptedBlob=} [properties] Properties to set
     * @returns {EncryptedBlob} EncryptedBlob instance
     */
    EncryptedBlob.create = function create(properties) {
        return new EncryptedBlob(properties);
    };

    /**
     * Encodes the specified EncryptedBlob message. Does not implicitly {@link EncryptedBlob.verify|verify} messages.
     * @function encode
     * @memberof EncryptedBlob
     * @static
     * @param {IEncryptedBlob} message EncryptedBlob message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    EncryptedBlob.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.iv != null && Object.hasOwnProperty.call(message, "iv"))
            writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.iv);
        if (message.tag != null && Object.hasOwnProperty.call(message, "tag"))
            writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.tag);
        if (message.ct != null && Object.hasOwnProperty.call(message, "ct"))
            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.ct);
        return writer;
    };

    /**
     * Encodes the specified EncryptedBlob message, length delimited. Does not implicitly {@link EncryptedBlob.verify|verify} messages.
     * @function encodeDelimited
     * @memberof EncryptedBlob
     * @static
     * @param {IEncryptedBlob} message EncryptedBlob message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    EncryptedBlob.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an EncryptedBlob message from the specified reader or buffer.
     * @function decode
     * @memberof EncryptedBlob
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {EncryptedBlob} EncryptedBlob
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    EncryptedBlob.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.EncryptedBlob();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.iv = reader.bytes();
                    break;
                }
            case 2: {
                    message.tag = reader.bytes();
                    break;
                }
            case 3: {
                    message.ct = reader.bytes();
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
     * Decodes an EncryptedBlob message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof EncryptedBlob
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {EncryptedBlob} EncryptedBlob
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    EncryptedBlob.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an EncryptedBlob message.
     * @function verify
     * @memberof EncryptedBlob
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    EncryptedBlob.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.iv != null && message.hasOwnProperty("iv"))
            if (!(message.iv && typeof message.iv.length === "number" || $util.isString(message.iv)))
                return "iv: buffer expected";
        if (message.tag != null && message.hasOwnProperty("tag"))
            if (!(message.tag && typeof message.tag.length === "number" || $util.isString(message.tag)))
                return "tag: buffer expected";
        if (message.ct != null && message.hasOwnProperty("ct"))
            if (!(message.ct && typeof message.ct.length === "number" || $util.isString(message.ct)))
                return "ct: buffer expected";
        return null;
    };

    /**
     * Creates an EncryptedBlob message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof EncryptedBlob
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {EncryptedBlob} EncryptedBlob
     */
    EncryptedBlob.fromObject = function fromObject(object) {
        if (object instanceof $root.EncryptedBlob)
            return object;
        var message = new $root.EncryptedBlob();
        if (object.iv != null)
            if (typeof object.iv === "string")
                $util.base64.decode(object.iv, message.iv = $util.newBuffer($util.base64.length(object.iv)), 0);
            else if (object.iv.length >= 0)
                message.iv = object.iv;
        if (object.tag != null)
            if (typeof object.tag === "string")
                $util.base64.decode(object.tag, message.tag = $util.newBuffer($util.base64.length(object.tag)), 0);
            else if (object.tag.length >= 0)
                message.tag = object.tag;
        if (object.ct != null)
            if (typeof object.ct === "string")
                $util.base64.decode(object.ct, message.ct = $util.newBuffer($util.base64.length(object.ct)), 0);
            else if (object.ct.length >= 0)
                message.ct = object.ct;
        return message;
    };

    /**
     * Creates a plain object from an EncryptedBlob message. Also converts values to other types if specified.
     * @function toObject
     * @memberof EncryptedBlob
     * @static
     * @param {EncryptedBlob} message EncryptedBlob
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    EncryptedBlob.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            if (options.bytes === String)
                object.iv = "";
            else {
                object.iv = [];
                if (options.bytes !== Array)
                    object.iv = $util.newBuffer(object.iv);
            }
            if (options.bytes === String)
                object.tag = "";
            else {
                object.tag = [];
                if (options.bytes !== Array)
                    object.tag = $util.newBuffer(object.tag);
            }
            if (options.bytes === String)
                object.ct = "";
            else {
                object.ct = [];
                if (options.bytes !== Array)
                    object.ct = $util.newBuffer(object.ct);
            }
        }
        if (message.iv != null && message.hasOwnProperty("iv"))
            object.iv = options.bytes === String ? $util.base64.encode(message.iv, 0, message.iv.length) : options.bytes === Array ? Array.prototype.slice.call(message.iv) : message.iv;
        if (message.tag != null && message.hasOwnProperty("tag"))
            object.tag = options.bytes === String ? $util.base64.encode(message.tag, 0, message.tag.length) : options.bytes === Array ? Array.prototype.slice.call(message.tag) : message.tag;
        if (message.ct != null && message.hasOwnProperty("ct"))
            object.ct = options.bytes === String ? $util.base64.encode(message.ct, 0, message.ct.length) : options.bytes === Array ? Array.prototype.slice.call(message.ct) : message.ct;
        return object;
    };

    /**
     * Converts this EncryptedBlob to JSON.
     * @function toJSON
     * @memberof EncryptedBlob
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    EncryptedBlob.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for EncryptedBlob
     * @function getTypeUrl
     * @memberof EncryptedBlob
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    EncryptedBlob.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/EncryptedBlob";
    };

    return EncryptedBlob;
})();

$root.ServerPayload = (function() {

    /**
     * Properties of a ServerPayload.
     * @exports IServerPayload
     * @interface IServerPayload
     * @property {IEncryptedBlob|null} [e0] ServerPayload e0
     * @property {IEncryptedBlob|null} [e1] ServerPayload e1
     */

    /**
     * Constructs a new ServerPayload.
     * @exports ServerPayload
     * @classdesc Represents a ServerPayload.
     * @implements IServerPayload
     * @constructor
     * @param {IServerPayload=} [properties] Properties to set
     */
    function ServerPayload(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ServerPayload e0.
     * @member {IEncryptedBlob|null|undefined} e0
     * @memberof ServerPayload
     * @instance
     */
    ServerPayload.prototype.e0 = null;

    /**
     * ServerPayload e1.
     * @member {IEncryptedBlob|null|undefined} e1
     * @memberof ServerPayload
     * @instance
     */
    ServerPayload.prototype.e1 = null;

    /**
     * Creates a new ServerPayload instance using the specified properties.
     * @function create
     * @memberof ServerPayload
     * @static
     * @param {IServerPayload=} [properties] Properties to set
     * @returns {ServerPayload} ServerPayload instance
     */
    ServerPayload.create = function create(properties) {
        return new ServerPayload(properties);
    };

    /**
     * Encodes the specified ServerPayload message. Does not implicitly {@link ServerPayload.verify|verify} messages.
     * @function encode
     * @memberof ServerPayload
     * @static
     * @param {IServerPayload} message ServerPayload message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ServerPayload.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.e0 != null && Object.hasOwnProperty.call(message, "e0"))
            $root.EncryptedBlob.encode(message.e0, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        if (message.e1 != null && Object.hasOwnProperty.call(message, "e1"))
            $root.EncryptedBlob.encode(message.e1, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified ServerPayload message, length delimited. Does not implicitly {@link ServerPayload.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ServerPayload
     * @static
     * @param {IServerPayload} message ServerPayload message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ServerPayload.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ServerPayload message from the specified reader or buffer.
     * @function decode
     * @memberof ServerPayload
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ServerPayload} ServerPayload
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ServerPayload.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ServerPayload();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.e0 = $root.EncryptedBlob.decode(reader, reader.uint32());
                    break;
                }
            case 2: {
                    message.e1 = $root.EncryptedBlob.decode(reader, reader.uint32());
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
     * Decodes a ServerPayload message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ServerPayload
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ServerPayload} ServerPayload
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ServerPayload.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ServerPayload message.
     * @function verify
     * @memberof ServerPayload
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ServerPayload.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.e0 != null && message.hasOwnProperty("e0")) {
            var error = $root.EncryptedBlob.verify(message.e0);
            if (error)
                return "e0." + error;
        }
        if (message.e1 != null && message.hasOwnProperty("e1")) {
            var error = $root.EncryptedBlob.verify(message.e1);
            if (error)
                return "e1." + error;
        }
        return null;
    };

    /**
     * Creates a ServerPayload message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ServerPayload
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ServerPayload} ServerPayload
     */
    ServerPayload.fromObject = function fromObject(object) {
        if (object instanceof $root.ServerPayload)
            return object;
        var message = new $root.ServerPayload();
        if (object.e0 != null) {
            if (typeof object.e0 !== "object")
                throw TypeError(".ServerPayload.e0: object expected");
            message.e0 = $root.EncryptedBlob.fromObject(object.e0);
        }
        if (object.e1 != null) {
            if (typeof object.e1 !== "object")
                throw TypeError(".ServerPayload.e1: object expected");
            message.e1 = $root.EncryptedBlob.fromObject(object.e1);
        }
        return message;
    };

    /**
     * Creates a plain object from a ServerPayload message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ServerPayload
     * @static
     * @param {ServerPayload} message ServerPayload
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ServerPayload.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.e0 = null;
            object.e1 = null;
        }
        if (message.e0 != null && message.hasOwnProperty("e0"))
            object.e0 = $root.EncryptedBlob.toObject(message.e0, options);
        if (message.e1 != null && message.hasOwnProperty("e1"))
            object.e1 = $root.EncryptedBlob.toObject(message.e1, options);
        return object;
    };

    /**
     * Converts this ServerPayload to JSON.
     * @function toJSON
     * @memberof ServerPayload
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ServerPayload.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ServerPayload
     * @function getTypeUrl
     * @memberof ServerPayload
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ServerPayload.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ServerPayload";
    };

    return ServerPayload;
})();

module.exports = $root;
