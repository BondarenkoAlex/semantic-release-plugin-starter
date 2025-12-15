import getError from "./get-error.js";
import {isString} from "./utils";

// Validator: checks if value is a non-empty string
const isNonEmptyString = (value) => isString(value) && value.trim();

const VALIDATORS = {
    myConfigValue: isNonEmptyString,
};

export default function ({myConfigValue}) {
    const errors = Object.entries({myConfigValue}).reduce(
        (errors, [option, value]) =>
            !VALIDATORS[option](value)
                ? [...errors, getError(`EINVALID${option.toUpperCase()}`)]
                : errors,
        []
    );

    return errors;
}
