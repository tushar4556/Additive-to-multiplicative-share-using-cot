import * as $protobuf from "protobufjs";
import Long = require("long");
/** Properties of a KeyExchange. */
export interface IKeyExchange {

    /** KeyExchange publicKey */
    publicKey?: (Uint8Array|null);

    /** KeyExchange publicKeyLen */
    publicKeyLen?: (number|null);
}

/** Represents a KeyExchange. */
export class KeyExchange implements IKeyExchange {

    /**
     * Constructs a new KeyExchange.
     * @param [properties] Properties to set
     */
    constructor(properties?: IKeyExchange);

    /** KeyExchange publicKey. */
    public publicKey: Uint8Array;

    /** KeyExchange publicKeyLen. */
    public publicKeyLen: number;

    /**
     * Creates a new KeyExchange instance using the specified properties.
     * @param [properties] Properties to set
     * @returns KeyExchange instance
     */
    public static create(properties?: IKeyExchange): KeyExchange;

    /**
     * Encodes the specified KeyExchange message. Does not implicitly {@link KeyExchange.verify|verify} messages.
     * @param message KeyExchange message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IKeyExchange, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified KeyExchange message, length delimited. Does not implicitly {@link KeyExchange.verify|verify} messages.
     * @param message KeyExchange message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IKeyExchange, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a KeyExchange message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns KeyExchange
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): KeyExchange;

    /**
     * Decodes a KeyExchange message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns KeyExchange
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): KeyExchange;

    /**
     * Verifies a KeyExchange message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a KeyExchange message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns KeyExchange
     */
    public static fromObject(object: { [k: string]: any }): KeyExchange;

    /**
     * Creates a plain object from a KeyExchange message. Also converts values to other types if specified.
     * @param message KeyExchange
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: KeyExchange, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this KeyExchange to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for KeyExchange
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}
