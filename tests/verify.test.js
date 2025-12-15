import verify from "../lib/verify.js";

describe("verify", () => {
    it("should return empty array when myConfigValue is valid", () => {
        const pluginConfig = { myConfigValue: "valid-value" };
        const errors = verify(pluginConfig);

        expect(errors).toEqual([]);
    });

    it("should return error when myConfigValue is empty string", () => {
        const pluginConfig = { myConfigValue: "" };
        const errors = verify(pluginConfig);

        expect(errors).toHaveLength(1);
        expect(errors[0].code).toBe("EINVALIDMYCONFIGVALUE");
    });

    it("should return error when myConfigValue contains only whitespace", () => {
        const pluginConfig = { myConfigValue: "   \t\n   " };
        const errors = verify(pluginConfig);

        expect(errors).toHaveLength(1);
        expect(errors[0].code).toBe("EINVALIDMYCONFIGVALUE");
    });

    it("should return error when myConfigValue is not provided", () => {
        const pluginConfig = {};
        const errors = verify(pluginConfig);

        expect(errors).toHaveLength(1);
        expect(errors[0].code).toBe("EINVALIDMYCONFIGVALUE");
    });

    it("should return error when myConfigValue is null", () => {
        const pluginConfig = { myConfigValue: null };
        const errors = verify(pluginConfig);

        expect(errors).toHaveLength(1);
        expect(errors[0].code).toBe("EINVALIDMYCONFIGVALUE");
    });

    it("should return error when myConfigValue is undefined", () => {
        const pluginConfig = { myConfigValue: undefined };
        const errors = verify(pluginConfig);

        expect(errors).toHaveLength(1);
        expect(errors[0].code).toBe("EINVALIDMYCONFIGVALUE");
    });

    it("should accept myConfigValue with special characters", () => {
        const pluginConfig = { myConfigValue: "value-with-special_chars.123!" };
        const errors = verify(pluginConfig);

        expect(errors).toEqual([]);
    });
});
