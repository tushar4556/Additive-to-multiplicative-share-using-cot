import * as $protobuf from "protobufjs";
import Long = require("long");
/** Properties of an EncryptedBlob. */
export interface IEncryptedBlob {

    /** EncryptedBlob iv */
    iv?: (Uint8Array|null);

    /** EncryptedBlob tag */
    tag?: (Uint8Array|null);

    /** EncryptedBlob ct */
    ct?: (Uint8Array|null);
}

/** Represents an EncryptedBlob. */
export class EncryptedBlob implements IEncryptedBlob {

    /**
     * Constructs a new EncryptedBlob.
     * @param [properties] Properties to set
     */
    constructor(properties?: IEncryptedBlob);

    /** EncryptedBlob iv. */
    public iv: Uint8Array;

    /** EncryptedBlob tag. */
    public tag: Uint8Array;

    /** EncryptedBlob ct. */
    public ct: Uint8Array;

    /**
     * Creates a new EncryptedBlob instance using the specified properties.
     * @param [properties] Properties to set
     * @returns EncryptedBlob instance
     */
    public static create(properties?: IEncryptedBlob): EncryptedBlob;

    /**
     * Encodes the specified EncryptedBlob message. Does not implicitly {@link EncryptedBlob.verify|verify} messages.
     * @param message EncryptedBlob message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IEncryptedBlob, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified EncryptedBlob message, length delimited. Does not implicitly {@link EncryptedBlob.verify|verify} messages.
     * @param message EncryptedBlob message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IEncryptedBlob, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes an EncryptedBlob message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns EncryptedBlob
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): EncryptedBlob;

    /**
     * Decodes an EncryptedBlob message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns EncryptedBlob
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): EncryptedBlob;

    /**
     * Verifies an EncryptedBlob message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates an EncryptedBlob message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns EncryptedBlob
     */
    public static fromObject(object: { [k: string]: any }): EncryptedBlob;

    /**
     * Creates a plain object from an EncryptedBlob message. Also converts values to other types if specified.
     * @param message EncryptedBlob
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: EncryptedBlob, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this EncryptedBlob to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for EncryptedBlob
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Properties of a ServerPayload. */
export interface IServerPayload {

    /** ServerPayload e0 */
    e0?: (IEncryptedBlob|null);

    /** ServerPayload e1 */
    e1?: (IEncryptedBlob|null);
}

/** Represents a ServerPayload. */
export class ServerPayload implements IServerPayload {

    /**
     * Constructs a new ServerPayload.
     * @param [properties] Properties to set
     */
    constructor(properties?: IServerPayload);

    /** ServerPayload e0. */
    public e0?: (IEncryptedBlob|null);

    /** ServerPayload e1. */
    public e1?: (IEncryptedBlob|null);

    /**
     * Creates a new ServerPayload instance using the specified properties.
     * @param [properties] Properties to set
     * @returns ServerPayload instance
     */
    public static create(properties?: IServerPayload): ServerPayload;

    /**
     * Encodes the specified ServerPayload message. Does not implicitly {@link ServerPayload.verify|verify} messages.
     * @param message ServerPayload message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IServerPayload, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified ServerPayload message, length delimited. Does not implicitly {@link ServerPayload.verify|verify} messages.
     * @param message ServerPayload message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IServerPayload, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a ServerPayload message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns ServerPayload
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): ServerPayload;

    /**
     * Decodes a ServerPayload message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns ServerPayload
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): ServerPayload;

    /**
     * Verifies a ServerPayload message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a ServerPayload message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns ServerPayload
     */
    public static fromObject(object: { [k: string]: any }): ServerPayload;

    /**
     * Creates a plain object from a ServerPayload message. Also converts values to other types if specified.
     * @param message ServerPayload
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: ServerPayload, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this ServerPayload to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for ServerPayload
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}
