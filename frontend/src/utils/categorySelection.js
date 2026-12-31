export function toggleCategory(categories, item) {
    if (categories.includes(item)) {
        return categories.filter((category) => category !== item);
    }
    return [...categories, item];
}
