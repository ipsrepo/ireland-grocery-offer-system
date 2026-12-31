// The API orders dates earliest first, followed by offers with no end date.
// Find the boundary without downloading the full catalogue.
async function countDatedOffers(read, total, size) {
    let low = 1;
    let high = Math.ceil(total / size);

    while (low <= high) {
        const page = Math.floor((low + high) / 2);
        const {data} = await read(page);
        const firstUnknown = data.findIndex((offer) => !offer.end_date);
        if (firstUnknown < 0) low = page + 1;
        else if (firstUnknown === 0) high = page - 1;
        else return (page - 1) * size + firstUnknown;
    }
    return Math.min(total, high * size);
}

export async function latestEndDatePage(options, requestPage) {
    const {page, limit} = options;
    const size = 60;
    const cache = new Map();

    function read(number) {
        if (!cache.has(number)) {
            cache.set(
                number,
                requestPage({...options, sort: 'ending', page: number, limit: size}),
            );
        }
        return cache.get(number);
    }

    const {pagination} = await read(1);
    const total = Number(pagination.total);
    const dated = await countDatedOffers(read, total, size);
    const start = (page - 1) * limit;
    const end = Math.min(start + limit, total);

    // Reverse only dated rows. Keep undated offers in their original order.
    const data = await Promise.all(
        Array.from({length: end - start}, async (_, offset) => {
            const index = start + offset;
            const source = index < dated ? dated - 1 - index : index;
            const result = await read(Math.floor(source / size) + 1);
            return result.data[source % size];
        }),
    );
    return {data, pagination: {page, limit, total, pages: Math.ceil(total / limit)}};
}
