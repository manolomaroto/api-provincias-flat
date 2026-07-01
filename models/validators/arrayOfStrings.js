function arrayOfStringsValidator(fieldName) {
    return (value) => {
        if (value === null) return;

        if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
            throw new Error(`${fieldName} debe ser un array de strings`);
        }
    };
}

module.exports = {
    arrayOfStringsValidator,
};
