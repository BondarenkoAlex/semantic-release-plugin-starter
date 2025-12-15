import SemanticReleaseError from "@semantic-release/error";
import ERRORS from "./definitions/errors.js";

export default function (code) {
    const { message, details } = ERRORS[code]();

    return new SemanticReleaseError(message, code, details);
}
